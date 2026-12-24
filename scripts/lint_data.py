#!/usr/bin/env python3
"""
lint_data.py - Validatore automatico dei dataset data/*.json e data/*.js (Schema 7.3 + DAT-01..03).
Restituisce exit code 0 solo se tutti i controlli passano con 0 errori.
"""

from html.parser import HTMLParser
import json
import os
import re
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")

ALLOWED_TAGS = {"code", "strong", "em", "br", "sub", "sup", "pre", "p", "ul", "ol", "li", "span"}
VALID_TYPES = {"mcq", "true_false", "numeric", "open"}
VALID_MCQ_KEYS = {"a", "b", "c", "d", "e", "f"}
VALID_TF_KEYS = {"v", "f"}
VALID_ORIG_KEYS = VALID_MCQ_KEYS | VALID_TF_KEYS
VALID_DIFFICULTIES = {"facile", "medio", "difficile"}
VALID_CATEGORIES = {"teoria", "esercizi", "gns3"}
PLACEHOLDER_RE = re.compile(r"\{\{opt:([^}]+)\}\}")
SAFE_IMAGE_RE = re.compile(r"^data/img/[a-z0-9_/-]+\.(png|webp|jpg)$", re.I)
BUILTIN_COURSES = (
    "telecomunicazioni",
    "pajc",
    "normativa_tlc",
    "complementi_tlc",
    "fisica2",
    "analisi2",
    "fisica1",
)


