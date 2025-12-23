// Screen: Soft Exit Reassurance
// Shows when user taps "Not right now" - makes skipping feel like success
// STATIC copy - no AI, no decisions, just calm acknowledgment
import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Heart } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { useApp } from '../../src/context/AppContext';

export default function ReassuranceScreen() {
    const router = useRouter();
    const { endSession } = useApp();

    const handleReturnHome = () => {
        endSession();
        router.replace('/(main)/home');
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 px-8 justify-center items-center">
                {/* Heart icon */}
                <View className="w-20 h-20 rounded-full bg-calm/20 items-center justify-center mb-10">
                    <Heart size={40} color="#A8C5B5" />
                </View>

                {/* Static reassurance message - exact copy from spec */}
                <Text className="text-2xl text-text text-center leading-relaxed mb-4">
                    That's okay.{'\n'}You listened to yourself.
                </Text>

                {/* Gentle reminder */}
                <Text className="text-base text-muted text-center mt-8">
                    You can come back anytime.{'\n'}Or not. Both are okay.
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
