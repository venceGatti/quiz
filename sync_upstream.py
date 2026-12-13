#!/usr/bin/env python3
"""
sync_upstream.py - Sincronizzatore sicuro e atomico con upstream (SEC-05)

Correzioni implementate:
- Estrazione robusta tramite json.JSONDecoder().raw_decode() (niente regex fragile).
- Validazione Schema 7.3 e sanitizzazione HTML basata su allowlist.
- Limite dimensione download (5 MB), solo HTTPS.
- Blocco di sicurezza se il file locale esiste ma è corrotto (zero perdita domande personali).
- Backup datato in data/backup/ prima di ogni scrittura.
- Scrittura realmente atomica (tempfile + os.replace) per .json e .js.
- Modalità --dry-run e conferma esplicita (o --yes) prima di applicare le modifiche.
"""

import argparse
import datetime
import html as html_lib
from html.parser import HTMLParser
import json
import os
import re
import shutil
import sys
import tempfile
import urllib.error
import urllib.parse
import urllib.request

UPSTREAM_URL = "https://raw.githubusercontent.com/francescofelappi/quiz/main/index.html"
MAX_DOWNLOAD_BYTES = 5 * 1024 * 1024

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
BACKUP_DIR = os.path.join(DATA_DIR, "backup")
JSON_PATH = os.path.join(DATA_DIR, "telecomunicazioni.json")
JS_PATH = os.path.join(DATA_DIR, "telecomunicazioni.js")

ALLOWED_TAGS = {"code", "strong", "em", "br", "sub", "sup", "pre", "p", "ul", "ol", "li", "span"}
DROP_SUBTREE_TAGS = {"script", "style", "iframe", "object", "embed", "svg", "img", "video", "audio"}
VALID_ORIG_KEYS = {"a", "b", "c", "d"}
VALID_DIFFICULTIES = {"facile", "medio", "difficile"}


