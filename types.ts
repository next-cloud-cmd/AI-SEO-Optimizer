
export type EntityType = 'website' | 'youtube' | 'instagram' | 'tiktok' | 'linkedin' | 'twitter' | 'facebook' | 'video_file' | 'video_seo' | 'other';

export interface AnalysisMetric {
  label: string;
  score: number;
  description: string;
}

export interface PacingMarker {
  segment: string;
  startTime: number; // in seconds
  endTime: number; // in seconds
  issue: string;
  fix: string;
  intensity: number; // 0-100, where lower means slower pacing
}

export interface EngagementPattern {
  pattern: string;
  explanation: string;
  advice: string;
}

export interface VideoAnalysisData {
  trendingAudioPotential: number;
  nicheIdentified: string;
  visualThemes: string[];
  trendingAudioSuggestions: string[];
  engagementPatterns: EngagementPattern[];
  pacingScore: number;
  hookStrength: number;
  hookBreakdown?: {
    visualHook: string;
    audioCues: string;
    pacingDynamics: string;
    hookType: string;
  };
  pacingBreakdown?: PacingMarker[];
}

export interface Recommendation {
  id: string;
  title: string;
  impact: 'High' | 'Medium' | 'Low';
  details: string;
  category: 'Content' | 'Technical' | 'AI-Readability' | 'UX' | 'SEO' | 'Engagement' | 'Visual' | 'Audio';
}

export interface AnalysisReport {
  url?: string;
  entityType: EntityType;
  timestamp: string;
  overallScore: number;
  metrics: AnalysisMetric[];
  recommendations: Recommendation[];
  contentIdeas?: string[];
  videoData?: VideoAnalysisData;
  aiSummary: string;
  strategy: 'A' | 'B';
}

export interface FeedbackData {
  reportId: string;
  rating: number;
  comment: string;
  useful: boolean;
}

export interface LearningData {
  successfulPatterns: string[];
  lastImprovement: string;
  strategyScores: {
    A: number;
    B: number;
  };
}
