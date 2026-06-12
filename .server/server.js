const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.argv[2] || 3000;
const ROOT = path.resolve(__dirname, '..');

const MIME = {
    '.html':'text/html;charset=utf-8','.css':'text/css','.js':'application/javascript',
    '.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml',
    '.ico':'image/x-icon','.txt':'text/plain',
};

http.createServer((req, res) => {
    let url = req.url.split('?')[0];
    if (url === '/') url = '/index.html';
    const file = path.join(ROOT, url);
    // Security: prevent path traversal
    if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
    fs.readFile(file, (err, data) => {
        if (err) { res.writeHead(404); res.end('404'); return; }
        const ext = path.extname(file).toLowerCase();
        res.writeHead(200, {'Content-Type': MIME[ext] || 'application/octet-stream','Cache-Control':'no-cache'});
        res.end(data);
    });
}).listen(PORT, () => {
    console.log('Server running at http://localhost:' + PORT);
    console.log('Press Ctrl+C to stop');
});
