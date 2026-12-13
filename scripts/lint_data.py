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
VALID_ORIG_KEYS = {"a", "b", "c", "d"}
VALID_DIFFICULTIES = {"facile", "medio", "difficile"}
PLACEHOLDER_RE = re.compile(r"\{\{opt:([^}]+)\}\}")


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
    dist = {k: 0 for k in VALID_ORIG_KEYS}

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

        opts = q.get("options")
        if not isinstance(opts, list) or len(opts) != 4:
            errors.append(f"{course_id} #{qid}: options deve avere 4 elementi")
        else:
            okeys = [o.get("origKey") for o in opts]
            if set(okeys) != VALID_ORIG_KEYS:
                errors.append(f"{course_id} #{qid}: origKey non valide {okeys}")
            if q.get("correctKey") not in VALID_ORIG_KEYS:
                errors.append(f"{course_id} #{qid}: correctKey {q.get('correctKey')!r} non valida")
            else:
                dist[q["correctKey"]] += 1

        if q.get("difficulty", "medio") not in VALID_DIFFICULTIES:
            errors.append(f"{course_id} #{qid}: difficulty {q.get('difficulty')!r} non valida")

        if not isinstance(q.get("explanation"), list) or len(q["explanation"]) < 1:
            errors.append(f"{course_id} #{qid}: explanation deve essere un array non vuoto")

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

    # Controllo distribuzione correctKey (DAT-02)
    total = len(questions)
    if total >= 20:
        max_share = max(dist.values()) / total
        if max_share > 0.50:
            errors.append(f"{course_id}: distribuzione correctKey sbilanciata ({dist})")

    # Controllo coerenza .js vs .json
    with open(js_path, "r", encoding="utf-8") as f:
        js_text = f.read()
    if f'window.QUIZ_COURSES["{course_id}"]' not in js_text:
        errors.append(f"{course_id}: bundle .js malformato")

    print(f"[LINT {course_id}] {total} domande | correctKey={dist} | errori={len(errors)}")
    return errors


def main():
    all_errors = []
    for cid in ("telecomunicazioni", "pajc"):
        all_errors.extend(lint_course(cid))
    if all_errors:
        print("\nERRORI RILEVATI:")
        for err in all_errors[:30]:
            print(" -", err)
        sys.exit(1)
    print("[OK] Tutti i dataset superano il lint con 0 errori.")


if __name__ == "__main__":
    main()
