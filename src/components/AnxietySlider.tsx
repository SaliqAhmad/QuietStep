// Gentle anxiety level slider
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface AnxietySliderProps {
    value: number;
    onChange: (value: number) => void;
}

export const AnxietySlider: React.FC<AnxietySliderProps> = ({ value, onChange }) => {
    const levels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    const getColor = (level: number, isSelected: boolean) => {
        if (!isSelected) return 'bg-border';
        if (level <= 3) return 'bg-success';
        if (level <= 6) return 'bg-warning';
        return 'bg-[#D4A5A5]';
    };

    const getLabel = () => {
        if (value <= 3) return 'Managing okay';
        if (value <= 6) return 'Feeling anxious';
        return 'Very anxious';
    };

    return (
        <View className="w-full">
            <View className="flex-row justify-between mb-3">
                {levels.map((level) => (
                    <TouchableOpacity
                        key={level}
                        onPress={() => onChange(level)}
                        className={`
              w-8 h-8 rounded-full items-center justify-center
              ${getColor(level, level <= value)}
            `}
                        activeOpacity={0.7}
                    >
                        <Text
                            className={`
                text-xs font-medium
                ${level <= value ? 'text-white' : 'text-muted'}
              `}
                        >
                            {level}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <View className="items-center mt-2">
                <Text className="text-muted text-sm">{getLabel()}</Text>
            </View>
        </View>
    );
};
