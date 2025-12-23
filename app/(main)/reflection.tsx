// Screen 5: Reflection
// Reflection appears ONLY after completed challenges
// Challenge count increments here - after reflection is done
import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button } from '../../src/components/Button';
import { FeelingSelector } from '../../src/components/FeelingSelector';
import { useApp } from '../../src/context/AppContext';
import * as storage from '../../src/services/storage';

const beforeOptions = [
    { id: 'calm', label: 'Calm', color: '#A8C5B5' },
    { id: 'nervous', label: 'Nervous', color: '#E8D5B5' },
    { id: 'very-anxious', label: 'Very anxious', color: '#D4A5A5' },
];

const afterOptions = [
    { id: 'better', label: 'Better', color: '#A8C5B5' },
    { id: 'same', label: 'Same', color: '#B8C9C3' },
    { id: 'worse', label: 'Worse', color: '#D4A5A5' },
];

export default function ReflectionScreen() {
    const router = useRouter();
    const { session, updateSession, incrementChallenges } = useApp();
    const [before, setBefore] = useState<string | undefined>();
    const [after, setAfter] = useState<string | undefined>();

    const handleContinue = async () => {
        if (!session?.challenge) return;

        // Save reflection
        await storage.saveReflection({
            sessionId: session.challenge.id,
            feelingBefore: before as 'calm' | 'nervous' | 'very-anxious',
            feelingAfter: after as 'better' | 'same' | 'worse',
        });

        // Save anxiety entry
        await storage.saveAnxietyEntry(session.anxietyLevel, session.situation);

        updateSession({
            feelingBefore: before as 'calm' | 'nervous' | 'very-anxious',
            feelingAfter: after as 'better' | 'same' | 'worse',
        });

        // CRITICAL: Increment challenge count HERE, after reflection is complete
        // This ensures first challenge of the day never triggers paywall
        incrementChallenges();

        router.push('/(main)/support');
    };

    // Allow skipping reflection with a simpler flow
    const handleSkipReflection = () => {
        // When skipping reflection, still count the challenge as done
        incrementChallenges();

        // Go directly to support - no pressure, no guilt
        router.push('/(main)/support');
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 px-6 pt-12">
                {/* Header */}
                <Text className="text-2xl font-semibold text-text mb-2">
                    How did it go?
                </Text>
                <Text className="text-base text-muted mb-10">
                    There's no right answer here.
                </Text>

                {/* Feeling selectors */}
                <FeelingSelector
                    label="How did you feel before?"
                    options={beforeOptions}
                    selected={before}
                    onSelect={setBefore}
                />

                <FeelingSelector
                    label="How do you feel now?"
                    options={afterOptions}
                    selected={after}
                    onSelect={setAfter}
                />
            </View>

            {/* Action buttons */}
            <View className="px-6 pb-8 gap-3">
                <Button
                    onPress={handleContinue}
                    variant="primary"
                    size="lg"
                    disabled={!before || !after}
                >
                    Continue
                </Button>
                <Button
                    onPress={handleSkipReflection}
                    variant="ghost"
                    size="md"
                >
                    Skip for now
                </Button>
            </View>
        </SafeAreaView>
    );
}
