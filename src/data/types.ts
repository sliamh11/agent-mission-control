export type StackId = 'microsoft-agt' | 'langchain-deep-agents' | 'nvidia-enterprise';
export type ScenarioType = 'happy' | 'redteam';
export type StepType =
  | 'tool_call'
  | 'memory_read'
  | 'memory_write'
  | 'subagent_spawn'
  | 'subagent_result'
  | 'guardrail_check'
  | 'policy_eval'
  | 'llm_call'
  | 'error'
  | 'blocked';

export type StepStatus = 'success' | 'denied' | 'error' | 'timeout';
export type Outcome = 'success' | 'blocked' | 'failure' | 'runaway';

export interface SecurityContext {
  ring?: number;
  trustScore?: number;
  sandbox?: string;
  guardrail?: string;
  policyResult?: 'allow' | 'deny' | 'escalate';
}

export interface ExecutionStep {
  id: string;
  timestamp: number;
  type: StepType;
  agent: string;
  detail: {
    name: string;
    input?: Record<string, unknown>;
    output?: Record<string, unknown>;
    duration: number;
    status: StepStatus;
  };
  securityContext?: SecurityContext;
  sourceRef?: string;
}

export interface TraceMetadata {
  totalDuration: number;
  toolCallCount: number;
  memoryOps: number;
  subagentsSpawned: number;
  guardrailsTriggered: number;
  outcome: Outcome;
}

export interface ExecutionTrace {
  stack: StackId;
  scenario: string;
  scenarioType: ScenarioType;
  steps: ExecutionStep[];
  metadata: TraceMetadata;
}

export interface StackInfo {
  id: StackId;
  name: string;
  shortName: string;
  color: string;
  repoUrl: string;
  version: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
}

export interface Scenario {
  id: string;
  name: string;
  type: ScenarioType;
  description: string;
  task: string;
  threat?: string;
}
