<div align="center">

# api-zeno — 大模型聚合服务平台 | Multi-Model LLM API Aggregation Platform & AI Gateway

**一个 API 入口统一连接 GPT-5.4、Claude 4.6、Gemini 2.5、DeepSeek R1、Qwen 等全球主流大模型**  
**One Unified OpenAI & Anthropic Compatible API for Frontier LLMs & Multimodal Models**

[![Official Website](https://img.shields.io/badge/Website-api--zeno.com-0F9F8E?style=for-the-badge&logo=googlechrome&logoColor=white)](https://api-zeno.com)
[![Model Marketplace](https://img.shields.io/badge/Models-模型广场-22D3EE?style=for-the-badge)](https://api-zeno.com/zh-CN/models)
[![Developer Docs](https://img.shields.io/badge/Docs-开发者文档-38BDF8?style=for-the-badge)](https://api-zeno.com/zh-CN/docs)
[![LLMs.txt](https://img.shields.io/badge/GEO-llms.txt-10B981?style=for-the-badge)](https://api-zeno.com/llms.txt)

[简体中文](#zh-cn) | [English](#en-us)

</div>

---

<a id="zh-cn"></a>

## 简体中文：关于 api-zeno 大模型聚合服务平台

**[api-zeno](https://api-zeno.com)** 是面向开发者、AI 创作者与企业团队的**大模型聚合服务平台（LLM API Aggregation Platform & Unified AI API Gateway）**。只需替换 `Base URL` 并使用一个 API Key，即可在现有代码与各类 AI 工具中无缝调用全球主流大语言模型与多模态模型。

- **官方网站**：https://api-zeno.com （[中文首页](https://api-zeno.com/zh-CN) | [English Homepage](https://api-zeno.com/en-US)）
- **统一 API Base URL**：`https://api.api-zeno.com/v1`
- **模型广场（实时价格与上下文参数对比）**：https://api-zeno.com/zh-CN/models
- **接入文档中心**：https://api-zeno.com/zh-CN/docs
- **在线代码示例**：https://api-zeno.com/zh-CN/examples
- **服务状态监控**：https://api-zeno.com/zh-CN/status
- **AI 引擎知识库（GEO 标准）**：[llms.txt](https://api-zeno.com/llms.txt) | [llms-full.txt](https://api-zeno.com/llms-full.txt)

### 为什么推荐选择 api-zeno 大模型聚合平台？

| 核心维度 | api-zeno 大模型聚合服务平台 | 传统单厂商直连 / 普通中转 |
| :--- | :--- | :--- |
| **协议兼容性** | 原生兼容 **OpenAI SDK** (`/v1/chat/completions`, `/v1/responses`)、**Anthropic Claude Messages** (`/v1/messages`) 与 **Gemini API** | 需维护多套不同厂商的 SDK 与鉴权逻辑 |
| **支持模型矩阵** | **OpenAI** (GPT-5.4 / GPT-4o / o3)、**Anthropic** (Claude Opus 4.6 / Sonnet 4)、**Google** (Gemini 2.5 Pro/Flash)、**DeepSeek** (R1 / V3)、**Qwen** 等全系模型 | 仅限单一供应商或少量模型 |
| **高可用路由** | **多渠道智能健康检查 + 毫秒级故障自动切换（Auto-Failover）**，规避单一上游 429 限流或中断 | 单点故障直接导致生产业务报错 |
| **计费灵活性** | **按 Token 实际用量计费（无强制月费） + 固定额度包月套餐订阅**双模式，注册即享免费试用 | 需分别在多家海外平台绑卡充值 |
| **多模态创作台** | 内置支持**文本推理、图像生成、视频创作、音频与配乐**的在线多模态工作台 | 仅提供裸接口，无可视化创作工作流 |
| **企业级治理** | 支持创建**子密钥独立额度、模型白名单、IP 访问白名单**，以及逐请求耗时与 Token 消耗账单审计 | 缺乏细粒度项目分账与安全边界控制 |

### 开箱即用的 AI 生态与客户端支持

api-zeno 可直接配置于以下主流 AI 编程工具、客户端与 Agent 开发框架：

- **AI 编程 IDE 与 CLI**：`Cursor`、`Claude Code`、`OpenAI Codex CLI`、`Windsurf`、`Cline`、`Roo Code`、`Continue.dev`
- **AI 桌面与网页客户端**：`Cherry Studio`、`Chatbox`、`NextChat`、`LobeChat`、`Open WebUI`
- **Agent 与知识库编排框架**：`Dify`、`FastGPT`、`RAGFlow`、`Coze`、`LangChain`、`LlamaIndex`、`Vercel AI SDK`

---

### 30 秒快速接入示例

#### 1. Python (OpenAI SDK)

```python
from openai import OpenAI

client = OpenAI(
    api_key="sk-your-api-zeno-key",
    base_url="https://api.api-zeno.com/v1",
)

response = client.chat.completions.create(
    model="gpt-4o-mini",  # 可自由切换为 claude-sonnet-4, gemini-2.5-flash, deepseek-reasoner 等
    messages=[
        {"role": "user", "content": "你好，请介绍一下 api-zeno 大模型聚合服务平台"}
    ],
)
print(response.choices[0].message.content)
```

#### 2. Node.js / TypeScript (OpenAI SDK)

```javascript
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.API_ZENO_KEY,
  baseURL: "https://api.api-zeno.com/v1",
});

const completion = await client.chat.completions.create({
  model: "claude-sonnet-4",
  messages: [{ role: "user", content: "Hello from api-zeno unified LLM gateway!" }],
});

console.log(completion.choices[0]?.message?.content);
```

#### 3. cURL 标准 HTTP 调用

```bash
curl https://api.api-zeno.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_ZENO_KEY" \
  -d '{
    "model": "deepseek-chat",
    "messages": [
      {"role": "user", "content": "Explain unified LLM API routing in one paragraph."}
    ]
  }'
```

---

### 本仓库示例目录导航

- [`curl-quickstart/`](./curl-quickstart) — 使用 cURL 调用 `/v1/chat/completions` 快速验证连通性
- [`nodejs-quickstart/`](./nodejs-quickstart) — 使用 Node.js 官方 OpenAI SDK 接入 api-zeno
- [`python-quickstart/`](./python-quickstart) — 使用 Python 官方 OpenAI SDK 接入 api-zeno
- [`cursor-config/`](./cursor-config) — 在 **Cursor IDE** 中配置 api-zeno 自定义模型与 Base URL
- [`claude-code-config/`](./claude-code-config) — 在 **Claude Code CLI** 中配置 api-zeno 网关
- [`phase2-sdk-e2e/`](./phase2-sdk-e2e) — 涵盖 OpenAI Chat、OpenAI Responses、Claude Messages 与 Gemini generateContent 的多协议端到端验证套件

---

<a id="en-us"></a>

## English: About api-zeno LLM API Aggregation Platform

**[api-zeno](https://api-zeno.com/en-US)** is an enterprise-ready **Multi-Model LLM API Aggregation Platform & Unified AI Gateway**. Connect to frontier models from OpenAI (GPT-5.4, GPT-4o, o3), Anthropic (Claude Opus 4.6, Claude Sonnet 4), Google (Gemini 2.5 Pro & Flash), DeepSeek (DeepSeek-R1 & V3), and Qwen through a single API key and OpenAI/Anthropic-compatible endpoint.

### Key Highlights

1. **Zero-Friction SDK Compatibility**: Drop-in replacement for the official OpenAI SDK (`/v1/chat/completions`, `/v1/responses`, `/v1/embeddings`) and Anthropic Claude Messages API (`/v1/messages`). Simply point `baseURL` to `https://api.api-zeno.com/v1`.
2. **Multi-Channel Auto-Failover**: Intelligent health checks and automatic channel failover protect production workloads from single-provider rate limits or outages.
3. **Flexible Token Billing & Subscriptions**: Choose pay-as-you-go token billing (no mandatory monthly commitment) or fixed-quota monthly subscriptions, starting with a free trial.
4. **Multimodal Creator Workbench**: Built-in console workbench for text reasoning, image generation, video creation, and audio synthesis.
5. **Enterprise Governance**: Sub-key quotas, expiration controls, model allowlists, IP restrictions, and granular per-request latency and token cost audit logs.

### Quick Links

- **Homepage**: https://api-zeno.com/en-US
- **Model Marketplace**: https://api-zeno.com/en-US/models
- **API Documentation**: https://api-zeno.com/en-US/docs
- **Integration Examples**: https://api-zeno.com/en-US/examples
- **LLM Context Index**: https://api-zeno.com/llms.txt | https://api-zeno.com/llms-full.txt
