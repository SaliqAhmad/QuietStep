// Micro-challenge card component
import React from 'react';
import { View, Text } from 'react-native';
import { Challenge } from '../types';

interface ChallengeCardProps {
    challenge: Challenge;
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({ challenge }) => {
    return (
        <View className="bg-surface rounded-3xl p-6 shadow-sm border border-border">
            <Text className="text-xs text-muted uppercase tracking-wider mb-4">
                If you want to
            </Text>

            <Text className="text-xl text-text leading-relaxed mb-6">
                {challenge.text}
            </Text>

            <View className="border-t border-border pt-4">
                <Text className="text-sm text-muted italic">
                    {challenge.permission}
                </Text>
            </View>
        </View>
    );
};
