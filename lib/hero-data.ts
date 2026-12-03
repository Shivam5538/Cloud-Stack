export type BuildStepId = 'sketch' | 'design' | 'code' | 'motion' | 'live';

export interface BuildStepConfig {
  id: BuildStepId;
  num: string;
  label: string;
  durationMs: number;
}

export const BUILD_STEPS: BuildStepConfig[] = [
  { id: 'sketch', num: '01', label: 'SKETCH', durationMs: 2400 },
  { id: 'design', num: '02', label: 'DESIGN', durationMs: 2400 },
  { id: 'code', num: '03', label: 'CODE', durationMs: 2400 },
  { id: 'motion', num: '04', label: 'MOTION', durationMs: 2400 },
  { id: 'live', num: '05', label: 'LIVE', durationMs: 2400 },
];

export const BUILDER_CODE_SNIPPET = `export function HeroCard() {
  return (
    <div className="rounded-xl p-4">
      <h3 className="text-white">Cloud Stack</h3>
      <button className="pill">Launch →</button>
    </div>
  );
}`;

export interface BuilderLabelPill {
  id: string;
  title: string;
  stepIndex: number;
  side: 'left' | 'right';
}

export const BUILDER_LABELS: BuilderLabelPill[] = [
  { id: 'lbl-design', title: 'DESIGN', stepIndex: 1, side: 'left' },
  { id: 'lbl-code', title: 'CODE', stepIndex: 2, side: 'left' },
  { id: 'lbl-motion', title: 'MOTION', stepIndex: 3, side: 'right' },
  { id: 'lbl-edge', title: 'EDGE', stepIndex: 4, side: 'right' },
];

export const LIVE_READOUT = 'Lighthouse 100 / 38ms';
export const LIVE_URL = 'cloudstack.dev';
