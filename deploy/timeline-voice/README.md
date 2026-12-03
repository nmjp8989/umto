# Timeline Studio voice service

This service generates dialogue for an Umto Timeline Studio clip. It supports Gemini in Punjabi (Gurmukhi) and English, and MiMo in English. Timeline Studio uses the audio duration and waveform to set clip length and estimate mouth shapes.

The existing GitHub Actions voice jobs keep their configuration. Their secrets are scoped to Actions. Configure the same provider keys separately as secrets on the voice service. The editor uses a separate `UMTO_VOICE_TOKEN` to authorize requests and holds it in the current page only. Do not use a provider key for this token.

## Hosted service

Use the **Deploy Timeline Studio voice** workflow on the repository's Actions tab. It reuses the Gemini and MiMo keys already configured in GitHub Actions and deploys the service with the keys in Cloudflare Worker secrets.

1. In GitHub Actions settings, add `CLOUDFLARE_ACCOUNT_ID` as a repository variable or secret. Add a `CLOUDFLARE_API_TOKEN` secret with Workers edit access to that account. Cloudflare must have a workers.dev subdomain configured.
2. Add a separate long random `UMTO_VOICE_TOKEN` as a repository secret. This is what the studio uses to authorize voice generation. Keep a copy in your password manager.
3. Run the workflow from `main`. It checks authorization and generates a short sample with each configured provider before showing the `/voice` URL in its run summary.
4. In Timeline Studio, add a **Dialogue & lip-sync** action, then enter your studio token and confirm the service URL under **Voice service connection**. Type a line, select a voice, and click **Generate voice**. Auto detects Punjabi from Gurmukhi text. Select Punjabi explicitly for transliterated Punjabi.

The workflow runs only on manual dispatch. For a manual deployment instead, run `wrangler deploy` from this directory and configure `UMTO_VOICE_TOKEN`, `GEMINI_API_KEY`, and `MIMO_API_KEY` as Worker secrets.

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

The defaults are Gemini `gemini-3.8-flash-tts` with Puck and MiMo `mimo-v2.5-tts` with `mimo_default`. Override them with `GEMINI_TTS_MODEL`, `GEMINI_TTS_VOICE`, `MIMO_TTS_MODEL`, and `MIMO_TTS_VOICE` if your account needs different supported settings.
