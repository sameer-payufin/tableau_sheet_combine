const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8765;

const MIME_TYPES = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.trex': 'application/xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    
    let filePath = req.url === '/' ? '/index.html' : req.url;
    
    // Remove query strings if any
    filePath = filePath.split('?')[0];
    
    filePath = path.join(__dirname, filePath);
    
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    
    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                console.error(`  ❌ File not found: ${filePath}`);
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('404 - File not found');
            } else {
                console.error(`  ❌ Server error: ${err.message}`);
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('500 - Internal server error');
            }
            return;
        }
        
        console.log(`  ✅ Serving: ${filePath}`);
        res.writeHead(200, {
            'Content-Type': contentType,
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Cache-Control': 'no-cache'
        });
        res.end(content);
    });
});

server.listen(PORT, () => {
    console.log('');
    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║                                                            ║');
    console.log('║   🚀 Combine Sheets Extension Server                       ║');
    console.log('║                                                            ║');
    console.log(`║   Server running at: http://localhost:${PORT}                ║`);
    console.log('║                                                            ║');
    console.log('╠════════════════════════════════════════════════════════════╣');
    console.log('║                                                            ║');
    console.log('║   📋 Next Steps:                                           ║');
    console.log('║                                                            ║');
    console.log('║   1. Open Tableau Desktop                                  ║');
    console.log('║   2. Open your dashboard with the sheets                   ║');
    console.log('║   3. Go to Dashboard → Extensions → Add Extension          ║');
    console.log('║   4. Click "Access Local Extensions"                       ║');
    console.log('║   5. Select "combine_reports.trex" file                    ║');
    console.log('║                                                            ║');
    console.log('╚════════════════════════════════════════════════════════════╝');
    console.log('');
    console.log('Press Ctrl+C to stop the server');
    console.log('');
});

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\n👋 Shutting down server...');
    server.close(() => {
        console.log('Server closed');
        process.exit(0);
    });
});
