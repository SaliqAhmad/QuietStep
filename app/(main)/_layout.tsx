// Main tab layout for authenticated flow
import React from 'react';
import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { Home, BarChart2 } from 'lucide-react-native';

export default function MainLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#FFFFFF',
                    borderTopColor: '#E5EBE8',
                    paddingTop: 8,
                    paddingBottom: 8,
                    height: 64,
                },
                tabBarActiveTintColor: '#7C9A92',
                tabBarInactiveTintColor: '#8B9A95',
                tabBarShowLabel: true,
                tabBarLabelStyle: {
                    fontSize: 12,
                    marginTop: 4,
                },
            }}
        >
            <Tabs.Screen
                name="home"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <Home size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="progress"
                options={{
                    title: 'Progress',
                    tabBarIcon: ({ color, size }) => (
                        <BarChart2 size={size} color={color} />
                    ),
                }}
            />
            {/* Hidden screens - part of the flow but not in tabs */}
            <Tabs.Screen
                name="situation"
                options={{
                    href: null,
                }}
            />
            <Tabs.Screen
                name="challenge"
                options={{
                    href: null,
                }}
            />
            <Tabs.Screen
                name="reflection"
                options={{
                    href: null,
                }}
            />
            <Tabs.Screen
                name="support"
                options={{
                    href: null,
                }}
            />
            <Tabs.Screen
                name="reassurance"
                options={{
                    href: null,
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    href: null,
                }}
            />
        </Tabs>
    );
}
