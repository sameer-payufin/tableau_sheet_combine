#!/usr/bin/env python3
"""
Simple HTTP server for Tableau Extension development
Run this script, then add the .trex extension to your Tableau dashboard
"""

import http.server
import socketserver
import os
import sys

PORT = 8765

class CORSRequestHandler(http.server.SimpleHTTPRequestHandler):
    """HTTP request handler with CORS headers"""
    
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        super().end_headers()
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()
    
    def log_message(self, format, *args):
        print(f"[{self.log_date_time_string()}] {args[0]}")

def main():
    # Change to script directory
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    print("")
    print("╔════════════════════════════════════════════════════════════╗")
    print("║                                                            ║")
    print("║   🚀 Combine Sheets Extension Server                       ║")
    print("║                                                            ║")
    print(f"║   Server running at: http://localhost:{PORT}                ║")
    print("║                                                            ║")
    print("╠════════════════════════════════════════════════════════════╣")
    print("║                                                            ║")
    print("║   📋 Next Steps:                                           ║")
    print("║                                                            ║")
    print("║   1. Open Tableau Desktop                                  ║")
    print("║   2. Open your dashboard with the sheets                   ║")
    print("║   3. Go to Dashboard → Extensions → Add Extension          ║")
    print("║   4. Click \"Access Local Extensions\"                       ║")
    print("║   5. Select \"combine_reports.trex\" file                    ║")
    print("║                                                            ║")
    print("╚════════════════════════════════════════════════════════════╝")
    print("")
    print("Press Ctrl+C to stop the server")
    print("")
    
    with socketserver.TCPServer(("", PORT), CORSRequestHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n👋 Shutting down server...")
            httpd.shutdown()
            sys.exit(0)

if __name__ == "__main__":
    main()


