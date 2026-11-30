import OpenAI from "openai";

const apiKey = process.env.API_ZENO_KEY;
if (!apiKey) {
  throw new Error("API_ZENO_KEY is required");
}

const openAIBaseURL = trimTrailingSlash(
  process.env.API_ZENO_BASE_URL || "http://127.0.0.1:8001/v1",
);
const proxyOrigin = trimTrailingSlash(
  process.env.API_ZENO_PROXY_ORIGIN || openAIBaseURL.replace(/\/v1$/, ""),
);

const chatModel = process.env.API_ZENO_OPENAI_CHAT_MODEL || "gpt-4o-mini";
const responsesModel = process.env.API_ZENO_OPENAI_RESPONSES_MODEL || chatModel;
const claudeModel = process.env.API_ZENO_CLAUDE_MODEL || "claude-sonnet-4-6";
const geminiModel = process.env.API_ZENO_GEMINI_MODEL || "gemini-2.0-flash";

const openai = new OpenAI({
  apiKey,
  baseURL: openAIBaseURL,
});

await run("OpenAI SDK /v1/chat/completions", async () => {
  const result = await openai.chat.completions.create({
    model: chatModel,
    messages: [{ role: "user", content: "API-Zeno Phase 2 SDK E2E chat" }],
    max_tokens: 32,
  });
  assert(result.object === "chat.completion", "expected chat.completion object");
  assert(Array.isArray(result.choices) && result.choices.length > 0, "expected choices");
});

await run("OpenAI SDK /v1/responses", async () => {
  const result = await openai.responses.create({
    model: responsesModel,
    input: "API-Zeno Phase 2 SDK E2E responses",
    max_output_tokens: 32,
  });
  assert(result.object === "response", "expected response object");
  assert(result.id, "expected response id");
});

await run("Claude HTTP /v1/messages", async () => {
  const body = await postJSON(`${openAIBaseURL}/messages`, {
    model: claudeModel,
    max_tokens: 32,
    messages: [{ role: "user", content: "API-Zeno Phase 2 SDK E2E Claude" }],
  }, {
    "anthropic-version": "2023-06-01",
  });
  assert(body.id, "expected Claude message id");
  assert(Array.isArray(body.content), "expected Claude content array");
});

await run("Gemini HTTP /v1beta/models/{model}:generateContent", async () => {
  const modelPath = encodeURIComponent(geminiModel);
  const body = await postJSON(`${proxyOrigin}/v1beta/models/${modelPath}:generateContent`, {
    contents: [
      { role: "user", parts: [{ text: "API-Zeno Phase 2 SDK E2E Gemini" }] },
    ],
  });
  assert(Array.isArray(body.candidates), "expected Gemini candidates");
});

if (process.exitCode) {
  process.exit(process.exitCode);
}

async function postJSON(url, payload, headers = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...headers,
    },
    body: JSON.stringify(payload),
  });
  const text = await response.text();
  let body;
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    body = { raw: text };
  }
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${JSON.stringify(body)}`);
  }
  return body;
}

async function run(name, fn) {
  try {
    await fn();
    console.log(`[phase2-sdk-e2e] PASS ${name}`);
  } catch (error) {
    process.exitCode = 1;
    console.error(`[phase2-sdk-e2e] FAIL ${name}: ${error.message}`);
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function trimTrailingSlash(value) {
  return String(value).replace(/\/+$/, "");
}
