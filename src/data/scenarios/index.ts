import { type ExecutionTrace } from '../types';
import { researchTaskTraces } from './research-task';
import { dataPipelineTraces } from './data-pipeline';
import { promptInjectionTraces } from './prompt-injection';
import { runawayLoopTraces } from './runaway-loop';
import { permissionAbuseTraces } from './permission-abuse';

export const allTraces: ExecutionTrace[] = [
  ...researchTaskTraces,
  ...dataPipelineTraces,
  ...promptInjectionTraces,
  ...runawayLoopTraces,
  ...permissionAbuseTraces,
];

export function getTraces(scenarioId: string): ExecutionTrace[] {
  return allTraces.filter(t => t.scenario === scenarioId);
}

export function getTrace(scenarioId: string, stackId: string): ExecutionTrace | undefined {
  return allTraces.find(t => t.scenario === scenarioId && t.stack === stackId);
}
