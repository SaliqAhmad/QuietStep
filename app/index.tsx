// Screen 0: Welcome - This is a safe place
import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Heart } from 'lucide-react-native';
import { Button } from '../src/components/Button';
import { useApp } from '../src/context/AppContext';

export default function WelcomeScreen() {
    const router = useRouter();
    const { hasCompletedOnboarding, isLoading } = useApp();

    React.useEffect(() => {
        if (!isLoading && hasCompletedOnboarding) {
            router.replace('/(main)/home');
        }
    }, [isLoading, hasCompletedOnboarding]);

    if (isLoading) {
        return (
            <SafeAreaView className="flex-1 bg-background items-center justify-center">
                <ActivityIndicator size="large" color="#7C9A92" />
            </SafeAreaView>
        );
    }

    if (hasCompletedOnboarding) {
        return null;
    }

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 px-8 justify-center items-center">
                {/* Gentle icon */}
                <View className="w-24 h-24 rounded-full bg-primary/10 items-center justify-center mb-12">
                    <Heart size={48} color="#7C9A92" />
                </View>

                {/* App name */}
                <Text className="text-3xl font-semibold text-text mb-3">
                    QuietStep
                </Text>

                {/* Tagline */}
                <Text className="text-base text-muted mb-12">
                    Small steps. At your pace.
                </Text>

                {/* Main message */}
                <View className="mb-16">
                    <Text className="text-xl text-text text-center leading-relaxed">
                        This is a safe place.
                    </Text>
                    <Text className="text-xl text-text text-center leading-relaxed mt-2">
                        Take small social steps —{'\n'}only when you're ready.
                    </Text>
                </View>
            </View>

            {/* Start button */}
            <View className="px-8 pb-8">
                <Button
                    onPress={() => router.push('/onboarding')}
                    variant="primary"
                    size="lg"
                >
                    Start gently
                </Button>
            </View>
        </SafeAreaView>
    );
}
