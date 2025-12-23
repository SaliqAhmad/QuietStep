// Selectable option card for onboarding and situation selection
import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import {
    Users,
    Phone,
    MapPin,
    MessageCircle,
    Eye,
    Briefcase,
    Smartphone,
    HelpCircle,
} from 'lucide-react-native';

interface OptionCardProps {
    label: string;
    icon?: string;
    isSelected: boolean;
    onPress: () => void;
}

const iconMap: Record<string, React.ElementType> = {
    users: Users,
    phone: Phone,
    'map-pin': MapPin,
    'message-circle': MessageCircle,
    eye: Eye,
    briefcase: Briefcase,
    smartphone: Smartphone,
    'help-circle': HelpCircle,
};

export const OptionCard: React.FC<OptionCardProps> = ({
    label,
    icon,
    isSelected,
    onPress
}) => {
    const IconComponent = icon ? iconMap[icon] : null;

    return (
        <TouchableOpacity
            onPress={onPress}
            className={`
        flex-row items-center p-4 rounded-2xl mb-3 border
        ${isSelected
                    ? 'bg-primary/10 border-primary'
                    : 'bg-surface border-border'
                }
      `}
            activeOpacity={0.7}
        >
            {IconComponent && (
                <View className="mr-4">
                    <IconComponent
                        size={24}
                        color={isSelected ? '#7C9A92' : '#8B9A95'}
                    />
                </View>
            )}

            <Text
                className={`
          flex-1 text-base
          ${isSelected ? 'text-primary font-medium' : 'text-text'}
        `}
            >
                {label}
            </Text>

            <View
                className={`
          w-6 h-6 rounded-full border-2 items-center justify-center
          ${isSelected ? 'border-primary bg-primary' : 'border-border'}
        `}
            >
                {isSelected && (
                    <View className="w-2 h-2 rounded-full bg-white" />
                )}
            </View>
        </TouchableOpacity>
    );
};
