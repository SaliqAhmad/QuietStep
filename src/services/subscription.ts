// Subscription Service - Single source of truth for Free vs Plus behavior
// Core anxiety relief must NEVER be blocked

import * as storage from './storage';

const FREE_DAILY_CHALLENGE_LIMIT = 1;

/**
 * Check if user has Plus subscription
 */
export const isPlusUser = async (): Promise<boolean> => {
    const status = await storage.getSubscriptionStatus();
    return status.isPremium;
};

/**
 * Check if user can generate a new challenge today
 * Free users: 1 per day
 * Plus users: Unlimited
 */
export const canGenerateChallenge = async (): Promise<boolean> => {
    const status = await storage.getSubscriptionStatus();

    // Plus users always can
    if (status.isPremium) {
        return true;
    }

    // Free users: check daily limit
    const todayCount = await storage.getTodaysChallengeCount();
    return todayCount < FREE_DAILY_CHALLENGE_LIMIT;
};

/**
 * Determine if paywall should be shown
 * 
 * PAYWALL APPEARS ONLY WHEN:
 * 1. Free user tries to generate a second challenge in the same day
 * 2. Free user accesses guided practice
 * 3. Free user enables Calm Mode
 * 4. Free user opens advanced insights
 * 
 * PAYWALL NEVER APPEARS:
 * - On first app open
 * - During onboarding
 * - During the first challenge of the day
 * - During reflection
 */
export type PaywallTrigger =
    | 'second_challenge'
    | 'easier_request'
    | 'guided_practice'
    | 'calm_mode'
    | 'advanced_insights';

export const shouldShowPaywall = async (trigger: PaywallTrigger): Promise<boolean> => {
    const isPremium = await isPlusUser();

    // Plus users never see paywall
    if (isPremium) {
        return false;
    }

    // Check specific triggers
    switch (trigger) {
        case 'second_challenge':
        case 'easier_request': {
            const todayCount = await storage.getTodaysChallengeCount();
            // Only show paywall if they've already used their free challenge
            return todayCount >= FREE_DAILY_CHALLENGE_LIMIT;
        }
        case 'guided_practice':
        case 'calm_mode':
        case 'advanced_insights':
            // These are always Plus-only features
            return true;
        default:
            return false;
    }
};

/**
 * Activate Plus subscription
 * In production, this would integrate with payment SDK
 */
export const activatePlus = async (): Promise<void> => {
    await storage.updateSubscriptionStatus({ isPremium: true });
};

/**
 * Check remaining free challenges for today
 * Returns null for Plus users (unlimited)
 */
export const getRemainingFreeChallenges = async (): Promise<number | null> => {
    const isPremium = await isPlusUser();
    if (isPremium) {
        return null; // Unlimited
    }

    const todayCount = await storage.getTodaysChallengeCount();
    return Math.max(0, FREE_DAILY_CHALLENGE_LIMIT - todayCount);
};
