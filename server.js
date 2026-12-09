'use strict';

const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use(express.static(path.join(__dirname), {
  extensions: ['html']
}));

app.use((req, res) => {
  if (req.path.endsWith('.js') || req.path.endsWith('.mjs')) {
    return res.status(404).type('application/javascript').send('// Not found\n');
  }
  res.status(404).type('text/plain').send('Not found');
});

app.listen(PORT, HOST, () => {
  console.log(`Umto static server listening on http://${HOST}:${PORT}`);
});
