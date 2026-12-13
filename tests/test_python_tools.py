import json
import os
import sys
import threading
import urllib.error
import urllib.request
import pytest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
sys.path.insert(0, os.path.join(ROOT, "scripts"))

import server
import sync_upstream
import lint_data


def test_sec07_server_whitelist_and_no_cors():
    httpd = server.create_server(host="127.0.0.1", port=0, base_directory=ROOT)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    try:
        # 200 su file in whitelist
        with opener.open(f"http://127.0.0.1:{port}/index.html", timeout=5) as r:
            assert r.status == 200
            assert r.headers.get("Access-Control-Allow-Origin") is None

        with opener.open(f"http://127.0.0.1:{port}/data/telecomunicazioni.js", timeout=5) as r:
            assert r.status == 200

        # 404 su file sensibili / non in whitelist / API rimossa
        for forbidden in (
            "/quiz_data.db",
            "/server.py",
            "/sync_upstream.py",
            "/.gitignore",
            "/data/telecomunicazioni.json",
            "/api/sync/vence",
            "/../quiz/server.py",
        ):
            with pytest.raises(urllib.error.HTTPError) as exc:
                opener.open(f"http://127.0.0.1:{port}{forbidden}", timeout=5)
            assert exc.value.code == 404, f"Atteso 404 per {forbidden}, ottenuto {exc.value.code}"

        # 405 su PUT/POST
        req = urllib.request.Request(f"http://127.0.0.1:{port}/api/sync/vence", data=b"{}", method="PUT")
        with pytest.raises(urllib.error.HTTPError) as exc:
            opener.open(req, timeout=5)
        assert exc.value.code == 405
    finally:
        httpd.shutdown()
        httpd.server_close()


def test_sec05_sync_upstream_robust_extraction_and_safety(tmp_path):
    # 1. Estrazione con "];" dentro una stringa (rompeva la vecchia regex)
    html_with_bracket = """
    <script>
    const QUESTIONS = [
      {
        "id": 1,
        "title": "Array C",
        "topic": "fondamenti",
        "question": "Cosa fa <code>int a[2] = {1,2};</code> e <code>arr[0];</code>?",
        "options": [
          {"origKey": "a", "text": "Valida <code>x[0];</code>"},
          {"origKey": "b", "text": "B"},
          {"origKey": "c", "text": "C"},
          {"origKey": "d", "text": "D"}
        ],
        "correctKey": "a",
        "refs": "Cap. 1",
        "explanation": ["Spiegazione con ]; dentro."],
        "difficulty": "facile"
      },
      {
        "id": 2,
        "title": "Ostile",
        "topic": "fondamenti",
        "question": "<img src=x onerror=alert(1)>Testo",
        "options": "NON_LISTA",
        "correctKey": "zzz",
        "refs": "R",
        "explanation": ["E"]
      }
    ];
    </script>
    """
    extracted = sync_upstream.extract_questions_from_html(html_with_bracket)
    assert len(extracted) == 2

    # 2. Blocco se file locale corrotto (nessuna perdita di domande personali!)
    corrupt_json = tmp_path / "telecomunicazioni.json"
    corrupt_json.write_text('{"questions": [', encoding="utf-8")
    with pytest.raises(RuntimeError):
        sync_upstream.sync_pool(
            json_path=str(corrupt_json),
            js_path=str(tmp_path / "telecomunicazioni.js"),
            backup_dir=str(tmp_path / "backup"),
            upstream_html=html_with_bracket,
            auto_yes=True,
        )

    # 3. Backup datato + preservazione custom:true + scarto domanda ostile
    valid_json = tmp_path / "telecomunicazioni.json"
    valid_js = tmp_path / "telecomunicazioni.js"
    backup_dir = tmp_path / "backup"
    initial = {
        "course_id": "telecomunicazioni",
        "course_title": "TLC",
        "topics": {"fondamenti": "Fondamenti"},
        "questions": [
            {
                "id": 201,
                "title": "Personale",
                "topic": "fondamenti",
                "question": "Mia domanda",
                "options": [
                    {"origKey": "a", "text": "A"}, {"origKey": "b", "text": "B"},
                    {"origKey": "c", "text": "C"}, {"origKey": "d", "text": "D"}
                ],
                "correctKey": "a",
                "refs": "Appunti",
                "explanation": ["Ok"],
                "difficulty": "medio",
                "custom": True,
            }
        ],
    }
    valid_json.write_text(json.dumps(initial), encoding="utf-8")

    res = sync_upstream.sync_pool(
        json_path=str(valid_json),
        js_path=str(valid_js),
        backup_dir=str(backup_dir),
        upstream_html=html_with_bracket,
        auto_yes=True,
    )
    assert res["status"] == "ok"
    assert res["rejected"] == 1
    assert res["custom_preserved"] == 1
    assert res["backup"] and os.path.isfile(res["backup"])

    saved = json.loads(valid_json.read_text(encoding="utf-8"))
    ids = [q["id"] for q in saved["questions"]]
    assert 1 in ids and 201 in ids and 2 not in ids


def test_dat01_02_03_datasets_lint_clean():
    assert lint_data.lint_course("telecomunicazioni") == []
    assert lint_data.lint_course("pajc") == []

    # Verifica esplicita DAT-01 su PAJC reale (generics escaped e solo domande ufficiali)
    with open(os.path.join(ROOT, "data", "pajc.json"), "r", encoding="utf-8") as f:
        pajc = json.load(f)
    assert len(pajc["questions"]) >= 130
    q7 = next(q for q in pajc["questions"] if q["id"] == 7)
    assert "&lt;String" in (q7["question"] + " ".join(q7["explanation"]) + " ".join(o["text"] for o in q7["options"]))
