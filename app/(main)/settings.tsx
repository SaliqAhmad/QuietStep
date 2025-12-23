// Screen: Settings
// Privacy-first settings with "Reset all data" option
import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Shield, Trash2, ChevronLeft, Check, Info } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { useApp } from '../../src/context/AppContext';
import * as storage from '../../src/services/storage';

export default function SettingsScreen() {
    const router = useRouter();
    const { setHasCompletedOnboarding, setIsPremium } = useApp();
    const [showResetConfirm, setShowResetConfirm] = useState(false);
    const [resetComplete, setResetComplete] = useState(false);

    const handleResetData = async () => {
        await storage.clearAllData();
        setHasCompletedOnboarding(false);
        setIsPremium(false);
        setResetComplete(true);

        // After showing confirmation, redirect to welcome
        setTimeout(() => {
            setShowResetConfirm(false);
            router.replace('/');
        }, 1500);
    };

    const handleBack = () => {
        router.back();
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 px-6 pt-6">
                {/* Header with back button */}
                <View className="flex-row items-center mb-8">
                    <TouchableOpacity
                        onPress={handleBack}
                        className="p-2"
                    >
                        <ChevronLeft size={24} color="#3A4A45" />
                    </TouchableOpacity>
                    <Text className="text-2xl font-semibold text-text ml-2">
                        Settings
                    </Text>
                </View>

                {/* Privacy notice */}
                <View className="bg-surface rounded-2xl p-5 mb-6 border border-border">
                    <View className="flex-row items-center mb-3">
                        <Shield size={20} color="#7C9A92" />
                        <Text className="text-base font-medium text-text ml-3">
                            Your privacy
                        </Text>
                    </View>
                    <Text className="text-sm text-muted leading-relaxed">
                        All your data stays on this device.{'\n'}
                        We don't track you. We don't use analytics.{'\n'}
                        There are no ads. There is no cloud sync.
                    </Text>
                </View>

                {/* Data info */}
                <View className="bg-surface rounded-2xl p-5 mb-6 border border-border">
                    <View className="flex-row items-center mb-3">
                        <Info size={20} color="#7C9A92" />
                        <Text className="text-base font-medium text-text ml-3">
                            What we store
                        </Text>
                    </View>
                    <Text className="text-sm text-muted leading-relaxed">
                        • Your struggles (from onboarding){'\n'}
                        • Anxiety check-ins{'\n'}
                        • Challenge history{'\n'}
                        • Reflections{'\n'}
                        {'\n'}
                        Nothing else. Nothing leaves your phone.
                    </Text>
                </View>

                {/* Reset data button */}
                <View className="bg-surface rounded-2xl p-5 border border-border">
                    <View className="flex-row items-center mb-3">
                        <Trash2 size={20} color="#D4A5A5" />
                        <Text className="text-base font-medium text-text ml-3">
                            Reset all data
                        </Text>
                    </View>
                    <Text className="text-sm text-muted leading-relaxed mb-4">
                        This will erase everything and start fresh.{'\n'}
                        This cannot be undone.
                    </Text>
                    <Button
                        onPress={() => setShowResetConfirm(true)}
                        variant="secondary"
                        size="md"
                    >
                        Reset my data
                    </Button>
                </View>
            </View>

            {/* Reset confirmation modal */}
            <Modal
                visible={showResetConfirm}
                transparent
                animationType="fade"
                onRequestClose={() => setShowResetConfirm(false)}
            >
                <View className="flex-1 bg-black/40 justify-center items-center px-6">
                    <View className="bg-surface rounded-3xl p-8 w-full max-w-sm">
                        {resetComplete ? (
                            <>
                                <View className="items-center mb-6">
                                    <View className="w-16 h-16 rounded-full bg-calm/20 items-center justify-center">
                                        <Check size={32} color="#A8C5B5" />
                                    </View>
                                </View>
                                <Text className="text-lg text-text text-center">
                                    All data cleared.
                                </Text>
                            </>
                        ) : (
                            <>
                                <Text className="text-xl font-semibold text-text text-center mb-4">
                                    Are you sure?
                                </Text>
                                <Text className="text-base text-muted text-center mb-8">
                                    This will erase all your check-ins, challenges, and reflections.
                                </Text>
                                <View className="gap-3">
                                    <Button
                                        onPress={handleResetData}
                                        variant="secondary"
                                    >
                                        Yes, reset everything
                                    </Button>
                                    <Button
                                        onPress={() => setShowResetConfirm(false)}
                                        variant="ghost"
                                    >
                                        Cancel
                                    </Button>
                                </View>
                            </>
                        )}
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}
