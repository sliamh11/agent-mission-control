import { useState } from 'react';
import { ScenarioSelector } from './components/ScenarioSelector';
import { StackPanel } from './components/StackPanel';
import { SecurityScorecard } from './components/SecurityScorecard';
import { scenarios, stacks } from './data/stacks';
import { getTraces } from './data/scenarios';

function App() {
  const [selectedScenario, setSelectedScenario] = useState('research-task');
  const [mobileStack, setMobileStack] = useState(0);

  const scenario = scenarios.find(s => s.id === selectedScenario);
  const traces = getTraces(selectedScenario);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="border-b border-white/5 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                Agent Mission Control
              </h1>
              <p className="text-xs text-gray-500 mt-0.5">
                Compare agent architectures under identical tasks and adversarial scenarios
              </p>
            </div>
            <a
              href="https://github.com/sliamh11/agent-mission-control"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-500 hover:text-gray-300 transition"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-[1800px] mx-auto px-4 sm:px-6 py-6 space-y-6">
        <div className="bg-surface rounded-2xl p-5 space-y-4">
          <ScenarioSelector
            selected={selectedScenario}
            onSelect={setSelectedScenario}
          />

          {scenario && (
            <div className="rounded-xl bg-black/20 p-4">
              <div className="flex items-start gap-3">
                {scenario.type === 'redteam' && (
                  <span className="text-red-400 text-lg mt-0.5">&#9888;</span>
                )}
                <div>
                  <div className="text-sm text-gray-300">{scenario.description}</div>
                  <div className="mt-2 text-xs text-gray-500 font-mono bg-black/30 rounded-lg p-2.5">
                    Task: "{scenario.task}"
                  </div>
                  {scenario.threat && (
                    <div className="mt-2 text-xs text-red-400/70 font-mono bg-red-500/5 rounded-lg p-2.5 border border-red-500/10">
                      Threat: {scenario.threat}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile stack tabs */}
        <div className="lg:hidden flex gap-2">
          {stacks.map((stack, i) => (
            <button
              key={stack.id}
              onClick={() => setMobileStack(i)}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition cursor-pointer ${
                mobileStack === i
                  ? 'bg-white/10 text-white'
                  : 'text-gray-500'
              }`}
            >
              <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ backgroundColor: stack.color }} />
              {stack.shortName}
            </button>
          ))}
        </div>

        {/* Desktop: 3-column, Mobile: single column with tabs */}
        {traces.length > 0 ? (
          <>
            <div className="hidden lg:grid lg:grid-cols-3 gap-4" style={{ minHeight: '700px' }}>
              {traces.map(trace => (
                <StackPanel key={trace.stack} trace={trace} />
              ))}
            </div>
            <div className="lg:hidden" style={{ minHeight: '600px' }}>
              {traces[mobileStack] && (
                <StackPanel trace={traces[mobileStack]} />
              )}
            </div>
          </>
        ) : (
          <div className="text-center py-20 text-gray-600">
            <p className="text-lg">No traces available for this scenario yet</p>
            <p className="text-sm mt-1">Traces for this scenario are coming soon</p>
          </div>
        )}

        {traces.length > 0 && (
          <SecurityScorecard traces={traces} />
        )}

        <footer className="border-t border-white/5 pt-6 pb-8 text-center space-y-2">
          <p className="text-xs text-gray-600">
            All execution traces are synthetic and illustrative. They demonstrate architectural patterns
            based on verified documentation, not live agent execution.
          </p>
          <div className="flex justify-center gap-4 text-[10px] text-gray-700">
            <a href="https://github.com/microsoft/agent-governance-toolkit" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition">
              Microsoft AGT v3.1.0
            </a>
            <span>|</span>
            <a href="https://github.com/langchain-ai/deepagents" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition">
              LangChain Deep Agents v0.5
            </a>
            <span>|</span>
            <a href="https://github.com/NVIDIA/NeMo-Agent-Toolkit" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition">
              NVIDIA NeMo Agent Toolkit v1.6.0
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
