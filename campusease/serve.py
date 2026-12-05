# -*- coding: utf-8 -*-
"""Start a local server for CampusEase on the first free port and open it."""
import argparse
import http.server
import socket
import sys
import threading
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PREFERRED_PORTS = [8000, 8080, 5500, 5173, 3000, 8888, 9000]


def port_is_free(port):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        try:
            sock.bind(('127.0.0.1', port))
            return True
        except OSError:
            return False


def choose_port(explicit=None):
    if explicit:
        return explicit
    for port in PREFERRED_PORTS:
        if port_is_free(port):
            return port
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(('127.0.0.1', 0))
        return sock.getsockname()[1]


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        # let hard refreshes and the service worker see new files immediately
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()


def main():
    parser = argparse.ArgumentParser(description='Run the CampusEase local server.')
    parser.add_argument('--port', type=int, help='Use a specific port')
    parser.add_argument('--no-open', action='store_true', help='Do not open a browser')
    args = parser.parse_args()

    port = choose_port(args.port)
    try:
        server = http.server.ThreadingHTTPServer(('127.0.0.1', port), Handler)
    except OSError as exc:
        print(f'Could not start CampusEase on port {port}: {exc}')
        print('Try a different port with: python serve.py --port 8090')
        return 1

    url = f'http://localhost:{port}/'
    print('=' * 58)
    print('  CampusEase is running')
    print(f'  Open: {url}')
    print('  Press Ctrl+C to stop the server.')
    print('=' * 58, flush=True)

    if not args.no_open:
        threading.Timer(1.0, lambda: webbrowser.open(url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print('\nServer stopped.')
    finally:
        server.server_close()
    return 0


if __name__ == '__main__':
    sys.exit(main())
