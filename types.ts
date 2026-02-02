
export interface DiagnosisResult {
  readinessScore: number;
  criticalGaps: string[];
  recommendedActions: string[];
  strategicVerdict: string;
}

export enum VentureStage {
  PRE_SEED = 'Pre-Seed / Idea',
  MVP = 'MVP Built',
  SCALING = 'Scaling'
}
