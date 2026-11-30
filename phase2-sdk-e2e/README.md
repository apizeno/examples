# Phase 2 SDK E2E

Executable checks for the Phase 2 "change Base URL + key" contract.

```bash
npm install
API_ZENO_KEY=sk-... npm test
```

Environment variables:

```bash
API_ZENO_BASE_URL=http://127.0.0.1:8001/v1
API_ZENO_PROXY_ORIGIN=http://127.0.0.1:8001
API_ZENO_OPENAI_CHAT_MODEL=gpt-4o-mini
API_ZENO_OPENAI_RESPONSES_MODEL=gpt-4o-mini
API_ZENO_CLAUDE_MODEL=claude-sonnet-4-6
API_ZENO_GEMINI_MODEL=gemini-2.0-flash
```

Coverage:

- OpenAI SDK call to `/v1/chat/completions`.
- OpenAI SDK call to `/v1/responses`.
- Claude Messages-compatible HTTP call to `/v1/messages`.
- Gemini-compatible HTTP call to `/v1beta/models/{model}:generateContent`.

Claude and Gemini are intentionally HTTP checks here because the gateway API key is accepted through the shared auth middleware and the native SDKs differ in how they expose custom gateway auth.