class AllowlistHTMLSanitizer(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.out = []
        self.drop_depth = 0

    def handle_starttag(self, tag, attrs):
        t = tag.lower()
        if t in DROP_SUBTREE_TAGS:
            self.drop_depth += 1
            return
        if self.drop_depth > 0:
            return
        if t in ALLOWED_TAGS:
            self.out.append(f"<{t}>")

    def handle_endtag(self, tag):
        t = tag.lower()
        if t in DROP_SUBTREE_TAGS:
            if self.drop_depth > 0:
                self.drop_depth -= 1
            return
        if self.drop_depth > 0:
            return
        if t in ALLOWED_TAGS and t != "br":
            self.out.append(f"</{t}>")

    def handle_startendtag(self, tag, attrs):
        t = tag.lower()
        if self.drop_depth > 0:
            return
        if t == "br":
            self.out.append("<br>")

    def handle_data(self, data):
        if self.drop_depth > 0:
            return
        self.out.append(html_lib.escape(data, quote=False))

    def handle_entityref(self, name):
        if self.drop_depth > 0:
            return
        self.out.append(f"&{name};")

    def handle_charref(self, name):
        if self.drop_depth > 0:
            return
        self.out.append(f"&#{name};")


def sanitize_html(raw: str) -> str:
    if not isinstance(raw, str):
        return ""
    parser = AllowlistHTMLSanitizer()
    parser.feed(raw)
    parser.close()
    return "".join(parser.out)


def normalize_text(text: str) -> str:
    if not text:
        return ""
    clean = re.sub(r"<[^>]+>", "", text)
    clean = re.sub(r"[^a-zA-Z0-9\u00C0-\u017F]", "", clean)
    return clean.lower()


def validate_and_sanitize_question(raw: dict, valid_topics: set[str] | None = None) -> tuple[bool, dict | str]:
    if not isinstance(raw, dict):
        return False, "Domanda non è un dict"
    qid = raw.get("id")
    if not isinstance(qid, int) or isinstance(qid, bool) or qid <= 0:
        return False, f"ID non valido: {qid!r}"

    title = str(raw.get("title", "")).strip()
    if not title or len(title) > 200:
        return False, f"#{qid}: title non valido"

    topic = str(raw.get("topic", "")).strip()
    if not topic or (valid_topics is not None and topic not in valid_topics):
        return False, f"#{qid}: topic non valido ({topic!r})"

    question_raw = raw.get("question")
    if not isinstance(question_raw, str) or not question_raw.strip() or len(question_raw) > 8000:
        return False, f"#{qid}: question non valida"
    question = sanitize_html(question_raw.strip())

    options = raw.get("options")
    if not isinstance(options, list) or len(options) != 4:
        return False, f"#{qid}: options deve avere 4 elementi"

    seen_keys = set()
    clean_opts = []
    for opt in options:
        if not isinstance(opt, dict):
            return False, f"#{qid}: opzione non valida"
        ok_key = str(opt.get("origKey", "")).strip().lower()
        if ok_key not in VALID_ORIG_KEYS or ok_key in seen_keys:
            return False, f"#{qid}: origKey non valida o duplicata ({ok_key!r})"
        seen_keys.add(ok_key)
        otext = opt.get("text")
        if not isinstance(otext, str) or not otext.strip() or len(otext) > 2000:
            return False, f"#{qid}: testo opzione {ok_key} non valido"
        clean_opts.append({"origKey": ok_key, "text": sanitize_html(otext.strip())})

    correct_key = str(raw.get("correctKey", "")).strip().lower()
    if correct_key not in seen_keys:
        return False, f"#{qid}: correctKey {correct_key!r} assente in options"

    refs = str(raw.get("refs", "")).strip()
    if not refs or len(refs) > 200:
        return False, f"#{qid}: refs non valido"

    expl = raw.get("explanation")
    if not isinstance(expl, list) or not (1 <= len(expl) <= 20):
        return False, f"#{qid}: explanation deve avere 1-20 stringhe"
    clean_expl = []
    for p in expl:
        if not isinstance(p, str) or not p.strip():
            return False, f"#{qid}: paragrafo explanation vuoto"
        clean_expl.append(sanitize_html(p.strip()))

    diff = raw.get("difficulty", "medio")
    if diff not in VALID_DIFFICULTIES:
        diff = "medio"

    clean_q = {
        "id": qid,
        "title": title,
        "topic": topic,
        "question": question,
        "options": clean_opts,
        "correctKey": correct_key,
        "refs": refs,
        "explanation": clean_expl,
        "difficulty": diff,
        "custom": bool(raw.get("custom", False)),
    }
    if isinstance(raw.get("wrongReasons"), str) and raw["wrongReasons"].strip():
        clean_q["wrongReasons"] = sanitize_html(raw["wrongReasons"].strip())
    if isinstance(raw.get("sourceNote"), str) and raw["sourceNote"].strip():
        clean_q["sourceNote"] = sanitize_html(raw["sourceNote"].strip())

    return True, clean_q


def extract_questions_from_html(html_text: str) -> list:
    """Estrae l'array QUESTIONS usando json.JSONDecoder().raw_decode (nessuna regex fragile)."""
    marker = re.search(r"\bconst\s+QUESTIONS\s*=\s*", html_text)
    if not marker:
        return []
    start_idx = html_text.find("[", marker.end())
    if start_idx == -1:
        return []
    decoder = json.JSONDecoder()
    try:
        parsed, _ = decoder.raw_decode(html_text, idx=start_idx)
        return parsed if isinstance(parsed, list) else []
    except json.JSONDecodeError as e:
        print(f"[ERRORE] Impossibile parsare l'array QUESTIONS: {e}", file=sys.stderr)
        return []


def fetch_upstream_html(url: str = UPSTREAM_URL) -> str:
    parsed_url = urllib.parse.urlparse(url)
    if parsed_url.scheme != "https":
        raise ValueError("Solo URL HTTPS sono consentiti per upstream.")
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "QuizSyncEngine/2.0"},
    )
    with urllib.request.urlopen(req, timeout=15) as response:
        raw = response.read(MAX_DOWNLOAD_BYTES + 1)
        if len(raw) > MAX_DOWNLOAD_BYTES:
            raise ValueError(f"Download upstream supera il limite di {MAX_DOWNLOAD_BYTES} byte.")
        return raw.decode("utf-8")


