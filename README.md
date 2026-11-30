# Mira — Personal AI Assistant

Mira is a small, responsive AI assistant demo with three focus modes: **Study coach**, **Career coach**, and **Everyday helper**. It can explain topics, make study plans, help draft job application materials, and organize daily tasks. It drafts and plans; the user reviews before anything is sent or changed.

## Run locally

Requires Node.js 18 or later. No package install is needed.

In PowerShell, set a Vercel AI Gateway key for the current terminal session, then start the app:

```powershell
$env:AI_GATEWAY_API_KEY = "your-key"
node dev-server.js
```

Open <http://127.0.0.1:3000>. Never put a real key in the source files or commit it. On Vercel, a deployed function can use the project's `VERCEL_OIDC_TOKEN` instead of a stored API key.

## AI connection

The server-side endpoint in `api/chat.js` sends chat requests to Vercel AI Gateway's OpenAI-compatible Chat Completions API. It uses `openai/gpt-5-mini` by default; set `AI_GATEWAY_MODEL` to another model ID if needed. The API key stays on the server and is never sent to the browser.

To deploy on Vercel, enable AI Gateway access for the project so the function can authenticate with OIDC. Local runs need `AI_GATEWAY_API_KEY` or a linked Vercel OIDC token. Requests use a capped history and response length, but this demo has no durable user accounts, conversation storage, or external email/calendar integrations.

## What to say in the JTP form

If the form asks for a project link, use the live demo URL once deployed or this source repository if you publish it. A truthful description is:

> Built Mira, a personal AI assistant prototype for study support, career preparation, and everyday planning. It uses an existing language model through Vercel AI Gateway; I did not train a custom foundation model.

For **“Have you built your own AI Model?”**, answer according to the form's intended meaning. If it means training or fine-tuning a model, this project does **not** count as a custom-trained model. It is an AI-powered application that integrates an existing model.

