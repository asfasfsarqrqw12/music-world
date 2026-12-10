
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {
    console.log(`${req.method} ${req.url}`);

    let filePath;

    if (req.url === '/') {
        filePath = path.join(__dirname, 'views', 'index.html');
    } else if (req.url === '/about') {
        filePath = path.join(__dirname, 'views', 'about.html');
    } else if (req.url === '/contact') {
        filePath = path.join(__dirname, 'views', 'contact.html');
    } else if (req.url === '/style.css') {
        filePath = path.join(__dirname, 'public', 'style.css');
    } else {
        filePath = path.join(__dirname, 'views', '404.html');
        res.statusCode = 404;
    }

    const contentType = filePath.endsWith('.css')
        ? 'text/css'
        : 'text/html';

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.statusCode = 500;
            res.end('Internal Server Error');
            return;
        }

        res.setHeader('Content-Type', contentType);
        res.end(data);
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
