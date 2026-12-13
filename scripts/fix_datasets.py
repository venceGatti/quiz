#!/usr/bin/env python3
"""
fix_datasets.py - Migrazione deterministica per DAT-01, DAT-02, DAT-03.
- DAT-01: converte < e > dei generics Java/C++ (fuori dai tag HTML ammessi) in &lt; / &gt;.
- DAT-02: permuta uniformemente (seed fisso 20261213) le 4 opzioni delle 200 domande PAJC
          aggiornando origKey, correctKey e tutti i riferimenti {{opt:x}}.
- DAT-03: corregge il testo della domanda TLC #118 ("risposte HTTP" al posto di "richieste HTTP").
- Non rinumera MAI gli id delle domande.
"""

import json
import os
import random
import re
import tempfile

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")

ALLOWED_TAGS = {"code", "strong", "em", "br", "sub", "sup", "pre", "p", "ul", "ol", "li", "span"}
ALLOWED_TAG_RE = re.compile(r"^<(/?)(code|strong|em|br|sub|sup|pre|p|ul|ol|li|span)>$", re.IGNORECASE)
ANY_BRACKET_RE = re.compile(r"<[^<>]+>")


def escape_non_allowed_tags(text: str) -> str:
    """Escape iterativo (nested-safe) di qualsiasi <...> fuori allowlist HTML (DAT-01)."""
    if not isinstance(text, str) or "<" not in text:
        return text

    def repl(match: re.Match) -> str:
        raw = match.group(0)
        m_ok = ALLOWED_TAG_RE.match(raw)
        if m_ok:
            return f"<{m_ok.group(1)}{m_ok.group(2).lower()}>"
        return raw.replace("<", "&lt;").replace(">", "&gt;")

    prev = None
    cur = text
    while cur != prev:
        prev = cur
        cur = ANY_BRACKET_RE.sub(repl, cur)
    cur = cur.replace("<>", "&lt;&gt;")
    return cur


def sanitize_question_generics(q: dict) -> bool:
    changed = False
    for field in ("question", "wrongReasons", "sourceNote"):
        if isinstance(q.get(field), str):
            new_val = escape_non_allowed_tags(q[field])
            if new_val != q[field]:
                q[field] = new_val
                changed = True
    for opt in q.get("options", []):
        if isinstance(opt.get("text"), str):
            new_val = escape_non_allowed_tags(opt["text"])
            if new_val != opt["text"]:
                opt["text"] = new_val
                changed = True
    if isinstance(q.get("explanation"), str):
        q["explanation"] = [escape_non_allowed_tags(q["explanation"])]
        changed = True
    elif isinstance(q.get("explanation"), list):
        new_expl = []
        for p in q["explanation"]:
            np = escape_non_allowed_tags(p) if isinstance(p, str) else p
            if np != p:
                changed = True
            new_expl.append(np)
        q["explanation"] = new_expl
    return changed


def remap_opt_placeholders(text: str, key_map: dict[str, str]) -> str:
    if not isinstance(text, str) or "{{opt:" not in text:
        return text
    # Passaggio in due step per evitare collisioni durante la permutazione
    tmp = re.sub(r"\{\{opt:([abcd])\}\}", lambda m: f"__TMP_OPT_{m.group(1)}__", text)
    return re.sub(r"__TMP_OPT_([abcd])__", lambda m: f"{{{{opt:{key_map[m.group(1)]}}}}}", tmp)


def shuffle_pajc_options(course: dict, seed: int = 20261213) -> dict[str, int]:
    rng = random.Random(seed)
    letters = ["a", "b", "c", "d"]
    dist = {k: 0 for k in letters}

    # Verifica se già bilanciato (idempotenza!)
    cur_dist = {k: 0 for k in letters}
    for q in course["questions"]:
        cur_dist[q["correctKey"]] = cur_dist.get(q["correctKey"], 0) + 1
    if max(cur_dist.values()) <= int(len(course["questions"]) * 0.45):
        return cur_dist

    for q in course["questions"]:
        orig_correct_text = next(o["text"] for o in q["options"] if o["origKey"] == q["correctKey"])
        perm = q["options"][:]
        rng.shuffle(perm)

        old_to_new = {}
        new_options = []
        for idx, opt in enumerate(perm):
            new_key = letters[idx]
            old_to_new[opt["origKey"]] = new_key
            new_options.append({"origKey": new_key, "text": opt["text"]})

        q["options"] = new_options
        q["correctKey"] = old_to_new[q["correctKey"]]
        q["explanation"] = [remap_opt_placeholders(p, old_to_new) for p in q["explanation"]]
        if isinstance(q.get("wrongReasons"), str):
            q["wrongReasons"] = remap_opt_placeholders(q["wrongReasons"], old_to_new)

        # Invariante: il testo dell'opzione corretta deve restare identico!
        check_text = next(o["text"] for o in q["options"] if o["origKey"] == q["correctKey"])
        assert check_text == orig_correct_text, f"Mismatch testo corretto in PAJC #{q['id']}"
        dist[q["correctKey"]] += 1

    return dist


def atomic_write(path: str, content: str) -> None:
    d = os.path.dirname(os.path.abspath(path))
    fd, tmp = tempfile.mkstemp(prefix=".tmp_", dir=d)
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as f:
            f.write(content)
        os.replace(tmp, path)
    except Exception:
        if os.path.exists(tmp):
            os.unlink(tmp)
        raise


def write_course_pair(course_id: str, course: dict) -> None:
    json_path = os.path.join(DATA_DIR, f"{course_id}.json")
    js_path = os.path.join(DATA_DIR, f"{course_id}.js")
    json_str = json.dumps(course, ensure_ascii=False, indent=2) + "\n"
    js_str = (
        "window.QUIZ_COURSES = window.QUIZ_COURSES || {};\n"
        f'window.QUIZ_COURSES["{course_id}"] = '
        + json.dumps(course, ensure_ascii=False, indent=2)
        + ";\n"
    )
    atomic_write(json_path, json_str)
    atomic_write(js_path, js_str)


def main():
    # 1. PAJC: DAT-01 + DAT-02
    pajc_path = os.path.join(DATA_DIR, "pajc.json")
    with open(pajc_path, "r", encoding="utf-8") as f:
        pajc = json.load(f)

    pajc_fixed_generics = sum(1 for q in pajc["questions"] if sanitize_question_generics(q))
    pajc_dist = shuffle_pajc_options(pajc, seed=20261213)
    write_course_pair("pajc", pajc)
    print(f"[PAJC] Generics escaped: {pajc_fixed_generics} domande | Distribuzione correctKey: {pajc_dist}")

    # 2. TLC: DAT-01 check + DAT-03 (#118)
    tlc_path = os.path.join(DATA_DIR, "telecomunicazioni.json")
    with open(tlc_path, "r", encoding="utf-8") as f:
        tlc = json.load(f)

    tlc_fixed_generics = sum(1 for q in tlc["questions"] if sanitize_question_generics(q))
    fixed_118 = False
    for q in tlc["questions"]:
        if q.get("id") == 118 and "richieste HTTP" in q.get("question", ""):
            q["question"] = q["question"].replace("richieste HTTP", "risposte HTTP")
            fixed_118 = True

    write_course_pair("telecomunicazioni", tlc)
    print(f"[TLC] Generics escaped: {tlc_fixed_generics} domande | Fix #118 applicato: {fixed_118} | Totale: {len(tlc['questions'])}")


if __name__ == "__main__":
    main()