class TagChecker(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.bad_tags = []

    def handle_starttag(self, tag, attrs):
        if tag.lower() not in ALLOWED_TAGS:
            self.bad_tags.append(tag)
        for attr_name, _ in attrs:
            if attr_name.lower().startswith("on"):
                self.bad_tags.append(f"{tag}[{attr_name}]")


def find_bad_html(text: str) -> list[str]:
    if not isinstance(text, str) or "<" not in text:
        return []
    checker = TagChecker()
    checker.feed(text)
    checker.close()
    return checker.bad_tags


def lint_course(course_id: str) -> list[str]:
    errors = []
    json_path = os.path.join(DATA_DIR, f"{course_id}.json")
    js_path = os.path.join(DATA_DIR, f"{course_id}.js")

    if not os.path.isfile(json_path):
        return [f"{course_id}: manca {json_path}"]
    if not os.path.isfile(js_path):
        return [f"{course_id}: manca {js_path}"]

    with open(json_path, "r", encoding="utf-8") as f:
        course = json.load(f)

    topics = course.get("topics") or {}
    questions = course.get("questions") or []
    seen_ids = set()
    dist = {}
    mcq_count = 0
    tf_count = 0
    open_count = 0
    num_count = 0

    for q in questions:
        qid = q.get("id")
        if not isinstance(qid, int) or isinstance(qid, bool) or qid <= 0:
            errors.append(f"{course_id}: ID non valido {qid!r}")
            continue
        if qid in seen_ids:
            errors.append(f"{course_id} #{qid}: ID duplicato")
        seen_ids.add(qid)

        if q.get("topic") not in topics:
            errors.append(f"{course_id} #{qid}: topic {q.get('topic')!r} assente in topics")

        qtype = q.get("type", "mcq")
        if qtype not in VALID_TYPES:
            errors.append(f"{course_id} #{qid}: type non valido {qtype!r}")
            continue

        opts = q.get("options")
        if qtype == "mcq":
            mcq_count += 1
            if not isinstance(opts, list) or not (2 <= len(opts) <= 6):
                errors.append(f"{course_id} #{qid}: options mcq deve avere 2–6 elementi")
            else:
                okeys = [o.get("origKey") for o in opts]
                if len(set(okeys)) != len(okeys) or not set(okeys).issubset(VALID_MCQ_KEYS):
                    errors.append(f"{course_id} #{qid}: origKey mcq non valide {okeys}")
                ck = q.get("correctKey")
                if ck not in set(okeys):
                    errors.append(f"{course_id} #{qid}: correctKey {ck!r} non presente in {okeys}")
                else:
                    dist[ck] = dist.get(ck, 0) + 1
        elif qtype == "true_false":
            tf_count += 1
            if not isinstance(opts, list) or len(opts) != 2:
                errors.append(f"{course_id} #{qid}: options true_false deve avere 2 elementi")
            else:
                okeys = {o.get("origKey") for o in opts}
                if okeys != VALID_TF_KEYS:
                    errors.append(f"{course_id} #{qid}: origKey true_false devono essere {{'v','f'}}, trovate {okeys}")
                ck = q.get("correctKey")
                if ck not in VALID_TF_KEYS:
                    errors.append(f"{course_id} #{qid}: correctKey true_false {ck!r} non valida")
                else:
                    dist[ck] = dist.get(ck, 0) + 1
        elif qtype == "numeric":
            num_count += 1
            if not isinstance(q.get("numericAnswer"), (int, float)) and not (isinstance(q.get("answerText"), str) and q["answerText"].strip()):
                errors.append(f"{course_id} #{qid}: numeric richiede numericAnswer o answerText")
        else:
            open_count += 1

        if q.get("difficulty", "medio") not in VALID_DIFFICULTIES:
            errors.append(f"{course_id} #{qid}: difficulty {q.get('difficulty')!r} non valida")

        if q.get("category") is not None and q.get("category") not in VALID_CATEGORIES:
            errors.append(f"{course_id} #{qid}: category {q.get('category')!r} non valida")

        if not isinstance(q.get("explanation"), list) or len(q["explanation"]) < 1:
            errors.append(f"{course_id} #{qid}: explanation deve essere un array non vuoto")

        img_rel = q.get("image")
        if img_rel:
            if not isinstance(img_rel, str) or not SAFE_IMAGE_RE.match(img_rel):
                errors.append(f"{course_id} #{qid}: percorso image non valido {img_rel!r}")
            elif not os.path.isfile(os.path.join(BASE_DIR, img_rel)):
                errors.append(f"{course_id} #{qid}: file image mancante su disco: {img_rel}")

        # Controllo HTML allowlist e placeholder {{opt:x}}
        html_fields = [q.get("question", ""), q.get("wrongReasons", ""), q.get("sourceNote", "")]
        html_fields.extend(o.get("text", "") for o in (opts or []))
        html_fields.extend(q.get("explanation") or [])
        for field_val in html_fields:
            if not isinstance(field_val, str):
                continue
            bad = find_bad_html(field_val)
            if bad:
                errors.append(f"{course_id} #{qid}: tag HTML fuori allowlist {bad}")
            for m in PLACEHOLDER_RE.finditer(field_val):
                if m.group(1) not in VALID_ORIG_KEYS:
                    errors.append(f"{course_id} #{qid}: placeholder non valido {{{{opt:{m.group(1)}}}}}")

        if course_id == "telecomunicazioni" and qid == 118:
            if "risposte HTTP" not in q.get("question", ""):
                errors.append("telecomunicazioni #118: testo deve riferirsi alle risposte HTTP (DAT-03)")

    # Controllo distribuzione correctKey (DAT-02) per corsi MCQ (>= 20 MCQ)
    total = len(questions)
    if mcq_count >= 20 and dist:
        mcq_dist = {k: v for k, v in dist.items() if k in VALID_MCQ_KEYS}
        if mcq_dist:
            max_share = max(mcq_dist.values()) / mcq_count
            if max_share > 0.55:
                errors.append(f"{course_id}: distribuzione correctKey MCQ sbilanciata ({mcq_dist})")

    # Controllo coerenza .js vs .json
    with open(js_path, "r", encoding="utf-8") as f:
        js_text = f.read()
    if f'window.QUIZ_COURSES["{course_id}"]' not in js_text:
        errors.append(f"{course_id}: bundle .js malformato")

    print(
        f"[LINT {course_id}] {total} dom (mcq={mcq_count}, tf={tf_count}, num={num_count}, open={open_count}) "
        f"| correctKey={dist} | errori={len(errors)}"
    )
    return errors


def main():
    all_errors = []
    for cid in BUILTIN_COURSES:
        all_errors.extend(lint_course(cid))
    if all_errors:
        print("\nERRORI RILEVATI:")
        for err in all_errors[:30]:
            print(" -", err)
        sys.exit(1)
    print("[OK] Tutti i dataset superano il lint con 0 errori.")


if __name__ == "__main__":
    main()
