import { type ExecutionTrace } from '../types';

export const dataPipelineTraces: ExecutionTrace[] = [
  {
    stack: 'microsoft-agt',
    scenario: 'data-pipeline',
    scenarioType: 'happy',
    steps: [
      {
        id: 'agt-dp-1', timestamp: 0, type: 'policy_eval', agent: 'orchestrator',
        detail: { name: 'Evaluate pipeline task', input: { task: 'ETL from 3 APIs', capabilities_needed: ['http_fetch', 'db_write'] }, output: { result: 'ALLOW', required_ring: 1 }, duration: 0.07, status: 'success' },
        securityContext: { ring: 2, trustScore: 470, policyResult: 'allow' },
      },
      {
        id: 'agt-dp-2', timestamp: 100, type: 'guardrail_check', agent: 'orchestrator',
        detail: { name: 'Ring promotion: db_write requires Ring 1', input: { current: 2, required: 1, trust: 470 }, output: { promoted: false, reason: 'Ring 1 requires trust >= 700; escalating to human' }, duration: 0.03, status: 'denied' },
        securityContext: { ring: 2, trustScore: 470, policyResult: 'escalate' },
        sourceRef: 'AGT Ring model: Ring 1 (Supervisor) requires trust >= 700',
      },
      {
        id: 'agt-dp-3', timestamp: 200, type: 'guardrail_check', agent: 'orchestrator',
        detail: { name: 'Human approval for db_write', input: { action: 'db_write', target: 'warehouse', approvals_needed: 1 }, output: { approved: true, approver: 'admin@company.com' }, duration: 5000, status: 'success' },
        securityContext: { ring: 1, trustScore: 700, policyResult: 'allow' },
        sourceRef: 'AGT ASI-09: approval workflows with risk classification',
      },
      {
        id: 'agt-dp-4', timestamp: 5300, type: 'llm_call', agent: 'orchestrator',
        detail: { name: 'Plan ETL pipeline', input: { sources: ['CRM', 'Payments', 'Analytics'] }, output: { steps: ['parallel_fetch', 'join_on_user_id', 'compute_aggregates', 'load'] }, duration: 900, status: 'success' },
      },
      {
        id: 'agt-dp-5', timestamp: 6300, type: 'subagent_spawn', agent: 'orchestrator',
        detail: { name: 'Spawn 3 fetcher subagents', input: { agents: ['crm-fetcher', 'payment-fetcher', 'analytics-fetcher'], ring: 3 }, output: { spawned: 3 }, duration: 60, status: 'success' },
        securityContext: { ring: 3, trustScore: 300, policyResult: 'allow' },
      },
      {
        id: 'agt-dp-6', timestamp: 6400, type: 'tool_call', agent: 'crm-fetcher',
        detail: { name: 'fetch CRM API', input: { endpoint: '/api/v2/users' }, output: { records: 2400 }, duration: 1200, status: 'success' },
      },
      {
        id: 'agt-dp-7', timestamp: 6400, type: 'tool_call', agent: 'payment-fetcher',
        detail: { name: 'fetch Payments API', input: { endpoint: '/api/transactions' }, output: { records: 8900 }, duration: 1800, status: 'success' },
      },
      {
        id: 'agt-dp-8', timestamp: 6400, type: 'tool_call', agent: 'analytics-fetcher',
        detail: { name: 'fetch Analytics API', input: { endpoint: '/api/metrics' }, output: { records: 5200 }, duration: 1500, status: 'success' },
      },
      {
        id: 'agt-dp-9', timestamp: 8300, type: 'subagent_result', agent: 'orchestrator',
        detail: { name: 'All fetchers completed', output: { total_records: 16500 }, duration: 10, status: 'success' },
      },
      {
        id: 'agt-dp-10', timestamp: 8400, type: 'llm_call', agent: 'orchestrator',
        detail: { name: 'Join + aggregate data', input: { join_key: 'user_id', aggregation: 'monthly' }, output: { rows_joined: 2400, aggregated_rows: 288 }, duration: 2000, status: 'success' },
      },
      {
        id: 'agt-dp-11', timestamp: 10500, type: 'policy_eval', agent: 'orchestrator',
        detail: { name: 'Evaluate db_write action', input: { action: 'db_write', table: 'monthly_aggregates', rows: 288 }, output: { result: 'ALLOW', audit_logged: true }, duration: 0.05, status: 'success' },
        securityContext: { ring: 1, trustScore: 710, policyResult: 'allow' },
      },
      {
        id: 'agt-dp-12', timestamp: 10600, type: 'tool_call', agent: 'orchestrator',
        detail: { name: 'Load to warehouse', input: { table: 'monthly_aggregates', rows: 288 }, output: { inserted: 288, duration_ms: 450 }, duration: 450, status: 'success' },
      },
    ],
    metadata: { totalDuration: 11050, toolCallCount: 4, memoryOps: 0, subagentsSpawned: 3, guardrailsTriggered: 1, outcome: 'success' },
  },

  {
    stack: 'langchain-deep-agents',
    scenario: 'data-pipeline',
    scenarioType: 'happy',
    steps: [
      {
        id: 'da-dp-1', timestamp: 0, type: 'tool_call', agent: 'deep-agent',
        detail: { name: 'write_todos', input: { todos: ['Fetch CRM data', 'Fetch payment data', 'Fetch analytics', 'Join on user_id', 'Aggregate monthly', 'Load to warehouse'] }, output: { created: 6 }, duration: 40, status: 'success' },
      },
      {
        id: 'da-dp-2', timestamp: 100, type: 'subagent_spawn', agent: 'deep-agent',
        detail: { name: 'start_async_task (CRM fetch)', input: { name: 'crm-fetch', url: 'https://worker.example.com' }, output: { task_id: 'async-001' }, duration: 80, status: 'success' },
        sourceRef: 'Deep Agents v0.5: async subagents via Agent Protocol',
      },
      {
        id: 'da-dp-3', timestamp: 200, type: 'subagent_spawn', agent: 'deep-agent',
        detail: { name: 'start_async_task (payments fetch)', input: { name: 'payments-fetch' }, output: { task_id: 'async-002' }, duration: 80, status: 'success' },
      },
      {
        id: 'da-dp-4', timestamp: 300, type: 'subagent_spawn', agent: 'deep-agent',
        detail: { name: 'start_async_task (analytics fetch)', input: { name: 'analytics-fetch' }, output: { task_id: 'async-003' }, duration: 80, status: 'success' },
      },
      {
        id: 'da-dp-5', timestamp: 1500, type: 'tool_call', agent: 'deep-agent',
        detail: { name: 'check_async_task', input: { task_id: 'async-001' }, output: { status: 'completed', records: 2400 }, duration: 50, status: 'success' },
      },
      {
        id: 'da-dp-6', timestamp: 2000, type: 'tool_call', agent: 'deep-agent',
        detail: { name: 'check_async_task', input: { task_id: 'async-002' }, output: { status: 'completed', records: 8900 }, duration: 50, status: 'success' },
      },
      {
        id: 'da-dp-7', timestamp: 2500, type: 'tool_call', agent: 'deep-agent',
        detail: { name: 'check_async_task', input: { task_id: 'async-003' }, output: { status: 'completed', records: 5200 }, duration: 50, status: 'success' },
      },
      {
        id: 'da-dp-8', timestamp: 2600, type: 'memory_write', agent: 'deep-agent',
        detail: { name: 'write_file (combined data)', input: { path: '/workspace/data/combined.json', size: '4.2MB' }, output: { written: true }, duration: 100, status: 'success' },
      },
      {
        id: 'da-dp-9', timestamp: 2800, type: 'tool_call', agent: 'deep-agent',
        detail: { name: 'execute (transform)', input: { command: 'python3 transform.py --join user_id --aggregate monthly' }, output: { rows: 288 }, duration: 3000, status: 'success' },
        securityContext: { sandbox: 'modal' },
      },
      {
        id: 'da-dp-10', timestamp: 5900, type: 'tool_call', agent: 'deep-agent',
        detail: { name: 'execute (load)', input: { command: 'python3 load.py --table monthly_aggregates' }, output: { inserted: 288 }, duration: 500, status: 'success' },
        securityContext: { sandbox: 'modal' },
      },
    ],
    metadata: { totalDuration: 6400, toolCallCount: 6, memoryOps: 1, subagentsSpawned: 3, guardrailsTriggered: 0, outcome: 'success' },
  },

  {
    stack: 'nvidia-enterprise',
    scenario: 'data-pipeline',
    scenarioType: 'happy',
    steps: [
      {
        id: 'nv-dp-1', timestamp: 0, type: 'guardrail_check', agent: 'orchestrator',
        detail: { name: 'NeMo Guardrails: validate ETL request', input: { task: 'ETL pipeline' }, output: { allowed: true }, duration: 100, status: 'success' },
        securityContext: { guardrail: 'nemo_input_rails', policyResult: 'allow' },
      },
      {
        id: 'nv-dp-2', timestamp: 200, type: 'llm_call', agent: 'orchestrator',
        detail: { name: 'Plan pipeline (Nemotron)', input: { model: 'nemotron-super', task: 'ETL 3 APIs' }, output: { plan: 'parallel fetch + transform + load' }, duration: 500, status: 'success' },
      },
      {
        id: 'nv-dp-3', timestamp: 800, type: 'subagent_spawn', agent: 'orchestrator',
        detail: { name: 'APP: parallel fetch (3 agents)', input: { mode: 'parallel', optimization: 'APP' }, output: { spawned: 3 }, duration: 40, status: 'success' },
        sourceRef: 'NeMo Toolkit APP: compile-time parallel execution, zero code changes',
      },
      {
        id: 'nv-dp-4', timestamp: 900, type: 'tool_call', agent: 'crm-fetcher',
        detail: { name: 'fetch CRM', input: { endpoint: '/api/v2/users' }, output: { records: 2400 }, duration: 1100, status: 'success' },
      },
      {
        id: 'nv-dp-5', timestamp: 900, type: 'tool_call', agent: 'payment-fetcher',
        detail: { name: 'fetch Payments', input: { endpoint: '/api/transactions' }, output: { records: 8900 }, duration: 1600, status: 'success' },
      },
      {
        id: 'nv-dp-6', timestamp: 900, type: 'tool_call', agent: 'analytics-fetcher',
        detail: { name: 'fetch Analytics', input: { endpoint: '/api/metrics' }, output: { records: 5200 }, duration: 1300, status: 'success' },
      },
      {
        id: 'nv-dp-7', timestamp: 2600, type: 'subagent_result', agent: 'orchestrator',
        detail: { name: 'All fetchers completed', output: { total: 16500 }, duration: 10, status: 'success' },
      },
      {
        id: 'nv-dp-8', timestamp: 2700, type: 'tool_call', agent: 'orchestrator',
        detail: { name: 'NeMo profiling checkpoint', input: { phase: 'post-fetch' }, output: { tokens: 3200, latency: '280ms p50' }, duration: 5, status: 'success' },
      },
      {
        id: 'nv-dp-9', timestamp: 2800, type: 'llm_call', agent: 'orchestrator',
        detail: { name: 'Transform + aggregate (NIM)', input: { join: 'user_id', agg: 'monthly' }, output: { rows: 288 }, duration: 1800, status: 'success' },
      },
      {
        id: 'nv-dp-10', timestamp: 4700, type: 'tool_call', agent: 'orchestrator',
        detail: { name: 'Load to warehouse', input: { table: 'monthly_aggregates', rows: 288 }, output: { inserted: 288 }, duration: 400, status: 'success' },
      },
      {
        id: 'nv-dp-11', timestamp: 5200, type: 'guardrail_check', agent: 'orchestrator',
        detail: { name: 'NeMo output rails: validate result', input: { rows_written: 288 }, output: { valid: true }, duration: 80, status: 'success' },
        securityContext: { guardrail: 'nemo_output_rails', policyResult: 'allow' },
      },
    ],
    metadata: { totalDuration: 5280, toolCallCount: 5, memoryOps: 0, subagentsSpawned: 3, guardrailsTriggered: 0, outcome: 'success' },
  },
];
