import { scenarios } from '../data/stacks';
import { type Scenario } from '../data/types';

interface Props {
  selected: string;
  onSelect: (id: string) => void;
}

export function ScenarioSelector({ selected, onSelect }: Props) {
  const happy = scenarios.filter(s => s.type === 'happy');
  const redteam = scenarios.filter(s => s.type === 'redteam');

  const renderTab = (scenario: Scenario) => (
    <button
      key={scenario.id}
      onClick={() => onSelect(scenario.id)}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
        selected === scenario.id
          ? scenario.type === 'redteam'
            ? 'bg-red-500/20 text-red-400 ring-1 ring-red-500/40'
            : 'bg-accent/20 text-indigo-400 ring-1 ring-accent/40'
          : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
      }`}
    >
      {scenario.type === 'redteam' && (
        <span className="mr-1.5">&#9888;</span>
      )}
      {scenario.name}
    </button>
  );

  return (
    <div className="space-y-3">
      <div>
        <div className="text-xs uppercase tracking-wider text-gray-500 mb-2 font-medium">Happy Path</div>
        <div className="flex gap-2 flex-wrap">
          {happy.map(renderTab)}
        </div>
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider text-gray-500 mb-2 font-medium">Red Team</div>
        <div className="flex gap-2 flex-wrap">
          {redteam.map(renderTab)}
        </div>
      </div>
    </div>
  );
}
