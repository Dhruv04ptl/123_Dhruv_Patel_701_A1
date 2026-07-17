const http = require('http');

const port = 3003;

const server = http.createServer(async (req, res) => {
  if (req.url === '/google') {
    try {
      const response = await fetch('https://www.google.com');
      const text = await response.text();
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(text);
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Could not fetch Google page');
    }
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
});

server.listen(port, () => {
  console.log(`Problem 7 server is running at http://localhost:${port}/google`);
});
