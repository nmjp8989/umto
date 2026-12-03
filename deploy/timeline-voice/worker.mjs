const maxAudio = 900_000;
const models = { gemini: 'gemini-3.8-flash-tts', mimo: 'mimo-v2.5-tts' };
const providers = {
  gemini: {
    url: model => 'https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent',
    async request(env, text, language, fetcher) {
      const model = env.GEMINI_TTS_MODEL || models.gemini;
      const languageName = language === 'pa' ? 'Punjabi (Gurmukhi)' : 'English';
      const response = await fetcher(this.url(model), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text, speech_metadata: {
            style: 'Read only the written dialogue in natural ' + languageName + ' at a conversational pace.'
          } }] }],
          generationConfig: { responseModalities: ['AUDIO'], speechConfig: {
            voiceConfig: { voice: env.GEMINI_TTS_VOICE || 'Puck' }
          } }
        }), signal: AbortSignal.timeout(60_000)
      });
      await checkProvider(response);
      const data = await response.json();
      const audio = data.candidates?.[0]?.content?.parts?.find(part => part.inlineData?.data)?.inlineData;
      if (!audio) throw new VoiceError(502, 'Gemini returned no audio.');
      const bytes = decode(audio.data);
      if (header(bytes, 'RIFF')) return [bytes, 'audio/wav'];
      const rate = audio.mimeType?.match(/rate=(\d+)/i)?.[1] ?? '24000';
      if (!/audio\/(L16|pcm)/i.test(audio.mimeType ?? '') || ![16000, 22050, 24000, 44100, 48000].includes(Number(rate))) {
        throw new VoiceError(502, 'Gemini returned an unsupported audio format.');
      }
      return [wav(bytes, Number(rate)), 'audio/wav'];
    }
  },
  mimo: {
    async request(env, text, language, fetcher) {
      const response = await fetcher('https://api.xiaomimimo.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'api-key': env.MIMO_API_KEY },
        body: JSON.stringify({
          model: env.MIMO_TTS_MODEL || models.mimo,
          messages: [{ role: 'user', content: 'Natural conversational English.' }, { role: 'assistant', content: text }],
          audio: { format: 'mp3', voice: env.MIMO_TTS_VOICE || 'mimo_default' }
        }), signal: AbortSignal.timeout(60_000)
      });
      await checkProvider(response);
      const data = await response.json();
      const audio = data.choices?.[0]?.message?.audio?.data;
      if (!audio) throw new VoiceError(502, 'MiMo returned no audio.');
      return [decode(audio), 'audio/mpeg'];
    }
  }
};

