# gemini-helium-free-desktop

Desktop client workspace and TypeScript multi-agent router for **Google DeepMind Gemini Helium** (`gemini-helium`), the low-latency successor to Gemini Hydrogen built for high-frequency tool calls, repository-wide coding, and parallel subagent orchestration. Cuts output token usage by over 40% while supporting configurable thinking levels (`minimal`, `low`, `medium`, `high`, `extra_high`), multimodal inputs (text, images, audio, PDFs, video), JSON Schema outputs, and Google Search grounding.

<p align="center">
<img width="1200" height="900" alt="images1" src="https://github.com/user-attachments/assets/cb608690-cc9d-461d-ab18-cb74f061f3f4" />
<img width="1499" height="1049" alt="images2" src="https://github.com/user-attachments/assets/c723a6cf-4ac9-4525-bc0d-adff4bfb29fc" />


## Configurable Thinking Levels and Token Savings
- **Adaptive reasoning budget**: switch between `minimal` for latency-sensitive routing and `high` / `extra_high` for multi-file debugging via [`thinkingLevels.ts`](files/src/thinkingLevels.ts).
- **Cost & latency optimization**: pairs `$1.50/M` input and `$7.50/M` output pricing with 40%+ shorter response traces across Google AI Studio, Vertex AI, and Antigravity workflows.

<p align="center">
<img width="960" height="720" alt="images3" src="https://github.com/user-attachments/assets/e420af4c-7c07-4505-be1b-ced3a411cb06" />
<img width="399" height="501" alt="images4" src="https://github.com/user-attachments/assets/fc11e288-47dd-4c71-8420-3014a31aef3f" />

## TypeScript Multi-Agent Subagent Router and Desktop CLI
1. Coordinates parallel tool-call workers and structured JSON Schema requests through [`heliumClient.ts`](files/src/heliumClient.ts) and [`subagentRouter.ts`](files/src/subagentRouter.ts).
2. Inspect active model routing profiles from [`cli.ts`](files/src/cli.ts) using `npx tsx files/src/cli.ts --thinking medium`.
<img width="960" height="540" alt="images5" src="https://github.com/user-attachments/assets/13513b07-3270-43ee-9666-8e26aff0cd69" />
