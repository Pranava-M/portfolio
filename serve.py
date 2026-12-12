#!/usr/bin/env python3
"""Run the site locally:  python3 serve.py   ->  http://localhost:8000"""
import http.server, socketserver, webbrowser, os

os.chdir(os.path.dirname(os.path.abspath(__file__)))
PORT = 8000

class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

with socketserver.TCPServer(("", PORT), H) as httpd:
    print(f"Serving at http://localhost:{PORT}  (Ctrl+C to stop)")
    try:
        webbrowser.open(f"http://localhost:{PORT}")
    except Exception:
        pass
    httpd.serve_forever()
