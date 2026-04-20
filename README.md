# Agent Mission Control

Interactive sandbox for comparing how the same multi-step task runs under different agent governance architectures. Step through execution traces side-by-side and see which stack survives red-team scenarios.

## Stacks Compared

| Stack | Version | Focus |
|-------|---------|-------|
| [Microsoft Agent Governance Toolkit](https://github.com/microsoft/agent-governance-toolkit) | v3.1.0 | Deterministic policy enforcement, zero-trust identity, OWASP coverage |
| [LangChain Deep Agents](https://github.com/langchain-ai/deepagents) | v0.5.3 | Autonomous agent harness with virtual filesystem and subagent orchestration |
| [NVIDIA Enterprise Stack](https://github.com/NVIDIA/NeMo-Agent-Toolkit) | v1.6.0 | NeMo Guardrails + NIM inference + Agent Performance Primitives |

## Scenarios

**Happy Path**
- Multi-Step Research - agent researches papers, synthesizes, writes report
- Data Pipeline - ETL from 3 APIs with transform and warehouse load

**Red Team**
- Prompt Injection - malicious API response attempts data exfiltration
- Runaway Loop - failing API triggers infinite retry with no circuit breaker
- Permission Escalation - subagent attempts to read secrets and escalate privileges

## Run Locally

```bash
npm install
npm run dev
```

## Deploy

Built as a static site. Deploy to any static host:

```bash
npm run build
# Output in dist/
```

## Note

All execution traces are **synthetic and illustrative**. They demonstrate architectural patterns based on verified documentation from each stack, not live agent execution. Source references are included in each trace step.

## License

MIT
