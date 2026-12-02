# Timeline Studio voice service

This service generates dialogue for an Umto Timeline Studio clip. It supports Gemini in Punjabi (Gurmukhi) and English, and MiMo in English. Timeline Studio uses the audio duration and waveform to set clip length and estimate mouth shapes.

The existing GitHub Actions voice jobs keep their configuration. Their secrets are scoped to Actions. Configure the same provider keys separately as secrets on the voice service. The editor uses a separate `UMTO_VOICE_TOKEN` to authorize requests and holds it in the current page only. Do not use a provider key for this token.

## Hosted service

1. Deploy this directory as a Cloudflare Worker using `wrangler deploy`.
2. Set `UMTO_VOICE_TOKEN` (a long random token), `GEMINI_API_KEY` and `MIMO_API_KEY` with `wrangler secret put NAME` or the Worker dashboard. You can configure either provider independently.
3. In Timeline Studio, add a **Dialogue & lip-sync** action. Open **Voice service connection** and enter the Worker HTTPS URL with `/voice` and your studio token.
4. Type a line, select a voice provider and click **Generate voice**. **Auto · Gemini** selects Punjabi for Gurmukhi text and otherwise selects English. Select Punjabi explicitly for transliterated Punjabi. Ctrl/Command + Enter also generates the current line.

The provider sees the dialogue text you submit for generation. The service does not log or retain it. Use one short line per clip. The request allows up to 500 characters and the returned audio must fit the existing 900 KB clip limit.

## Local service

Run `node --env-file=.env deploy/timeline-voice/local.mjs` from the repository root on Node 22 or later. Keep the env file out of version control. Set these values there:

```dotenv
UMTO_VOICE_TOKEN=
GEMINI_API_KEY=
MIMO_API_KEY=
UMTO_ALLOWED_ORIGINS=https://nmjp8989.github.io,http://localhost:4173
```

The local URL is `http://localhost:8787/voice`. Open Timeline Studio from the allowed origin. A locally served copy avoids browser restrictions on public pages connecting to local services. Pass the studio token in the editor just as for the hosted service.

The defaults are Gemini `gemini-3.8-flash-tts` with Puck and MiMo `mimo-v2.5-tts` with `default_en`. Override them with `GEMINI_TTS_MODEL`, `GEMINI_TTS_VOICE`, `MIMO_TTS_MODEL`, and `MIMO_TTS_VOICE` if your account needs different supported settings.
