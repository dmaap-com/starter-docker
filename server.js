// A small web server in Node.js with no dependencies: a page, a JSON route and a health check.
// The Dockerfile decides how it is built and run, so you can swap it for any language.
import http from 'node:http';

const port = Number(process.env.PORT) || 8080;

function page(renderedAt) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Dockerfile starter</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 40rem; margin: 4rem auto; padding: 0 1.25rem; line-height: 1.6; color: #0a0a0c; }
    code { background: #f1f0f5; padding: 0.1rem 0.35rem; border-radius: 4px; }
    a { color: #5b21c9; }
    .small { font-size: 0.875rem; color: #555; }
  </style>
</head>
<body>
  <main>
    <h1>Your Docker container is running</h1>
    <p>This page was rendered at <code>${renderedAt}</code>, by a container built from this repository's <code>Dockerfile</code>, running as a user without root rights.</p>
    <ul>
      <li><a href="/api/hello">/api/hello</a>: a JSON route</li>
      <li><a href="/health">/health</a>: the health check Dmaap waits for</li>
    </ul>
    <p class="small">Hosted on <a href="https://dmaap.com">Dmaap</a>. Docs: <a href="https://app.dmaap.com/docs">app.dmaap.com/docs</a></p>
  </main>
</body>
</html>`;
}

function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return json(res, 405, { error: 'method not allowed' });
  }
  if (pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(page(new Date().toISOString()));
  }
  if (pathname === '/api/hello') {
    return json(res, 200, { message: 'Hello from a Dockerfile on Dmaap' });
  }
  // Dmaap sends visitors to a new version only after this answers with a status below 400.
  if (pathname === '/health') {
    return json(res, 200, { status: 'ok' });
  }
  return json(res, 404, { error: 'not found' });
});

// Listen on all addresses, not only localhost, on the port Dmaap sets.
server.listen(port, '0.0.0.0', () => {
  console.log(`listening on 0.0.0.0:${port}`);
});

// On a new deploy the old version gets SIGTERM: finish open requests, then exit.
process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
});
