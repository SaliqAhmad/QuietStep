// Screen 6: AI Support Response
// Updated to use centralized AI system prompt
import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Heart } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { useApp } from '../../src/context/AppContext';
import {
    getCompletionResponse,
    getSkipResponse,
    getWorseResponse
} from '../../src/services/ai/systemPrompt';

export default function SupportScreen() {
    const router = useRouter();
    const { session, endSession } = useApp();

    // Get appropriate AI response based on outcome and feeling
    // Uses centralized AI system prompt responses
    const getResponse = (): string => {
        // If user feels worse, prioritize that
        if (session?.feelingAfter === 'worse') {
            return getWorseResponse();
        }

        // Otherwise, respond based on outcome
        switch (session?.outcome) {
            case 'completed':
                return getCompletionResponse();
            case 'skipped':
            case 'declined':
            case 'easier':
                return getSkipResponse();
            default:
                return getCompletionResponse();
        }
    };

    const response = getResponse();

    const handleReturnHome = () => {
        endSession();
        router.replace('/(main)/home');
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 px-8 justify-center items-center">
                {/* Heart icon */}
                <View className="w-20 h-20 rounded-full bg-primary/10 items-center justify-center mb-10">
                    <Heart size={40} color="#7C9A92" />
                </View>

                {/* AI Response - calm, non-judgmental */}
                <Text className="text-2xl text-text text-center leading-relaxed mb-4">
                    {response}
                </Text>

                {/* Gentle reminder */}
                <Text className="text-base text-muted text-center mt-8">
                    You showed up today.{'\n'}That matters.
                </Text>
            </View>

            {/* Return home button */}
            <View className="px-6 pb-8">
                <Button
                    onPress={handleReturnHome}
                    variant="primary"
                    size="lg"
                >
                    Return home
                </Button>
            </View>
        </SafeAreaView>
    );
}
