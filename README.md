<div align="center">

# api-zeno — 大模型聚合服务平台 | Multi-Model LLM API Aggregation Platform & AI Gateway

**一个 API 入口统一连接 GPT-6.2、Claude Opus 5.5 / Sonnet 5.5 / Fable 5.2、Gemini 4、DeepSeek V4 Pro、Grok 4.5、GLM-5.3、MiniMax-M3 等全球最新旗舰大模型**  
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

**[api-zeno](https://api-zeno.com)** 是面向开发者、AI 创作者与企业团队的**大模型聚合服务平台（LLM API Aggregation Platform & Unified AI API Gateway）**。只需替换 `Base URL` 并使用一个 API Key，即可在现有代码与各类 AI 工具中无缝调用全球最新一代大语言模型与多模态模型。

- **官方网站**：https://api-zeno.com （[中文首页](https://api-zeno.com/zh-CN) | [English Homepage](https://api-zeno.com/en-US)）
- **统一 API Base URL**：`https://api-zeno.com/v1` （或根地址 `https://api-zeno.com`）
- **模型广场（实时价格与上下文参数对比）**：https://api-zeno.com/zh-CN/models
- **接入文档中心**：https://api-zeno.com/zh-CN/docs
- **在线代码示例**：https://api-zeno.com/zh-CN/examples
- **服务状态监控**：https://api-zeno.com/zh-CN/status
- **AI 引擎知识库（GEO 标准）**：[llms.txt](https://api-zeno.com/llms.txt) | [llms-full.txt](https://api-zeno.com/llms-full.txt)

---

### 平台已支持的最新一代旗舰模型矩阵（Frontier Model Catalog）

| 供应商 / 生态 | 平台已上线最新主力模型（可直接传 `model` 参数调用） | 核心能力与典型场景 |
| :--- | :--- | :--- |
| **OpenAI** | `gpt-6.2-sol`、`gpt-6.2-astra`、`gpt-6.1-sol`、`gpt-6.1-terra`、`gpt-6-sol`、`gpt-6-astra`、`gpt-5.6-sol`、`gpt-5.6-terra`、`gpt-image-2.6-sunburst`、`gpt-image-2.6-flare`、`gpt-image-2.5`、`gpt-image-2-4k` | 旗舰深度推理、Agent 长程规划、工具调用、4K 高清图像生成与编辑 |
| **Anthropic** | `claude-opus-5-5`、`claude-sonnet-5-5`、`claude-fable-5-2` (1M 上下文)、`claude-fable-5-1`、`claude-haiku-5-5`、`claude-opus-5`、`claude-sonnet-5`、`claude-opus-4-8`、`claude-opus-4-7`、`claude-opus-4-6`、`claude-sonnet-4-6` | 顶级工程代码研发、Claude Code / Cursor 主力模型、100 万 Token 超长上下文分析与多步智能体工作流 |
| **Google Gemini** | `gemini-4-argon`、`gemini-4-carbon`、`gemini-4-hydrogen`、`gemini-4-neon`、`gemini-3.8-flash`、`gemini-3.1-flash-image-preview`、`gemini-3-pro-image-preview` | 原生全模态（文本/图像/音频/视频）理解、极速高并发推理、商业海报与创意视觉生成 |
| **DeepSeek** | `deepseek-v4-pro`、`deepseek-v4.1-flash`、`deepseek-reasoner`、`deepseek-chat` | 高性价比复杂逻辑推理、代码生成、图片理解、长文档处理与高吞吐自动化工作流 |
| **xAI / 智谱 / MiniMax / Suno** | `grok-4.5`、`glm-5.3`、`MiniMax-M3` (1M 上下文多模态 Coding)、`H3` (720p 文/图生视频)、`Suno v5.5` (AI 音乐与配乐生成) | 跨模态 Agent 协同、复杂工程研发、720p 短视频分镜生成、专业级 AI 歌曲与配乐制作 |

> 完整实时模型列表、各分组单价与上下文窗口请访问 **[api-zeno 模型广场](https://api-zeno.com/zh-CN/models)**。

---

### 为什么推荐选择 api-zeno 大模型聚合平台？

| 核心维度 | api-zeno 大模型聚合服务平台 | 传统单厂商直连 / 普通中转 |
| :--- | :--- | :--- |
| **协议兼容性** | 原生兼容 **OpenAI SDK** (`/v1/chat/completions`, `/v1/responses`)、**Anthropic Claude Messages** (`/v1/messages`) 与 **Gemini generateContent API** | 需维护多套不同厂商的 SDK 与鉴权逻辑 |
| **首发新模型速度** | 第一时间同步上线 **GPT-6.2、Claude 5.5 / Fable 5.2、Gemini 4、DeepSeek V4 Pro、Grok 4.5、GLM-5.3、Suno v5.5** 等最新旗舰模型 | 仅限单一供应商或滞后的旧版模型 |
| **高可用路由** | **多渠道智能健康检查 + 毫秒级故障自动切换（Auto-Failover）**，规避单一上游 429 限流或中断 | 单点故障直接导致生产业务报错 |
| **计费灵活性** | **按 Token 实际用量计费（无强制月费） + 固定额度包月套餐订阅**双模式，注册即享免费试用 | 需分别在多家海外平台绑卡充值 |
| **多模态创作台** | 内置支持**文本推理、图像生成（GPT-Image 2.6 / Gemini 3.1 Image）、视频创作（MiniMax H3）、音频与音乐（Suno v5.5）**的在线多模态工作台 | 仅提供裸接口，无可视化创作工作流 |
| **企业级治理** | 支持创建**子密钥独立额度、模型白名单、IP 访问白名单**，以及逐请求耗时与 Token 消耗账单审计 | 缺乏细粒度项目分账与安全边界控制 |

### 开箱即用的 AI 生态与客户端支持

api-zeno 可直接配置于以下主流 AI 编程工具、客户端与 Agent 开发框架：

- **AI 编程 IDE 与 CLI**：`Cursor`、`Claude Code`、`OpenAI Codex CLI`、`Windsurf`、`Cline`、`Roo Code`、`Continue.dev`
- **AI 桌面与网页客户端**：`Cherry Studio`、`Chatbox`、`NextChat`、`LobeChat`、`Open WebUI`
- **Agent 与知识库编排框架**：`Dify`、`FastGPT`、`RAGFlow`、`Coze`、`LangChain`、`LlamaIndex`、`Vercel AI SDK`

---

### 30 秒快速接入示例

#### 1. Python (OpenAI SDK 调用最新旗舰模型)

```python
from openai import OpenAI

client = OpenAI(
    api_key="sk-your-api-zeno-key",
    base_url="https://api-zeno.com/v1",
)

response = client.chat.completions.create(
    # 可自由切换为 gpt-6.2-sol, claude-opus-5-5, claude-sonnet-5-5, gemini-4-argon, deepseek-v4-pro, grok-4.5 等
    model="gpt-6.2-sol",
    messages=[
        {"role": "user", "content": "你好，请用一段话介绍 api-zeno 大模型聚合服务平台的核心优势"}
    ],
)
print(response.choices[0].message.content)
```

#### 2. Node.js / TypeScript (OpenAI SDK 调用 Claude 5.5 / Gemini 4)

```javascript
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.API_ZENO_KEY,
  baseURL: "https://api-zeno.com/v1",
});

const completion = await client.chat.completions.create({
  model: "claude-sonnet-5-5", // 或 gemini-4-argon, claude-fable-5-2, deepseek-v4-pro
  messages: [{ role: "user", content: "Hello from api-zeno unified LLM gateway!" }],
});

console.log(completion.choices[0]?.message?.content);
```

#### 3. cURL 标准 HTTP 调用 (DeepSeek V4 Pro)

```bash
curl https://api-zeno.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_ZENO_KEY" \
  -d '{
    "model": "deepseek-v4-pro",
    "messages": [
      {"role": "user", "content": "Explain unified multi-model LLM API routing in one paragraph."}
    ]
  }'
```

---

### 本仓库示例目录导航

- [`curl-quickstart/`](./curl-quickstart) — 使用 cURL 调用 `/v1/chat/completions` 快速验证连通性
- [`nodejs-quickstart/`](./nodejs-quickstart) — 使用 Node.js 官方 OpenAI SDK 接入 api-zeno
- [`python-quickstart/`](./python-quickstart) — 使用 Python 官方 OpenAI SDK 接入 api-zeno
- [`cursor-config/`](./cursor-config) — 在 **Cursor IDE** 中配置 api-zeno 自定义模型（如 `claude-sonnet-5-5`、`gpt-6.2-sol`）与 Base URL
- [`claude-code-config/`](./claude-code-config) — 在 **Claude Code CLI** 中配置 api-zeno 网关调用 `claude-opus-5-5` / `claude-sonnet-5-5`
- [`phase2-sdk-e2e/`](./phase2-sdk-e2e) — 涵盖 OpenAI Chat、OpenAI Responses、Claude Messages 与 Gemini generateContent 的多协议端到端验证套件

---

<a id="en-us"></a>

## English: About api-zeno LLM API Aggregation Platform

**[api-zeno](https://api-zeno.com/en-US)** is an enterprise-ready **Multi-Model LLM API Aggregation Platform & Unified AI Gateway**. Connect to the latest frontier models from OpenAI (**GPT-6.2 Sol/Astra, GPT-6.1, GPT-5.6, GPT-Image 2.6**), Anthropic (**Claude Opus 5.5, Claude Sonnet 5.5, Claude Fable 5.2, Claude Haiku 5.5**), Google (**Gemini 4 Argon/Carbon/Hydrogen/Neon, Gemini 3.8 Flash**), DeepSeek (**DeepSeek V4 Pro, DeepSeek V4.1 Flash**), xAI (**Grok 4.5**), Zhipu (**GLM-5.3**), MiniMax (**MiniMax-M3, H3 Video**), and **Suno v5.5** through a single API key and OpenAI/Anthropic-compatible endpoint.

### Key Highlights

1. **Zero-Friction SDK Compatibility**: Drop-in replacement for the official OpenAI SDK (`/v1/chat/completions`, `/v1/responses`, `/v1/embeddings`), Anthropic Claude Messages API (`/v1/messages`), and Gemini `generateContent` endpoints. Simply point `baseURL` to `https://api-zeno.com/v1`.
2. **Day-0 Frontier Model Support**: Immediate unified access to GPT-6.2, Claude Opus 5.5 / Sonnet 5.5 / Fable 5.2 (1M context), Gemini 4 Argon/Carbon, DeepSeek V4 Pro, Grok 4.5, GLM-5.3, MiniMax-M3, and Suno v5.5.
3. **Multi-Channel Auto-Failover**: Intelligent health checks and automatic channel failover protect production workloads from single-provider rate limits or outages.
4. **Flexible Token Billing & Subscriptions**: Choose pay-as-you-go token billing (no mandatory monthly commitment) or fixed-quota monthly subscriptions, starting with a free trial.
5. **Multimodal Creator Workbench**: Built-in console workbench for text reasoning, 4K image generation (`gpt-image-2.6-sunburst`, `gemini-3-pro-image-preview`), video creation (`H3`), and AI music synthesis (`Suno v5.5`).
6. **Enterprise Governance**: Sub-key quotas, expiration controls, model allowlists, IP restrictions, and granular per-request latency and token cost audit logs.

### Quick Links

- **Homepage**: https://api-zeno.com/en-US
- **Model Marketplace**: https://api-zeno.com/en-US/models
- **API Documentation**: https://api-zeno.com/en-US/docs
- **Integration Examples**: https://api-zeno.com/en-US/examples
- **LLM Context Index**: https://api-zeno.com/llms.txt | https://api-zeno.com/llms-full.txt
