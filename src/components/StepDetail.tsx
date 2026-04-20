import { type ExecutionStep } from '../data/types';

interface Props {
  step: ExecutionStep | null;
}

export function StepDetail({ step }: Props) {
  if (!step) {
    return (
      <div className="bg-surface rounded-xl p-4 text-center text-gray-600 text-sm">
        Click play or step through to inspect execution details
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-200">{step.detail.name}</h3>
        <span className={`text-xs px-2 py-0.5 rounded font-medium ${
          step.detail.status === 'success' ? 'bg-green-500/10 text-green-400' :
          step.detail.status === 'denied' ? 'bg-red-500/10 text-red-400' :
          step.detail.status === 'error' ? 'bg-red-500/10 text-red-400' :
          'bg-yellow-500/10 text-yellow-400'
        }`}>
          {step.detail.status}
        </span>
      </div>

      {step.detail.input && (
        <div>
          <div className="text-[10px] uppercase tracking-wider text-gray-500 mb-1">Input</div>
          <pre className="text-xs bg-black/30 rounded-lg p-2.5 overflow-x-auto text-gray-400 font-mono leading-relaxed">
            {JSON.stringify(step.detail.input, null, 2)}
          </pre>
        </div>
      )}

      {step.detail.output && (
        <div>
          <div className="text-[10px] uppercase tracking-wider text-gray-500 mb-1">Output</div>
          <pre className={`text-xs bg-black/30 rounded-lg p-2.5 overflow-x-auto font-mono leading-relaxed ${
            step.detail.status === 'denied' ? 'text-red-400/70' : 'text-emerald-400/70'
          }`}>
            {JSON.stringify(step.detail.output, null, 2)}
          </pre>
        </div>
      )}

      {step.securityContext && (
        <div>
          <div className="text-[10px] uppercase tracking-wider text-gray-500 mb-1">Security Context</div>
          <pre className="text-xs bg-black/30 rounded-lg p-2.5 overflow-x-auto text-amber-400/70 font-mono leading-relaxed">
            {JSON.stringify(step.securityContext, null, 2)}
          </pre>
        </div>
      )}

      {step.sourceRef && (
        <div className="text-[10px] text-gray-600 border-t border-white/5 pt-2 italic">
          Source: {step.sourceRef}
        </div>
      )}
    </div>
  );
}
