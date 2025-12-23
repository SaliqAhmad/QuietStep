// Screen 1: Onboarding - Multi-select struggles
import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button } from '../src/components/Button';
import { OptionCard } from '../src/components/OptionCard';
import { useApp } from '../src/context/AppContext';
import { struggles } from '../src/constants/content';

export default function OnboardingScreen() {
    const router = useRouter();
    const { setStruggles, setHasCompletedOnboarding } = useApp();
    const [selected, setSelected] = useState<string[]>([]);

    const toggleStruggle = (id: string) => {
        setSelected(prev =>
            prev.includes(id)
                ? prev.filter(s => s !== id)
                : [...prev, id]
        );
    };

    const handleContinue = async () => {
        await setStruggles(selected);
        await setHasCompletedOnboarding(true);
        router.replace('/(main)/home');
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <ScrollView
                className="flex-1 px-6 pt-12"
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <Text className="text-2xl font-semibold text-text mb-3">
                    What makes social situations hard for you?
                </Text>
                <Text className="text-base text-muted mb-8">
                    Select anything that feels true. You can change this later.
                </Text>

                {/* Options */}
                <View className="pb-6">
                    {struggles.map((struggle) => (
                        <OptionCard
                            key={struggle.id}
                            label={struggle.label}
                            icon={struggle.icon}
                            isSelected={selected.includes(struggle.id)}
                            onPress={() => toggleStruggle(struggle.id)}
                        />
                    ))}
                </View>
            </ScrollView>

            {/* Continue button */}
            <View className="px-6 pb-8 pt-4 border-t border-border">
                <Button
                    onPress={handleContinue}
                    variant="primary"
                    size="lg"
                >
                    Continue
                </Button>
            </View>
        </SafeAreaView>
    );
}
