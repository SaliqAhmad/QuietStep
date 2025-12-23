// App Context - global state for the session flow
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Challenge } from '../types';
import * as storage from '../services/storage';

interface SessionState {
    anxietyLevel: number;
    situation?: string;
    challenge?: Challenge;
    outcome?: 'completed' | 'skipped' | 'easier' | 'declined';
    feelingBefore?: 'calm' | 'nervous' | 'very-anxious';
    feelingAfter?: 'better' | 'same' | 'worse';
}

interface AppContextType {
    // User state
    hasCompletedOnboarding: boolean;
    setHasCompletedOnboarding: (value: boolean) => void;
    struggles: string[];
    setStruggles: (value: string[]) => void;

    // Subscription
    isPremium: boolean;
    setIsPremium: (value: boolean) => void;
    challengesToday: number;
    incrementChallenges: () => void;

    // Current session
    session: SessionState | null;
    startSession: (anxietyLevel: number) => void;
    updateSession: (updates: Partial<SessionState>) => void;
    endSession: () => void;

    // Loading
    isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
    const [struggles, setStruggles] = useState<string[]>([]);
    const [isPremium, setIsPremium] = useState(false);
    const [challengesToday, setChallengestoday] = useState(0);
    const [session, setSession] = useState<SessionState | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load initial state from storage
    useEffect(() => {
        const loadState = async () => {
            try {
                const user = await storage.getUserPreferences();
                const subscription = await storage.getSubscriptionStatus();
                const todayCount = await storage.getTodaysChallengeCount();

                if (user) {
                    setHasCompletedOnboarding(user.hasCompletedOnboarding);
                    setStruggles(user.struggles);
                }

                setIsPremium(subscription.isPremium);
                setChallengestoday(todayCount);
            } catch (error) {
                console.error('Error loading state:', error);
            } finally {
                setIsLoading(false);
            }
        };

        loadState();
    }, []);

    // Save user preferences when they change
    const handleSetOnboarding = async (value: boolean) => {
        setHasCompletedOnboarding(value);
        await storage.saveUserPreferences({
            hasCompletedOnboarding: value,
            struggles,
            createdAt: new Date().toISOString(),
        });
    };

    const handleSetStruggles = async (value: string[]) => {
        setStruggles(value);
        await storage.saveUserPreferences({
            hasCompletedOnboarding,
            struggles: value,
            createdAt: new Date().toISOString(),
        });
    };

    const handleSetPremium = async (value: boolean) => {
        setIsPremium(value);
        await storage.updateSubscriptionStatus({ isPremium: value });
    };

    const incrementChallenges = () => {
        setChallengestoday(prev => prev + 1);
    };

    const startSession = (anxietyLevel: number) => {
        setSession({ anxietyLevel });
    };

    const updateSession = (updates: Partial<SessionState>) => {
        setSession(prev => prev ? { ...prev, ...updates } : null);
    };

    const endSession = () => {
        setSession(null);
    };

    return (
        <AppContext.Provider
            value={{
                hasCompletedOnboarding,
                setHasCompletedOnboarding: handleSetOnboarding,
                struggles,
                setStruggles: handleSetStruggles,
                isPremium,
                setIsPremium: handleSetPremium,
                challengesToday,
                incrementChallenges,
                session,
                startSession,
                updateSession,
                endSession,
                isLoading,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

export const useApp = (): AppContextType => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
};
