#!/usr/bin/env python3
"""
server.py - Server Web Statico Sicuro per Quiz Interattivo (SEC-07)

Caratteristiche di sicurezza:
- Ascolta di default solo su 127.0.0.1 (usa --lan per esporre sulla rete Wi-Fi locale).
- Serve esclusivamente i file statici nella whitelist applicativa
  (index.html, manifest.json, sw.js, css/*, js/*, icons/*, data/*.js).
- Nessun directory listing, nessun CORS *, nessun accesso a .db/.py/.bat/.git/.json.
- API /api/sync/ rimossa (il client utilizza esclusivamente GitHub Gist).
- Multi-thread (ThreadingHTTPServer) con timeout sui socket.
"""

import argparse
import http.server
import os
import posixpath
import socket
import urllib.parse

DIRECTORY = os.path.dirname(os.path.abspath(__file__))

ALLOWED_ROOT_FILES = {"index.html", "manifest.json", "sw.js"}
ALLOWED_PREFIXES = ("css/", "js/", "icons/")
ALLOWED_EXTENSIONS = {".html", ".css", ".js", ".json", ".png", ".svg", ".ico"}


def get_local_ip() -> str:
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
            sock.connect(("8.8.8.8", 80))
            return sock.getsockname()[0]
    except OSError:
        return "127.0.0.1"


def is_allowed_path(raw_path: str) -> str | None:
    """Ritorna il percorso relativo normalizzato se in whitelist, altrimenti None."""
    parsed = urllib.parse.urlparse(raw_path)
    unquoted = urllib.parse.unquote(parsed.path)
    if "\x00" in unquoted or "\\" in unquoted:
        return None
    norm = posixpath.normpath(unquoted)
    if norm.startswith("/.."):
        return None
    rel = norm.lstrip("/")
    if rel == "":
        rel = "index.html"

    # Blocca qualsiasi componente nascosto (es. .git, .gitignore) o risalita
    parts = rel.split("/")
    if any(p in ("", ".", "..") or p.startswith(".") for p in parts):
        return None

    _, ext = os.path.splitext(rel.lower())
    if ext not in ALLOWED_EXTENSIONS:
        return None

    if rel in ALLOWED_ROOT_FILES:
        return rel

    if any(rel.startswith(prefix) for prefix in ALLOWED_PREFIXES):
        return rel

    # In data/ servire SOLO i bundle .js (non i .json duplicati né backup)
    if rel.startswith("data/") and len(parts) == 2 and ext == ".js":
        return rel

    return None


class SecureQuizHandler(http.server.BaseHTTPRequestHandler):
    timeout = 10
    base_directory = DIRECTORY

    def _send_security_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Cache-Control", "no-cache")

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/favicon.ico":
            icon_path = os.path.join(self.base_directory, "icons", "icon-192.png")
            if os.path.isfile(icon_path):
                with open(icon_path, "rb") as f:
                    data = f.read()
                self.send_response(200)
                self.send_header("Content-Type", "image/png")
                self.send_header("Content-Length", str(len(data)))
                self._send_security_headers()
                self.end_headers()
                self.wfile.write(data)
                return
            self.send_error(404)
            return

        rel = is_allowed_path(self.path)
        if not rel:
            self.send_error(404, "Not Found")
            return

        full_path = os.path.realpath(os.path.join(self.base_directory, *rel.split("/")))
        base_real = os.path.realpath(self.base_directory)
        if not full_path.startswith(base_real + os.sep) or not os.path.isfile(full_path):
            self.send_error(404, "Not Found")
            return

        mime_map = {
            ".html": "text/html; charset=utf-8",
            ".css": "text/css; charset=utf-8",
            ".js": "application/javascript; charset=utf-8",
            ".json": "application/manifest+json; charset=utf-8",
            ".png": "image/png",
            ".svg": "image/svg+xml",
            ".ico": "image/x-icon",
        }
        _, ext = os.path.splitext(full_path.lower())
        ctype = mime_map.get(ext, "application/octet-stream")

        try:
            with open(full_path, "rb") as f:
                content = f.read()
        except OSError:
            self.send_error(500, "Internal Server Error")
            return

        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(content)))
        self._send_security_headers()
        self.end_headers()
        self.wfile.write(content)

    def do_HEAD(self):
        rel = is_allowed_path(self.path)
        if not rel:
            self.send_error(404)
            return
        full_path = os.path.realpath(os.path.join(self.base_directory, *rel.split("/")))
        if not os.path.isfile(full_path):
            self.send_error(404)
            return
        self.send_response(200)
        self._send_security_headers()
        self.end_headers()

    def do_POST(self):
        self.send_error(405, "Method Not Allowed")

    def do_PUT(self):
        self.send_error(405, "Method Not Allowed")

    def do_DELETE(self):
        self.send_error(405, "Method Not Allowed")

    def log_message(self, format, *args):
        # Log compatto su stderr
        super().log_message(format, *args)


def create_server(host: str = "127.0.0.1", port: int = 8000, base_directory: str = DIRECTORY):
    class BoundHandler(SecureQuizHandler):
        pass

    BoundHandler.base_directory = base_directory
    httpd = http.server.ThreadingHTTPServer((host, port), BoundHandler)
    httpd.daemon_threads = True
    return httpd


def main():
    parser = argparse.ArgumentParser(description="Server statico sicuro per Quiz Interattivo")
    parser.add_argument("--port", type=int, default=8000, help="Porta HTTP (default: 8000)")
    parser.add_argument("--lan", action="store_true", help="Espone il server statico su 0.0.0.0 (rete locale)")
    args = parser.parse_args()

    host = "0.0.0.0" if args.lan else "127.0.0.1"
    httpd = create_server(host=host, port=args.port)
    actual_port = httpd.server_address[1]

    print("=" * 65)
    print("  QUIZ INTERATTIVO - SERVER STATICO SICURO")
    print("=" * 65)
    print(f"[*] Bind: {host}:{actual_port}")
    print(f"[*] PC:   http://127.0.0.1:{actual_port}")
    if args.lan:
        print(f"[*] LAN:  http://{get_local_ip()}:{actual_port}")
    print("=" * 65)
    print("Premi Ctrl+C per arrestare il server.")

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nArresto del server.")
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
