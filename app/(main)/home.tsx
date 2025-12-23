// Screen 2: Home - Anxiety check-in
import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Feather } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { AnxietySlider } from '../../src/components/AnxietySlider';
import { useApp } from '../../src/context/AppContext';

export default function HomeScreen() {
    const router = useRouter();
    const { startSession } = useApp();
    const [anxietyLevel, setAnxietyLevel] = useState(5);

    const handleTakeStep = () => {
        startSession(anxietyLevel);
        router.push('/(main)/situation');
    };

    // Get time-based greeting
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 17) return 'Good afternoon';
        return 'Good evening';
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 px-6 pt-12">
                {/* Greeting */}
                <View className="mb-16">
                    <Text className="text-2xl text-muted mb-2">
                        {getGreeting()}
                    </Text>
                    <Text className="text-3xl font-semibold text-text leading-tight">
                        How are you{'\n'}feeling right now?
                    </Text>
                </View>

                {/* Anxiety slider */}
                <View className="bg-surface rounded-3xl p-6 mb-8 border border-border">
                    <Text className="text-base text-muted mb-6 text-center">
                        Tap to select your anxiety level
                    </Text>
                    <AnxietySlider
                        value={anxietyLevel}
                        onChange={setAnxietyLevel}
                    />
                </View>

                {/* Decorative element */}
                <View className="items-center mb-8">
                    <Feather size={24} color="#B8C9C3" />
                </View>
            </View>

            {/* Take a step button */}
            <View className="px-6 pb-8">
                <Button
                    onPress={handleTakeStep}
                    variant="primary"
                    size="lg"
                >
                    Help me take a step
                </Button>
            </View>
        </SafeAreaView>
    );
}
