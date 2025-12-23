// Soft paywall modal - only appears in specific cases
import React from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { Sparkles, X } from 'lucide-react-native';
import { Button } from './Button';

interface PaywallProps {
    visible: boolean;
    onClose: () => void;
    onTryPlus: () => void;
}

export const Paywall: React.FC<PaywallProps> = ({
    visible,
    onClose,
    onTryPlus
}) => {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View className="flex-1 bg-black/40 justify-center items-center px-6">
                <View className="bg-surface rounded-3xl p-8 w-full max-w-sm">
                    {/* Close button */}
                    <TouchableOpacity
                        onPress={onClose}
                        className="absolute top-4 right-4 p-2"
                    >
                        <X size={20} color="#8B9A95" />
                    </TouchableOpacity>

                    {/* Icon */}
                    <View className="items-center mb-6">
                        <View className="w-16 h-16 rounded-full bg-primary/10 items-center justify-center">
                            <Sparkles size={32} color="#7C9A92" />
                        </View>
                    </View>

                    {/* Title */}
                    <Text className="text-2xl font-semibold text-text text-center mb-4">
                        QuietStep Plus
                    </Text>

                    {/* Description - exact tone from spec */}
                    <Text className="text-base text-muted text-center leading-relaxed mb-8">
                        If this has been helping, Plus gives you more space to practice — gently.
                    </Text>

                    {/* Features */}
                    <View className="mb-8">
                        <FeatureItem text="Unlimited micro-challenges" />
                        <FeatureItem text="Anxiety pattern insights" />
                        <FeatureItem text="Guided social practice" />
                        <FeatureItem text="Calm Mode" />
                        <FeatureItem text="Extended progress history" />
                    </View>

                    {/* Buttons */}
                    <View className="gap-3">
                        <Button onPress={onTryPlus} variant="primary">
                            Try Plus
                        </Button>
                        <Button onPress={onClose} variant="ghost">
                            Stay Free
                        </Button>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const FeatureItem: React.FC<{ text: string }> = ({ text }) => (
    <View className="flex-row items-center mb-2">
        <View className="w-1.5 h-1.5 rounded-full bg-primary mr-3" />
        <Text className="text-sm text-text">{text}</Text>
    </View>
);