def atomic_write_text(target_path: str, content: str) -> None:
    target_dir = os.path.dirname(os.path.abspath(target_path))
    os.makedirs(target_dir, exist_ok=True)
    fd, tmp_path = tempfile.mkstemp(prefix=".tmp_", suffix=".part", dir=target_dir)
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as f:
            f.write(content)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp_path, target_path)
    except Exception:
        if os.path.exists(tmp_path):
            try:
                os.unlink(tmp_path)
            except OSError:
                pass
        raise


def create_backup(json_path: str, backup_dir: str = BACKUP_DIR) -> str | None:
    if not os.path.isfile(json_path):
        return None
    os.makedirs(backup_dir, exist_ok=True)
    ts = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    dst = os.path.join(backup_dir, f"telecomunicazioni_{ts}.json")
    shutil.copy2(json_path, dst)
    return dst


def sync_pool(
    json_path: str = JSON_PATH,
    js_path: str = JS_PATH,
    backup_dir: str = BACKUP_DIR,
    upstream_html: str | None = None,
    dry_run: bool = False,
    auto_yes: bool = False,
) -> dict:
    # 1. Carica pool locale — BLOCCO se il file esiste ma è corrotto!
    if os.path.exists(json_path):
        try:
            with open(json_path, "r", encoding="utf-8") as f:
                local_course = json.load(f)
            if not isinstance(local_course, dict) or not isinstance(local_course.get("questions"), list):
                raise ValueError("Struttura JSON locale non valida.")
        except Exception as e:
            raise RuntimeError(
                f"File locale {json_path} corrotto o illeggibile ({e}). "
                "Operazione bloccata per proteggere le domande personali."
            ) from e
    else:
        local_course = {
            "course_id": "telecomunicazioni",
            "course_title": "Reti di Telecomunicazioni",
            "course_badge": "TLC",
            "version": "1.0.0",
            "topics": {
                "fondamenti": "01 · Fondamenti, Topologie e Architetture",
                "rete": "02 · Livello Rete (IPv4, Subnetting, ICMP, DHCP, NAT, IPv6)",
                "collegamento": "03 · Livello Collegamento e Fisico (MAC, ALOHA, CSMA, ARP, Ethernet, Wi-Fi)",
                "trasporto_app": "04 · Livello Trasporto (UDP, TCP) e Applicativo (DNS, HTTP, Mail)",
            },
            "questions": [],
        }

    local_questions = local_course.get("questions", [])
    valid_topics = set((local_course.get("topics") or {}).keys())

    # 2. Scarica/leggi upstream
    if upstream_html is None:
        try:
            upstream_html = fetch_upstream_html()
        except Exception as e:
            print(f"[AVVISO] Download upstream fallito: {e}")
            return {"status": "offline", "added": 0, "updated": 0, "rejected": 0}

    raw_upstream = extract_questions_from_html(upstream_html)
    if not raw_upstream:
        print("[!] Nessuna domanda trovata in upstream. Operazione annullata.")
        return {"status": "empty", "added": 0, "updated": 0, "rejected": 0}

    # 3. Valida e sanitizza ogni domanda upstream
    valid_upstream = []
    rejected = []
    for raw_q in raw_upstream:
        ok, res = validate_and_sanitize_question(raw_q, valid_topics=None)
        if not ok:
            rejected.append(res)
            continue
        if valid_topics and res["topic"] not in valid_topics:
            local_course.setdefault("topics", {})[res["topic"]] = res["topic"]
            valid_topics.add(res["topic"])
        valid_upstream.append(res)

    if rejected:
        print(f"[AVVISO] {len(rejected)} domande upstream scartate per violazione schema:")
        for r in rejected[:10]:
            print(f"  - {r}")

    # 4. Merge preservando al 100% tutte le domande personali (custom: true)
    custom_questions = [q for q in local_questions if q.get("custom") is True]
    existing_official = [q for q in local_questions if q.get("custom") is not True]

    by_id = {q["id"]: q for q in existing_official if "id" in q}
    by_norm = {normalize_text(q.get("question", "")): q for q in existing_official}

    updated_ids = []
    added_ids = []
    merged_official = []
    seen_official_ids = set()

    for up_q in valid_upstream:
        up_id = up_q["id"]
        up_norm = normalize_text(up_q["question"])
        target = by_id.get(up_id) or by_norm.get(up_norm)
        if target:
            differs = any(target.get(f) != up_q.get(f) for f in ("title", "topic", "question", "options", "correctKey", "refs", "explanation", "wrongReasons"))
            if differs:
                updated_ids.append(up_id)
                new_q = dict(target)
                new_q.update(up_q)
                new_q["custom"] = False
                merged_official.append(new_q)
            else:
                merged_official.append(target)
            seen_official_ids.add(target["id"])
        else:
            up_q["custom"] = False
            merged_official.append(up_q)
            seen_official_ids.add(up_id)
            added_ids.append(up_id)

    # Preserva eventuali domande ufficiali locali non presenti in upstream
    for q in existing_official:
        if q["id"] not in seen_official_ids:
            merged_official.append(q)

    final_questions = merged_official + custom_questions
    final_questions.sort(key=lambda q: (0, int(q["id"])) if isinstance(q.get("id"), int) else (1, str(q.get("id", ""))))

    print(f"[*] Diff calcolato: +{len(added_ids)} nuove, ~{len(updated_ids)} aggiornate, "
          f"{len(rejected)} scartate, {len(custom_questions)} custom preservate (totale {len(final_questions)}).")

    if dry_run:
        print("[DRY-RUN] Nessun file modificato.")
        return {
            "status": "dry_run",
            "added": len(added_ids),
            "updated": len(updated_ids),
            "rejected": len(rejected),
            "custom_preserved": len(custom_questions),
            "total": len(final_questions),
        }

    if not auto_yes:
        ans = input("Applicare gli aggiornamenti a data/telecomunicazioni.json e .js? [s/N]: ").strip().lower()
        if ans not in ("s", "si", "y", "yes"):
            print("[*] Operazione annullata dall'utente.")
            return {"status": "cancelled", "added": 0, "updated": 0, "rejected": len(rejected)}

    backup_path = create_backup(json_path, backup_dir=backup_dir)
    local_course["questions"] = final_questions

    json_str = json.dumps(local_course, ensure_ascii=False, indent=2) + "\n"
    js_str = (
        "window.QUIZ_COURSES = window.QUIZ_COURSES || {};\n"
        'window.QUIZ_COURSES["telecomunicazioni"] = '
        + json.dumps(local_course, ensure_ascii=False, indent=2)
        + ";\n"
    )

    atomic_write_text(json_path, json_str)
    atomic_write_text(js_path, js_str)

    return {
        "status": "ok",
        "added": len(added_ids),
        "updated": len(updated_ids),
        "rejected": len(rejected),
        "custom_preserved": len(custom_questions),
        "total": len(final_questions),
        "backup": backup_path,
    }


def main():
    parser = argparse.ArgumentParser(description="Sincronizza il pool TLC da upstream in modo sicuro.")
    parser.add_argument("--dry-run", action="store_true", help="Mostra il diff senza modificare alcun file")
    parser.add_argument("--yes", action="store_true", help="Conferma automaticamente la scrittura")
    args = parser.parse_args()
    try:
        sync_pool(dry_run=args.dry_run, auto_yes=args.yes)
    except Exception as e:
        print(f"[ERRORE FATALE] {e}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
