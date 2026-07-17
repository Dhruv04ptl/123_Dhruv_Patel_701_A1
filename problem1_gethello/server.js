const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3001;
const htmlPath = path.join(__dirname, 'index.html');

const server = http.createServer((req, res) => {
  if (req.url === '/gethello' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Hello NodeJS!!');
    return;
  }

  if (req.url === '/' || req.url === '/index.html') {
    fs.readFile(htmlPath, (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Server error');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(data);
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
});

server.listen(port, () => {
  console.log(`Problem 1 server is running at http://localhost:${port}`);
});
