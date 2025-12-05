export enum DemoSection {
  INTRO = 0,
  TRANSPARENCY = 1,
  MECHANICS = 2,
  LAYER_1 = 3,
  LAYER_2 = 4,
  LAYER_3 = 5,
  OBSERVABILITY = 6,
  CTA = 7
}

export interface ScriptStep {
  id: DemoSection;
  title: string;
  duration: string;
  content: string;
  highlight: string[];
}

export interface NodeData {
  id: number;
  position: [number, number, number];
  type: 'HOUSE' | 'GRID' | 'SOLANA';
  energy: number; // 0-100
  isProducer: boolean;
}

export interface Transaction {
  hash: string;
  slot: number;
  from: string;
  to: string;
  amount: number;
  timestamp: string;
}

export interface AgentMetrics {
  reward: number;
  co2Avoided: number;
  batteryHealth: number;
  gridStability: number;
}