class VoiceError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
async function checkProvider(result) {
  if (result.ok) return;
  await result.body?.cancel();
  if (result.status === 429) throw new VoiceError(429, 'The voice provider is rate limited. Try again shortly.');
  if ([401, 403].includes(result.status)) throw new VoiceError(502, 'The voice provider rejected the configured credentials.');
  throw new VoiceError(502, 'The voice provider could not generate this line.');
}
const header = (bytes, value) => [...value].every((char, i) => char.charCodeAt(0) === bytes[i]);
function decode(value) {
  if (value.length > Math.ceil(maxAudio / 3) * 4) throw new VoiceError(413, 'The generated audio is too large. Split the dialogue into shorter clips.');
  return Uint8Array.from(atob(value), char => char.charCodeAt(0));
}
function wav(pcm, rate) {
  if (pcm.length % 2) throw new VoiceError(502, 'Gemini returned incomplete audio.');
  const bytes = new Uint8Array(44 + pcm.length);
  const view = new DataView(bytes.buffer);
  for (const [offset, name] of [[0, 'RIFF'], [8, 'WAVEfmt '], [36, 'data']]) {
    bytes.set(new TextEncoder().encode(name), offset);
  }
  for (const [offset, value] of [[4, bytes.length - 8], [16, 16], [24, rate], [28, rate * 2], [40, pcm.length]]) {
    view.setUint32(offset, value, true);
  }
  for (const [offset, value] of [[20, 1], [22, 1], [32, 2], [34, 16]]) view.setUint16(offset, value, true);
  bytes.set(pcm, 44);
  return bytes;
}
async function authenticated(request, secret) {
  if (!secret) return false;
  const supplied = request.headers.get('Authorization') ?? '';
  if (supplied.length > 1024) return false;
  const encoder = new TextEncoder();
  const [expected, actual] = await Promise.all(['Bearer ' + secret, supplied].map(value =>
    crypto.subtle.digest('SHA-256', encoder.encode(value))));
  const received = new Uint8Array(actual);
  return new Uint8Array(expected).reduce((diff, value, i) => diff | (value ^ received[i]), 0) === 0;
}
async function readPayload(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) throw new VoiceError(415, 'Expected JSON.');
  const reader = request.body?.getReader();
  if (!reader) throw new VoiceError(400, 'Missing dialogue.');
  let length = 0, content = '';
  const decoder = new TextDecoder();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > 8192) {
      await reader.cancel();
      throw new VoiceError(413, 'The request is too large.');
    }
    content += decoder.decode(value, { stream: true });
  }
  try { return JSON.parse(content + decoder.decode()); }
  catch { throw new VoiceError(400, 'Invalid dialogue request.'); }
}

export async function handleVoice(request, env, fetcher = fetch) {
  const origin = request.headers.get('Origin');
  const allowed = (env.UMTO_ALLOWED_ORIGINS || 'https://nmjp8989.github.io').split(',').map(value => value.trim());
  const headers = new Headers({ 'Cache-Control': 'no-store', Vary: 'Origin' });
  if (origin && allowed.includes(origin)) headers.set('Access-Control-Allow-Origin', origin);
  const reply = (status, message) => {
    headers.set('Content-Type', 'application/json; charset=utf-8');
    return new Response(JSON.stringify({ error: message }), { status, headers });
  };
  if (new URL(request.url).pathname !== '/voice') return reply(404, 'Voice endpoint not found.');
  if (origin && !allowed.includes(origin)) return reply(403, 'This studio origin is not allowed.');
  if (request.method === 'OPTIONS') {
    headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
    headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    headers.set('Access-Control-Allow-Private-Network', 'true');
    return new Response(null, { status: 204, headers });
  }
  if (request.method !== 'POST') return reply(405, 'Use POST to generate voice.');
  if (!env.UMTO_VOICE_TOKEN) return reply(503, 'The voice service has not been configured.');
  if (!await authenticated(request, env.UMTO_VOICE_TOKEN)) return reply(401, 'The studio voice access token is missing or incorrect.');
  try {
    const payload = await readPayload(request);
    const { provider, language, text } = payload ?? {};
    if (!['gemini', 'mimo'].includes(provider) || !['en', 'pa'].includes(language) ||
        typeof text !== 'string' || !text.trim() || text.length > 500 || (provider === 'mimo' && language !== 'en')) {
      throw new VoiceError(400, 'Choose a supported language and enter up to 500 characters.');
    }
    if (!env[provider === 'gemini' ? 'GEMINI_API_KEY' : 'MIMO_API_KEY']) {
      throw new VoiceError(503, 'This provider is not configured on the voice service.');
    }
    const [data, mime] = await providers[provider].request(env, text.trim(), language, fetcher);
    if (!data.length || data.length > maxAudio) throw new VoiceError(413, 'Split this dialogue into shorter clips.');
    headers.set('Content-Type', mime);
    return new Response(data, { headers });
  } catch (error) {
    if (error instanceof VoiceError) return reply(error.status, error.message);
    if (error.name === 'TimeoutError') return reply(504, 'The voice request timed out.');
    return reply(502, 'The voice provider returned an unreadable response.');
  }
}
export default { fetch: (request, env) => handleVoice(request, env) };
