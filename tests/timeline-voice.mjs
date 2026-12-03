import assert from 'node:assert/strict';
import { test } from 'node:test';
import { handleVoice } from '../deploy/timeline-voice/worker.mjs';

const env = { UMTO_VOICE_TOKEN: 'test-studio', GEMINI_API_KEY: 'test-gemini', MIMO_API_KEY: 'test-mimo' };
const origin = 'https://nmjp8989.github.io';
function request(body, changes = {}) {
  return new Request('https://example.com/voice', {
    method: 'POST',
    headers: { Origin: origin, Authorization: 'Bearer test-studio', 'Content-Type': 'application/json', ...changes },
    body: JSON.stringify(body)
  });
}
const punjabi = { provider: 'gemini', language: 'pa', text: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ।' };

test('only an allowed origin and the complete bearer token can submit a line', async () => {
  const unexpected = () => assert.fail('The provider must not be called.');
  assert.equal((await handleVoice(request(punjabi, { Authorization: 'test-studio' }), env, unexpected)).status, 401);
  assert.equal((await handleVoice(request(punjabi, { Origin: 'https://another.example' }), env, unexpected)).status, 403);
  const options = new Request('https://example.com/voice', { method: 'OPTIONS', headers: { Origin: origin } });
  const result = await handleVoice(options, env, unexpected);
  assert.equal(result.status, 204);
  assert.equal(result.headers.get('Access-Control-Allow-Origin'), origin);
});

test('Gemini sends the configured Punjabi voice and wraps PCM for browser playback', async () => {
  const result = await handleVoice(request(punjabi), env, async (url, init) => {
    assert.match(url, /gemini-3\.8-flash-tts:generateContent$/);
    assert.equal(init.headers['x-goog-api-key'], env.GEMINI_API_KEY);
    const payload = JSON.parse(init.body);
    assert.equal(payload.contents[0].parts[0].text, punjabi.text);
    assert.match(payload.contents[0].parts[0].speech_metadata.style, /Punjabi/);
    return Response.json({ candidates: [{ content: { parts: [{
      inlineData: { data: btoa(String.fromCharCode(0, 0, 1, 0)), mimeType: 'audio/L16;rate=24000' }
    }] } }] });
  });
  assert.equal(result.status, 200);
  assert.equal(result.headers.get('Content-Type'), 'audio/wav');
  const wav = await result.arrayBuffer();
  assert.equal(new TextDecoder().decode(wav.slice(0, 4)), 'RIFF');
  assert.equal(new DataView(wav).getUint32(24, true), 24000);
});

test('MiMo sends English dialogue and returns the synthesized MP3', async () => {
  const result = await handleVoice(request({ provider: 'mimo', language: 'en', text: 'Hello, Meher.' }), env, async (url, init) => {
    assert.match(url, /^https:\/\/api\.xiaomimimo\.com\//);
    assert.equal(init.headers['api-key'], env.MIMO_API_KEY);
    const payload = JSON.parse(init.body);
    assert.equal(payload.audio.voice, 'mimo_default');
    assert.equal(payload.messages.at(-1).content, 'Hello, Meher.');
    return Response.json({ choices: [{ message: { audio: { data: btoa('ID3example') } } }] });
  });
  assert.equal(result.headers.get('Content-Type'), 'audio/mpeg');
  assert.equal(await result.text(), 'ID3example');
  const invalid = await handleVoice(request({ ...punjabi, provider: 'mimo' }), env,
    () => assert.fail('MiMo should not be called for Punjabi.'));
  assert.equal(invalid.status, 400);
});

test('missing provider keys and upstream quotas return actionable errors', async () => {
  const missing = await handleVoice(request(punjabi), { ...env, GEMINI_API_KEY: '' },
    () => assert.fail('Provider credentials are required.'));
  assert.equal(missing.status, 503);
  const limited = await handleVoice(request(punjabi), env, async () => new Response('internal provider details', { status: 429 }));
  assert.equal(limited.status, 429);
  assert.match((await limited.json()).error, /rate limited/);
});
