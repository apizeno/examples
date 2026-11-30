import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.API_ZENO_KEY,
  baseURL: process.env.API_ZENO_BASE_URL || "https://api.api-zeno.com/v1",
});

const result = await client.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [{ role: "user", content: "Hello api-zeno" }],
});

console.log(result.choices[0]?.message?.content);
