const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

app.use('/', createProxyMiddleware({
  target: 'https://generativelanguage.googleapis.com',
  changeOrigin: true,
  secure: true,
}));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Gemini proxy running on port ${port}`));
