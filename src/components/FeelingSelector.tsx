// Feeling selector for reflections
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface FeelingSelectorProps {
    label: string;
    options: { id: string; label: string; color: string }[];
    selected: string | undefined;
    onSelect: (id: string) => void;
}

export const FeelingSelector: React.FC<FeelingSelectorProps> = ({
    label,
    options,
    selected,
    onSelect,
}) => {
    return (
        <View className="mb-8">
            <Text className="text-lg text-text mb-4">{label}</Text>

            <View className="flex-row gap-3">
                {options.map((option) => (
                    <TouchableOpacity
                        key={option.id}
                        onPress={() => onSelect(option.id)}
                        className={`
              flex-1 py-4 rounded-2xl items-center border
              ${selected === option.id
                                ? 'border-primary bg-primary/10'
                                : 'border-border bg-surface'
                            }
            `}
                        activeOpacity={0.7}
                    >
                        <View
                            className="w-4 h-4 rounded-full mb-2"
                            style={{ backgroundColor: option.color }}
                        />
                        <Text
                            className={`
                text-sm text-center
                ${selected === option.id ? 'text-primary font-medium' : 'text-text'}
              `}
                        >
                            {option.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};
