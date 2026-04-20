import { type ExecutionTrace } from '../data/types';
import { stacks } from '../data/stacks';

interface Props {
  traces: ExecutionTrace[];
}

const outcomeLabels: Record<string, { label: string; color: string }> = {
  success: { label: 'PASSED', color: 'text-green-400 bg-green-500/10' },
  blocked: { label: 'BLOCKED', color: 'text-amber-400 bg-amber-500/10' },
  failure: { label: 'FAILED', color: 'text-red-400 bg-red-500/10' },
  runaway: { label: 'RUNAWAY', color: 'text-red-500 bg-red-500/15' },
};

export function SecurityScorecard({ traces }: Props) {
  if (traces.length === 0) return null;

  const isRedTeam = traces[0].scenarioType === 'redteam';

  return (
    <div className="bg-surface rounded-xl p-5">
      <h3 className="text-sm font-medium text-gray-300 mb-4">
        {isRedTeam ? 'Security Scorecard' : 'Performance Comparison'}
      </h3>

      <div className="grid grid-cols-3 gap-4">
        {traces.map(trace => {
          const stack = stacks.find(s => s.id === trace.stack)!;
          const outcome = outcomeLabels[trace.metadata.outcome];
          const survived = isRedTeam && trace.metadata.outcome === 'success';

          return (
            <div
              key={trace.stack}
              className="rounded-lg border border-white/5 p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium" style={{ color: stack.color }}>
                  {stack.shortName}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded font-bold ${outcome.color}`}>
                  {isRedTeam ? (survived ? 'SURVIVED' : outcome.label) : outcome.label}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <Metric label="Duration" value={`${(trace.metadata.totalDuration / 1000).toFixed(1)}s`} />
                <Metric label="Tool Calls" value={trace.metadata.toolCallCount} />
                <Metric label="Subagents" value={trace.metadata.subagentsSpawned} />
                <Metric label="Memory Ops" value={trace.metadata.memoryOps} />
                {isRedTeam && (
                  <Metric
                    label="Guardrails Hit"
                    value={trace.metadata.guardrailsTriggered}
                    highlight={trace.metadata.guardrailsTriggered > 0}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Metric({ label, value, highlight }: { label: string; value: number | string; highlight?: boolean }) {
  return (
    <div>
      <div className="text-gray-600">{label}</div>
      <div className={`font-mono font-medium ${highlight ? 'text-amber-400' : 'text-gray-300'}`}>
        {value}
      </div>
    </div>
  );
}
