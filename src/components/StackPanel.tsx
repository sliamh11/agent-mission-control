import { type ExecutionTrace } from '../data/types';
import { stacks } from '../data/stacks';
import { usePlayback } from '../hooks/usePlayback';
import { ExecutionTimeline } from './ExecutionTimeline';
import { StepDetail } from './StepDetail';
import { PlaybackControls } from './PlaybackControls';

interface Props {
  trace: ExecutionTrace;
}

export function StackPanel({ trace }: Props) {
  const stack = stacks.find(s => s.id === trace.stack)!;
  const playback = usePlayback(trace.steps);

  return (
    <div className="flex flex-col h-full bg-surface/50 rounded-2xl border border-white/5 overflow-hidden">
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-3 h-3 rounded-full shrink-0"
            style={{ backgroundColor: stack.color }}
          />
          <h2 className="text-base font-semibold text-gray-100">{stack.shortName}</h2>
          <span className="text-xs text-gray-600 font-mono">{stack.version}</span>
        </div>

        <PlaybackControls
          isPlaying={playback.isPlaying}
          isAtEnd={playback.isAtEnd}
          currentIndex={playback.currentIndex}
          totalSteps={playback.totalSteps}
          speed={playback.speed}
          progress={playback.progress}
          onPlay={playback.play}
          onPause={playback.pause}
          onStepForward={playback.stepForward}
          onStepBack={playback.stepBack}
          onReset={playback.reset}
          onSkipToEnd={playback.skipToEnd}
          onSpeedChange={playback.setSpeed}
        />
      </div>

      <div className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-3">
          <ExecutionTimeline
            steps={trace.steps}
            currentIndex={playback.currentIndex}
            onStepClick={playback.jumpTo}
            accentColor={stack.color}
          />
        </div>

        <div className="p-3 border-t border-white/5">
          <StepDetail step={playback.currentStep} />
        </div>
      </div>
    </div>
  );
}
