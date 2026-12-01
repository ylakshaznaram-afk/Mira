# Mira — Personal AI Assistant

Mira is a voice-enabled assistant for study support, career preparation, and everyday planning. It can send spoken requests from supported browsers and read replies aloud. It supports either a hosted Vercel AI Gateway connection or a local Ollama model.

## Current capabilities and limits

- Chat in Study, Career, and Everyday modes.
- Voice input and spoken replies in browsers that support the Web Speech APIs.
- Hosted model requests through Vercel AI Gateway, or local requests through Ollama.
- Mail, calendar, WhatsApp, and GitHub are not connected yet. Mira does not currently make changes to accounts or project repositories.

Voice recognition is handled by the browser's speech service on supported browsers. Use text input for sensitive content.

## Run locally with a local model

Install [Ollama](https://ollama.com/download), then open a terminal and download a model. This example uses Qwen 3.5 4B; its download is roughly 3.3–4.0 GB, and it needs additional memory while running. Speed and quality depend on the computer.

```powershell
ollama run qwen3.5:4b
```

Keep Ollama running. In a second PowerShell window, start Mira:

```powershell
$env:AI_BASE_URL = "http://127.0.0.1:11434/v1"
$env:AI_MODEL = "qwen3.5:4b"
node dev-server.js
```

Open <http://127.0.0.1:3000>. Local Ollama ignores the placeholder API credential; Mira does not need an AI Gateway key in this mode. Ollama's local OpenAI-compatible API is documented at <https://docs.ollama.com/api/openai-compatibility>.

## Use Vercel AI Gateway

The server-side endpoint in `api/chat.js` uses Vercel AI Gateway by default and selects `openai/gpt-5-mini`. Set a server-only `AI_GATEWAY_API_KEY` for local hosted requests, or enable Vercel OIDC for the deployed project. Never put a real key in browser code or commit it.

The public Vercel deployment cannot reach an Ollama service running at `127.0.0.1` on your computer. Local model mode is for running Mira locally. A hosted model endpoint requires its own compute and may incur usage costs.

## JTP application description

If asked for a project link, describe Mira accurately as a voice-enabled personal assistant application that integrates an existing language model. This project does not train or fine-tune its own foundation model.

For **“Have you built your own AI Model?”**, answer **No** unless you separately trained or fine-tuned a model yourself.
