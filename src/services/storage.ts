// Local storage service - privacy-first, no external calls
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    UserPreferences,
    AnxietyEntry,
    ChallengeSession,
    Reflection,
    SubscriptionStatus
} from '../types';

const KEYS = {
    USER_PREFERENCES: '@quietstep:user',
    ANXIETY_ENTRIES: '@quietstep:anxiety',
    CHALLENGE_SESSIONS: '@quietstep:challenges',
    REFLECTIONS: '@quietstep:reflections',
    SUBSCRIPTION: '@quietstep:subscription',
};

// Generate simple ID
const generateId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// User Preferences
export const getUserPreferences = async (): Promise<UserPreferences | null> => {
    try {
        const data = await AsyncStorage.getItem(KEYS.USER_PREFERENCES);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error getting user preferences:', error);
        return null;
    }
};

export const saveUserPreferences = async (preferences: UserPreferences): Promise<void> => {
    try {
        await AsyncStorage.setItem(KEYS.USER_PREFERENCES, JSON.stringify(preferences));
    } catch (error) {
        console.error('Error saving user preferences:', error);
    }
};

// Anxiety Entries
export const getAnxietyEntries = async (): Promise<AnxietyEntry[]> => {
    try {
        const data = await AsyncStorage.getItem(KEYS.ANXIETY_ENTRIES);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error getting anxiety entries:', error);
        return [];
    }
};

export const saveAnxietyEntry = async (level: number, situation?: string): Promise<AnxietyEntry> => {
    try {
        const entries = await getAnxietyEntries();
        const newEntry: AnxietyEntry = {
            id: generateId(),
            level,
            situation,
            timestamp: new Date().toISOString(),
        };
        entries.push(newEntry);
        await AsyncStorage.setItem(KEYS.ANXIETY_ENTRIES, JSON.stringify(entries));
        return newEntry;
    } catch (error) {
        console.error('Error saving anxiety entry:', error);
        throw error;
    }
};

// Get entries from last N days
export const getRecentAnxietyEntries = async (days: number = 7): Promise<AnxietyEntry[]> => {
    const entries = await getAnxietyEntries();
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);

    return entries.filter(e => new Date(e.timestamp) >= cutoff);
};

// Challenge Sessions
export const getChallengeSessions = async (): Promise<ChallengeSession[]> => {
    try {
        const data = await AsyncStorage.getItem(KEYS.CHALLENGE_SESSIONS);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error getting challenge sessions:', error);
        return [];
    }
};

export const saveChallengeSession = async (session: Omit<ChallengeSession, 'id' | 'timestamp'>): Promise<ChallengeSession> => {
    try {
        const sessions = await getChallengeSessions();
        const newSession: ChallengeSession = {
            ...session,
            id: generateId(),
            timestamp: new Date().toISOString(),
        };
        sessions.push(newSession);
        await AsyncStorage.setItem(KEYS.CHALLENGE_SESSIONS, JSON.stringify(sessions));
        return newSession;
    } catch (error) {
        console.error('Error saving challenge session:', error);
        throw error;
    }
};

// Get today's challenge count (for free tier limit)
export const getTodaysChallengeCount = async (): Promise<number> => {
    const sessions = await getChallengeSessions();
    const today = new Date().toDateString();

    return sessions.filter(s => new Date(s.timestamp).toDateString() === today).length;
};

// Reflections
export const getReflections = async (): Promise<Reflection[]> => {
    try {
        const data = await AsyncStorage.getItem(KEYS.REFLECTIONS);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error getting reflections:', error);
        return [];
    }
};

export const saveReflection = async (reflection: Omit<Reflection, 'id' | 'timestamp'>): Promise<Reflection> => {
    try {
        const reflections = await getReflections();
        const newReflection: Reflection = {
            ...reflection,
            id: generateId(),
            timestamp: new Date().toISOString(),
        };
        reflections.push(newReflection);
        await AsyncStorage.setItem(KEYS.REFLECTIONS, JSON.stringify(reflections));
        return newReflection;
    } catch (error) {
        console.error('Error saving reflection:', error);
        throw error;
    }
};

// Subscription Status
export const getSubscriptionStatus = async (): Promise<SubscriptionStatus> => {
    try {
        const data = await AsyncStorage.getItem(KEYS.SUBSCRIPTION);
        if (data) {
            return JSON.parse(data);
        }
        // Default: free user
        return {
            isPremium: false,
            challengesToday: 0,
            lastChallengeDate: null,
        };
    } catch (error) {
        console.error('Error getting subscription status:', error);
        return {
            isPremium: false,
            challengesToday: 0,
            lastChallengeDate: null,
        };
    }
};

export const updateSubscriptionStatus = async (status: Partial<SubscriptionStatus>): Promise<void> => {
    try {
        const current = await getSubscriptionStatus();
        const updated = { ...current, ...status };
        await AsyncStorage.setItem(KEYS.SUBSCRIPTION, JSON.stringify(updated));
    } catch (error) {
        console.error('Error updating subscription status:', error);
    }
};

// Progress stats
export const getWeeklyStats = async () => {
    const sessions = await getChallengeSessions();
    const entries = await getRecentAnxietyEntries(7);

    const completed = sessions.filter(s => s.outcome === 'completed').length;
    const attempted = sessions.length;

    // Calculate average anxiety
    const avgAnxiety = entries.length > 0
        ? entries.reduce((sum, e) => sum + e.level, 0) / entries.length
        : 0;

    return {
        completed,
        attempted,
        avgAnxiety: Math.round(avgAnxiety * 10) / 10,
        totalEntries: entries.length,
    };
};

// Clear all data (for testing)
export const clearAllData = async (): Promise<void> => {
    try {
        await AsyncStorage.multiRemove(Object.values(KEYS));
    } catch (error) {
        console.error('Error clearing data:', error);
    }
};
