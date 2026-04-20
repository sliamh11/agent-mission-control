interface Props {
  isPlaying: boolean;
  isAtEnd: boolean;
  currentIndex: number;
  totalSteps: number;
  speed: number;
  progress: number;
  onPlay: () => void;
  onPause: () => void;
  onStepForward: () => void;
  onStepBack: () => void;
  onReset: () => void;
  onSkipToEnd: () => void;
  onSpeedChange: (speed: number) => void;
}

export function PlaybackControls({
  isPlaying,
  isAtEnd,
  currentIndex,
  totalSteps,
  speed,
  progress,
  onPlay,
  onPause,
  onStepForward,
  onStepBack,
  onReset,
  onSkipToEnd,
  onSpeedChange,
}: Props) {
  return (
    <div className="flex items-center gap-3 bg-surface-2 rounded-xl px-4 py-2.5">
      <button
        onClick={onReset}
        className="p-1.5 text-gray-400 hover:text-white transition cursor-pointer"
        title="Reset"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={onStepBack}
        disabled={currentIndex < 0}
        className="p-1.5 text-gray-400 hover:text-white disabled:opacity-30 transition cursor-pointer disabled:cursor-default"
        title="Step back"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={isPlaying ? onPause : onPlay}
        disabled={isAtEnd}
        className="p-2 bg-accent rounded-lg text-white hover:bg-accent/80 disabled:opacity-30 transition cursor-pointer disabled:cursor-default"
        title={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>

      <button
        onClick={onStepForward}
        disabled={isAtEnd}
        className="p-1.5 text-gray-400 hover:text-white disabled:opacity-30 transition cursor-pointer disabled:cursor-default"
        title="Step forward"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <button
        onClick={onSkipToEnd}
        disabled={isAtEnd}
        className="p-1.5 text-gray-400 hover:text-white disabled:opacity-30 transition cursor-pointer disabled:cursor-default"
        title="Skip to end"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
        </svg>
      </button>

      <div className="mx-2 h-5 w-px bg-gray-700" />

      <div className="flex-1 bg-gray-800 rounded-full h-1.5 overflow-hidden">
        <div
          className="h-full bg-accent transition-all duration-200"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <span className="text-xs text-gray-500 font-mono min-w-[4rem] text-right">
        {currentIndex + 1}/{totalSteps}
      </span>

      <div className="mx-2 h-5 w-px bg-gray-700" />

      <div className="flex items-center gap-1.5">
        {[0.5, 1, 2, 4].map(s => (
          <button
            key={s}
            onClick={() => onSpeedChange(s)}
            className={`px-2 py-0.5 text-xs rounded font-mono transition cursor-pointer ${
              speed === s
                ? 'bg-accent/20 text-indigo-400'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {s}x
          </button>
        ))}
      </div>
    </div>
  );
}
