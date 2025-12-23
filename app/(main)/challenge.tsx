// Screen 4: Micro Challenge (CORE)
// Updated to use centralized subscription service and proper reflection flow
import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button } from '../../src/components/Button';
import { ChallengeCard } from '../../src/components/ChallengeCard';
import { Paywall } from '../../src/components/Paywall';
import { useApp } from '../../src/context/AppContext';
import { getChallengeByDifficulty, getEasierChallenge } from '../../src/constants/content';
import { Challenge } from '../../src/types';
import * as storage from '../../src/services/storage';
import * as subscription from '../../src/services/subscription';

export default function ChallengeScreen() {
    const router = useRouter();
    const { session, updateSession, incrementChallenges, setIsPremium } = useApp();
    const [challenge, setChallenge] = useState<Challenge | null>(null);
    const [showPaywall, setShowPaywall] = useState(false);
    const [usedChallengeIds, setUsedChallengeIds] = useState<string[]>([]);

    useEffect(() => {
        if (session) {
            const newChallenge = getChallengeByDifficulty(session.anxietyLevel, usedChallengeIds);
            setChallenge(newChallenge);
            updateSession({ challenge: newChallenge });
        }
    }, []);

    const handleTry = async () => {
        if (!challenge || !session) return;

        // Check paywall using centralized service
        const shouldBlock = await subscription.shouldShowPaywall('second_challenge');
        if (shouldBlock) {
            setShowPaywall(true);
            return;
        }

        // Save the session
        await storage.saveChallengeSession({
            challengeId: challenge.id,
            challengeText: challenge.text,
            difficulty: challenge.difficulty,
            outcome: 'completed',
            anxietyLevel: session.anxietyLevel,
        });

        updateSession({ outcome: 'completed' });
        incrementChallenges();

        // IMPORTANT: Reflection is always shown after completing
        router.push('/(main)/reflection');
    };

    const handleEasier = async () => {
        if (!challenge) return;

        // Check paywall for unlimited easier requests
        const shouldBlock = await subscription.shouldShowPaywall('easier_request');
        if (shouldBlock) {
            setShowPaywall(true);
            return;
        }

        setUsedChallengeIds(prev => [...prev, challenge.id]);
        const easier = getEasierChallenge(challenge.difficulty, [...usedChallengeIds, challenge.id]);
        setChallenge(easier);
        updateSession({ challenge: easier, outcome: 'easier' });
    };

    const handleDecline = async () => {
        if (!challenge || !session) return;

        // Save declined session (for honest progress tracking)
        await storage.saveChallengeSession({
            challengeId: challenge.id,
            challengeText: challenge.text,
            difficulty: challenge.difficulty,
            outcome: 'skipped',
            anxietyLevel: session.anxietyLevel,
        });

        updateSession({ outcome: 'skipped' });

        // IMPORTANT: Show reassurance screen instead of going directly home
        // This makes skipping feel like success, not abandonment
        router.push('/(main)/reassurance');
    };

    const handleTryPlus = async () => {
        // Activate Plus using centralized service
        await subscription.activatePlus();
        setIsPremium(true);
        setShowPaywall(false);
    };

    if (!challenge) {
        return (
            <SafeAreaView className="flex-1 bg-background items-center justify-center">
                <Text className="text-muted">Loading...</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 px-6 pt-12">
                {/* Header */}
                <Text className="text-lg text-muted mb-8 text-center">
                    Take this step only if you want.
                </Text>

                {/* Challenge card */}
                <ChallengeCard challenge={challenge} />

                {/* Reminder */}
                <Text className="text-sm text-muted text-center mt-6 italic">
                    There's no timer. Take your time.
                </Text>
            </View>

            {/* Action buttons */}
            <View className="px-6 pb-8 gap-3">
                <Button
                    onPress={handleTry}
                    variant="primary"
                    size="lg"
                >
                    I'll try
                </Button>
                <Button
                    onPress={handleEasier}
                    variant="secondary"
                    size="md"
                >
                    Give me something easier
                </Button>
                <Button
                    onPress={handleDecline}
                    variant="ghost"
                    size="md"
                >
                    Not right now
                </Button>
            </View>

            {/* Paywall */}
            <Paywall
                visible={showPaywall}
                onClose={() => setShowPaywall(false)}
                onTryPlus={handleTryPlus}
            />
        </SafeAreaView>
    );
}
