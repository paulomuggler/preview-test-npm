const express = require('express');
const os = require('os');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head><title>Preview Test</title></head>
    <body>
      <h1>Preview VM Test Server</h1>
      <p>Server Time: ${new Date().toISOString()}</p>
      <p>Hostname: ${os.hostname()}</p>
    </body>
    </html>
  `;
  res.send(html);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server running at http://0.0.0.0:${port}`);
});
