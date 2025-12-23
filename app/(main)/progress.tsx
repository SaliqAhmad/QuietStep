// Screen 7: Progress
// Updated to use centralized subscription service
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { TrendingUp, Lock, Settings } from 'lucide-react-native';
import { Paywall } from '../../src/components/Paywall';
import { Button } from '../../src/components/Button';
import { useApp } from '../../src/context/AppContext';
import * as storage from '../../src/services/storage';
import * as subscriptionService from '../../src/services/subscription';

export default function ProgressScreen() {
    const router = useRouter();
    const { isPremium, setIsPremium } = useApp();
    const [showPaywall, setShowPaywall] = useState(false);
    const [stats, setStats] = useState({
        completed: 0,
        attempted: 0,
        avgAnxiety: 0,
        totalEntries: 0,
    });

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        const weeklyStats = await storage.getWeeklyStats();
        setStats(weeklyStats);
    };

    const handlePremiumFeature = async () => {
        // Use centralized subscription service
        const shouldBlock = await subscriptionService.shouldShowPaywall('advanced_insights');
        if (shouldBlock) {
            setShowPaywall(true);
        }
        // If isPremium, would show the insights (future feature)
    };

    const handleTryPlus = async () => {
        await subscriptionService.activatePlus();
        setIsPremium(true);
        setShowPaywall(false);
    };

    const handleOpenSettings = () => {
        router.push('/(main)/settings');
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 px-6 pt-12">
                {/* Header with settings */}
                <View className="flex-row justify-between items-start mb-2">
                    <View className="flex-1">
                        <Text className="text-2xl font-semibold text-text mb-2">
                            Your journey
                        </Text>
                        <Text className="text-base text-muted mb-8">
                            No streaks. No pressure. Just you.
                        </Text>
                    </View>
                    <TouchableOpacity
                        onPress={handleOpenSettings}
                        className="p-2"
                    >
                        <Settings size={24} color="#8B9A95" />
                    </TouchableOpacity>
                </View>

                {/* Free stats */}
                <View className="bg-surface rounded-3xl p-6 mb-4 border border-border">
                    <Text className="text-sm text-muted uppercase tracking-wider mb-4">
                        This week
                    </Text>

                    <View className="flex-row justify-between mb-4">
                        <View className="flex-1">
                            <Text className="text-3xl font-semibold text-primary">
                                {stats.attempted}
                            </Text>
                            <Text className="text-sm text-muted mt-1">
                                Steps taken
                            </Text>
                        </View>
                        <View className="flex-1">
                            <Text className="text-3xl font-semibold text-success">
                                {stats.completed}
                            </Text>
                            <Text className="text-sm text-muted mt-1">
                                Completed
                            </Text>
                        </View>
                    </View>

                    {/* Simple trend */}
                    {stats.totalEntries > 0 && (
                        <View className="flex-row items-center pt-4 border-t border-border">
                            <TrendingUp size={16} color="#8B9A95" />
                            <Text className="text-sm text-muted ml-2">
                                Average anxiety: {stats.avgAnxiety.toFixed(1)}/10
                            </Text>
                        </View>
                    )}
                </View>

                {/* Premium features - gated */}
                <TouchableOpacity
                    onPress={handlePremiumFeature}
                    className="bg-surface rounded-3xl p-6 border border-border opacity-70"
                    activeOpacity={0.7}
                >
                    <View className="flex-row items-center justify-between mb-3">
                        <Text className="text-sm text-muted uppercase tracking-wider">
                            Pattern insights
                        </Text>
                        {!isPremium && <Lock size={16} color="#8B9A95" />}
                    </View>

                    <Text className="text-base text-text">
                        See when anxiety peaks and what helps most.
                    </Text>

                    {!isPremium && (
                        <Text className="text-sm text-primary mt-3">
                            Available with QuietStep Plus
                        </Text>
                    )}
                </TouchableOpacity>

                {/* No streaks reminder */}
                <View className="mt-8 items-center">
                    <Text className="text-sm text-muted italic text-center">
                        We don't count streaks here.{'\n'}Every step counts, no matter when.
                    </Text>
                </View>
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
