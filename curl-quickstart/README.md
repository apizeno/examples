# curl quickstart

```bash
export API_ZENO_KEY="sk-..."

curl https://api-zeno.com/v1/chat/completions \
  -H "Authorization: Bearer $API_ZENO_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-6.2-sol",
    "messages": [
      { "role": "user", "content": "Hello api-zeno" }
    ]
  }'
```
