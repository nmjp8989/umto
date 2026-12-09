import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.static(__dirname, { index: 'index.html' }));

app.listen(port, '0.0.0.0', () => {
  console.log(`Umto static server listening on http://0.0.0.0:${port}`);
});
