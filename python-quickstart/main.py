import os

from openai import OpenAI


client = OpenAI(
    api_key=os.environ["API_ZENO_KEY"],
    base_url=os.environ.get("API_ZENO_BASE_URL", "https://api.api-zeno.com/v1"),
)

result = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "Hello api-zeno"}],
)

print(result.choices[0].message.content)
