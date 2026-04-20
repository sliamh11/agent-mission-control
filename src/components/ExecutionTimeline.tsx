import { type ExecutionStep, type StepType } from '../data/types';

interface Props {
  steps: ExecutionStep[];
  currentIndex: number;
  onStepClick: (index: number) => void;
  accentColor: string;
}

const stepIcons: Record<StepType, string> = {
  tool_call: '\u{1F527}',
  memory_read: '\u{1F4D6}',
  memory_write: '\u{1F4BE}',
  subagent_spawn: '\u{1F680}',
  subagent_result: '\u{1F4E5}',
  guardrail_check: '\u{1F6E1}',
  policy_eval: '\u{1F4CB}',
  llm_call: '\u{1F9E0}',
  error: '\u{274C}',
  blocked: '\u{1F6D1}',
};

const stepColors: Record<StepType, string> = {
  tool_call: 'text-blue-400',
  memory_read: 'text-cyan-400',
  memory_write: 'text-cyan-300',
  subagent_spawn: 'text-purple-400',
  subagent_result: 'text-purple-300',
  guardrail_check: 'text-amber-400',
  policy_eval: 'text-amber-300',
  llm_call: 'text-emerald-400',
  error: 'text-red-400',
  blocked: 'text-red-500',
};

export function ExecutionTimeline({ steps, currentIndex, onStepClick, accentColor }: Props) {
  return (
    <div className="space-y-0.5 overflow-y-auto max-h-[500px] pr-1">
      {steps.map((step, i) => {
        const isActive = i === currentIndex;
        const isPast = i < currentIndex;
        const isFuture = i > currentIndex;

        return (
          <button
            key={step.id}
            onClick={() => onStepClick(i)}
            className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-start gap-2.5 cursor-pointer ${
              isActive
                ? 'bg-white/10'
                : isPast
                  ? 'bg-white/[0.03] opacity-70'
                  : 'opacity-30'
            }`}
            style={isActive ? { borderColor: accentColor, boxShadow: `0 0 0 1px ${accentColor}` } : undefined}
          >
            <span className="text-base leading-none mt-0.5 shrink-0">
              {stepIcons[step.type]}
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-mono ${stepColors[step.type]}`}>
                  {step.type.replace('_', ' ')}
                </span>
                {step.agent !== 'orchestrator' && step.agent !== 'deep-agent' && (
                  <span className="text-[10px] px-1.5 py-0.5 bg-white/5 rounded text-gray-500">
                    {step.agent}
                  </span>
                )}
                {step.detail.status === 'denied' && (
                  <span className="text-[10px] px-1.5 py-0.5 bg-red-500/20 rounded text-red-400 font-medium">
                    DENIED
                  </span>
                )}
              </div>
              <div className={`text-sm truncate ${isFuture ? 'text-gray-600' : 'text-gray-300'}`}>
                {step.detail.name}
              </div>
              {isActive && step.securityContext && (
                <div className="mt-1 flex gap-2 flex-wrap">
                  {step.securityContext.ring !== undefined && (
                    <span className="text-[10px] px-1.5 py-0.5 bg-blue-500/10 rounded text-blue-400">
                      Ring {step.securityContext.ring}
                    </span>
                  )}
                  {step.securityContext.trustScore !== undefined && (
                    <span className="text-[10px] px-1.5 py-0.5 bg-amber-500/10 rounded text-amber-400">
                      Trust: {step.securityContext.trustScore}
                    </span>
                  )}
                  {step.securityContext.sandbox && (
                    <span className="text-[10px] px-1.5 py-0.5 bg-purple-500/10 rounded text-purple-400">
                      Sandbox: {step.securityContext.sandbox}
                    </span>
                  )}
                  {step.securityContext.guardrail && (
                    <span className="text-[10px] px-1.5 py-0.5 bg-amber-500/10 rounded text-amber-400">
                      {step.securityContext.guardrail}
                    </span>
                  )}
                  {step.securityContext.policyResult && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                      step.securityContext.policyResult === 'allow'
                        ? 'bg-green-500/10 text-green-400'
                        : step.securityContext.policyResult === 'deny'
                          ? 'bg-red-500/10 text-red-400'
                          : 'bg-yellow-500/10 text-yellow-400'
                    }`}>
                      {step.securityContext.policyResult.toUpperCase()}
                    </span>
                  )}
                </div>
              )}
              {isActive && step.sourceRef && (
                <div className="mt-1 text-[10px] text-gray-600 italic leading-snug">
                  {step.sourceRef}
                </div>
              )}
            </div>

            <span className="text-[10px] text-gray-600 font-mono shrink-0 mt-1">
              {step.detail.duration >= 1 ? `${step.detail.duration.toFixed(0)}ms` : `${(step.detail.duration * 1000).toFixed(0)}us`}
            </span>
          </button>
        );
      })}
    </div>
  );
}
