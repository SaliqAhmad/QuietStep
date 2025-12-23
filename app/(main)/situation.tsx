// Screen 3: Situation (Optional)
import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button } from '../../src/components/Button';
import { OptionCard } from '../../src/components/OptionCard';
import { useApp } from '../../src/context/AppContext';
import { situations } from '../../src/constants/content';

export default function SituationScreen() {
    const router = useRouter();
    const { updateSession } = useApp();
    const [selected, setSelected] = useState<string | null>(null);

    const handleContinue = () => {
        if (selected) {
            updateSession({ situation: selected });
        }
        router.push('/(main)/challenge');
    };

    const handleSkip = () => {
        router.push('/(main)/challenge');
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <ScrollView
                className="flex-1 px-6 pt-12"
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <Text className="text-2xl font-semibold text-text mb-3">
                    What's making you anxious right now?
                </Text>
                <Text className="text-base text-muted mb-8">
                    This is optional. Skip if you'd rather not say.
                </Text>

                {/* Options */}
                <View className="pb-6">
                    {situations.map((situation) => (
                        <OptionCard
                            key={situation.id}
                            label={situation.label}
                            icon={situation.icon}
                            isSelected={selected === situation.id}
                            onPress={() => setSelected(situation.id)}
                        />
                    ))}
                </View>
            </ScrollView>

            {/* Buttons */}
            <View className="px-6 pb-8 pt-4 gap-3 border-t border-border">
                <Button
                    onPress={handleContinue}
                    variant="primary"
                    size="lg"
                >
                    Continue
                </Button>
                <Button
                    onPress={handleSkip}
                    variant="ghost"
                    size="md"
                >
                    Skip
                </Button>
            </View>
        </SafeAreaView>
    );
}
