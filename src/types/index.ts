// User preferences and data models for QuietStep

export interface UserPreferences {
    hasCompletedOnboarding: boolean;
    struggles: string[];
    createdAt: string;
}

export interface AnxietyEntry {
    id: string;
    level: number; // 1-10
    situation?: string;
    timestamp: string;
}

export interface ChallengeSession {
    id: string;
    challengeId: string;
    challengeText: string;
    difficulty: 'low' | 'medium' | 'grounding';
    outcome: 'completed' | 'skipped' | 'easier' | 'declined';
    anxietyLevel: number;
    timestamp: string;
}

export interface Reflection {
    id: string;
    sessionId: string;
    feelingBefore: 'calm' | 'nervous' | 'very-anxious';
    feelingAfter: 'better' | 'same' | 'worse';
    timestamp: string;
}

export interface SubscriptionStatus {
    isPremium: boolean;
    challengesToday: number;
    lastChallengeDate: string | null;
}

export interface AppState {
    user: UserPreferences | null;
    subscription: SubscriptionStatus;
    currentSession: {
        anxietyLevel: number;
        situation?: string;
        challenge?: ChallengeSession;
    } | null;
}

export type Struggle =
    | 'strangers'
    | 'phone-calls'
    | 'public-places'
    | 'group-conversations'
    | 'eye-contact'
    | 'work-class';

export type Situation =
    | 'social-interaction'
    | 'public-place'
    | 'work-class'
    | 'phone-online'
    | 'something-else';

export type Difficulty = 'low' | 'medium' | 'grounding';

export interface Challenge {
    id: string;
    text: string;
    permission: string; // "You can stop anytime"
    difficulty: Difficulty;
    category?: Struggle;
}
