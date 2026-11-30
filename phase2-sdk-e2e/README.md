# Phase 2 SDK E2E

Executable checks for the Phase 2 "change Base URL + key" contract.

```bash
npm install
API_ZENO_KEY=sk-... npm test
```

Environment variables:

```bash
API_ZENO_BASE_URL=https://api-zeno.com/v1
API_ZENO_PROXY_ORIGIN=https://api-zeno.com
API_ZENO_OPENAI_CHAT_MODEL=gpt-6.2-sol
API_ZENO_OPENAI_RESPONSES_MODEL=gpt-6.2-sol
API_ZENO_CLAUDE_MODEL=claude-sonnet-5-5
API_ZENO_GEMINI_MODEL=gemini-4-argon
```

Coverage:

- OpenAI SDK call to `/v1/chat/completions`.
- OpenAI SDK call to `/v1/responses`.
- Claude Messages-compatible HTTP call to `/v1/messages`.
- Gemini-compatible HTTP call to `/v1beta/models/{model}:generateContent`.

Claude and Gemini are intentionally HTTP checks here because the gateway API key is accepted through the shared auth middleware and the native SDKs differ in how they expose custom gateway auth.
