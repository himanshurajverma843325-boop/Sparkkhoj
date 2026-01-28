export type Sport = 'sprint' | 'long-jump' | 'high-jump' | 'cricket';

export interface Athlete {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  location: {
    village?: string;
    district: string;
    state: string;
  };
  sports: Sport[];
  profileImage?: string;
  createdAt: Date;
}

export interface PerformanceMetrics {
  sprint?: {
    time: number; // seconds
    speed: number; // m/s
    strideFrequency: number;
    acceleration: number;
  };
  longJump?: {
    distance: number; // meters
    approachSpeed: number;
    takeoffAngle: number;
    landingPosture: 'excellent' | 'good' | 'fair' | 'poor';
  };
  highJump?: {
    height: number; // meters
    clearancePosture: 'excellent' | 'good' | 'fair' | 'poor';
    bodyAngle: number;
    cleared: boolean;
  };
}

export interface PerformanceResult {
  id: string;
  athleteId: string;
  sport: Sport;
  videoUrl?: string;
  metrics: PerformanceMetrics;
  score: number;
  feedback: {
    strengths: string[];
    improvements: string[];
    tips: string[];
  };
  timestamp: Date;
  trialNumber: number;
  isValid: boolean;
  validationIssues?: string[];
}

export interface LeaderboardEntry {
  rank: number;
  athlete: Athlete;
  score: number;
  sport: Sport;
  level: 'district' | 'state' | 'national';
  trend?: 'up' | 'down' | 'stable';
  previousRank?: number;
}

export interface AnalysisProgress {
  stage: 'uploading' | 'detecting' | 'analyzing' | 'scoring' | 'complete';
  progress: number;
  message: string;
}
