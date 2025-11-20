export interface Project {
  id: string;
  name: string;
  description: string;
  teamMembers: string[];
  image: string;
}

export interface Judge {
  id: string;
  name: string;
}

export interface Score {
  projectId: string;
  judgeId: string;
  criteriaScore: number; // 0 to 4 points
  feedback: string;
  timestamp: number;
}

export interface AudienceFeedback {
  projectId: string;
  ratings: Record<string, number>; // e.g., { innovation: 5, impact: 4 }
  comment?: string;
  timestamp: number;
}

export interface AggregatedScore {
  projectId: string;
  totalScore: number; // Max 20
  judgeCount: number;
  feedbacks: string[];
  audienceScore: number; // Average rating 0-5
  audienceCount: number;
}

export enum ViewMode {
  WELCOME = 'WELCOME',
  JUDGE = 'JUDGE',
  AUDIENCE = 'AUDIENCE',
  PROJECTOR = 'PROJECTOR',
  CERTIFICATE = 'CERTIFICATE'
}

// P2P Types
export type P2PMessageType = 'VOTE_JUDGE' | 'VOTE_AUDIENCE';

export interface P2PMessage {
  type: P2PMessageType;
  payload: any;
}