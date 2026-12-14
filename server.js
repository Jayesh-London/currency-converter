import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const ALLOWED_FILES = new Set([
  '/index.html',
  '/manifest.json',
  '/sw.js',
]);

app.use((req, res, next) => {
  if (req.path === '/' || ALLOWED_FILES.has(req.path)) {
    return next();
  }
  return res.status(404).send('Not found');
});

app.use(express.static(__dirname, {
  index: 'index.html',
}));

app.listen(PORT, HOST, () => {
  console.log(`Simple Offline Currency Converter running at http://${HOST}:${PORT}`);
});
