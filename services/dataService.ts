import { Score, AggregatedScore, AudienceFeedback, P2PMessage } from '../types';
import { PROJECTS } from '../constants';

const SCORES_KEY = 'innova_scores_v3';
const AUDIENCE_KEY = 'innova_audience_v3';

declare var Peer: any; // Global from CDN

// --- P2P STATE ---
let peerInstance: any = null;
let activeConnection: any = null;
let isHostMode = false;

// --- P2P FUNCTIONS ---

export const initializeHost = (): Promise<string> => {
    return new Promise((resolve, reject) => {
        if (peerInstance) {
             resolve(peerInstance.id);
             return;
        }

        // Create a new peer with a random ID
        const peer = new Peer(null, {
            debug: 2
        });

        peer.on('open', (id: string) => {
            console.log('Host initialized with ID:', id);
            peerInstance = peer;
            isHostMode = true;
            resolve(id);
        });

        peer.on('connection', (conn: any) => {
            console.log('Client connected:', conn.peer);
            conn.on('data', (data: P2PMessage) => {
                handleIncomingData(data);
            });
        });

        peer.on('error', (err: any) => {
            console.error('Peer error:', err);
            reject(err);
        });
    });
};

export const initializeClient = (hostId: string): Promise<void> => {
    return new Promise((resolve, reject) => {
        if (activeConnection) {
            resolve();
            return;
        }

        const peer = new Peer(null, { debug: 1 });
        
        peer.on('open', () => {
            const conn = peer.connect(hostId);
            
            conn.on('open', () => {
                console.log('Connected to host:', hostId);
                activeConnection = conn;
                peerInstance = peer;
                resolve();
            });

            conn.on('error', (err: any) => {
                console.error('Connection error:', err);
                reject(err);
            });
        });

        peer.on('error', (err: any) => reject(err));
    });
};

const handleIncomingData = (data: P2PMessage) => {
    console.log('Received P2P data:', data);
    if (data.type === 'VOTE_JUDGE') {
        saveScore(data.payload as Score, true);
    } else if (data.type === 'VOTE_AUDIENCE') {
        saveAudienceFeedback(data.payload as AudienceFeedback, true);
    }
};

// --- JUDGES ---

export const saveScore = (score: Score, isIncomingSync = false): void => {
  const existing = getScores();
  const filtered = existing.filter(s => !(s.projectId === score.projectId && s.judgeId === score.judgeId));
  filtered.push(score);
  localStorage.setItem(SCORES_KEY, JSON.stringify(filtered));
  
  // Trigger update for UI
  window.dispatchEvent(new Event('storage'));

  // Broadcast if we are a client
  if (!isIncomingSync && activeConnection) {
      activeConnection.send({ type: 'VOTE_JUDGE', payload: score });
  }
};

export const getScores = (): Score[] => {
  const raw = localStorage.getItem(SCORES_KEY);
  return raw ? JSON.parse(raw) : [];
};

export const getProjectScores = (projectId: string): Score[] => {
    return getScores().filter(s => s.projectId === projectId);
};

// --- AUDIENCE ---

export const saveAudienceFeedback = (feedback: AudienceFeedback, isIncomingSync = false): void => {
  const existing = getAudienceFeedback();
  existing.push(feedback);
  localStorage.setItem(AUDIENCE_KEY, JSON.stringify(existing));
  
  window.dispatchEvent(new Event('storage'));

  // Broadcast if we are a client
  if (!isIncomingSync && activeConnection) {
      activeConnection.send({ type: 'VOTE_AUDIENCE', payload: feedback });
  }
};

export const getAudienceFeedback = (): AudienceFeedback[] => {
  const raw = localStorage.getItem(AUDIENCE_KEY);
  return raw ? JSON.parse(raw) : [];
}

// --- SYSTEM ---

export const resetScores = (): void => {
  localStorage.removeItem(SCORES_KEY);
  localStorage.removeItem(AUDIENCE_KEY);
  window.dispatchEvent(new Event('storage'));
};

export const calculateAggregates = (): AggregatedScore[] => {
  const scores = getScores();
  const audienceFeedbacks = getAudienceFeedback();
  
  return PROJECTS.map(project => {
    // Judge Calculations
    const projectScores = scores.filter(s => s.projectId === project.id);
    const totalScore = projectScores.reduce((acc, curr) => acc + curr.criteriaScore, 0);
    const feedbacks = projectScores.map(s => s.feedback).filter(Boolean);
    
    // Audience Calculations (Average of all criteria)
    const projectAudience = audienceFeedbacks.filter(a => a.projectId === project.id);
    let audienceTotalRating = 0;
    let criteriaCount = 0;

    projectAudience.forEach(fb => {
      Object.values(fb.ratings).forEach(r => {
        audienceTotalRating += r;
        criteriaCount++;
      });
    });

    const audienceScore = criteriaCount > 0 ? (audienceTotalRating / criteriaCount) : 0;

    return {
      projectId: project.id,
      totalScore, // Judge Score
      judgeCount: projectScores.length,
      feedbacks,
      audienceScore: parseFloat(audienceScore.toFixed(1)),
      audienceCount: projectAudience.length
    };
  }).sort((a, b) => b.totalScore - a.totalScore);
};