import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import { handleVoice } from './worker.mjs';

if (!process.env.UMTO_VOICE_TOKEN) throw Error('Set UMTO_VOICE_TOKEN before starting the voice service.');
const port = Number(process.env.PORT || 8787);
createServer(async (incoming, outgoing) => {
  const { method, headers, url } = incoming;
  const request = new Request(new URL(url, 'http://localhost'), {
    method, headers, ...(method === 'POST' ? { body: Readable.toWeb(incoming), duplex: 'half' } : {})
  });
  const response = await handleVoice(request, process.env);
  outgoing.writeHead(response.status, Object.fromEntries(response.headers));
  if (response.body) Readable.fromWeb(response.body).pipe(outgoing);
  else outgoing.end();
}).listen(port, '127.0.0.1', () => console.log('Umto voice service listening on http://localhost:' + port + '/voice'));
