// Calm, gentle button component
import React from 'react';
import { TouchableOpacity, Text, View, ActivityIndicator } from 'react-native';

interface ButtonProps {
    onPress: () => void;
    children: string;
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    loading?: boolean;
    fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    onPress,
    children,
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    fullWidth = true,
}) => {
    const baseStyles = 'rounded-2xl items-center justify-center';

    const variantStyles = {
        primary: 'bg-primary',
        secondary: 'bg-secondary',
        ghost: 'bg-transparent border border-border',
    };

    const sizeStyles = {
        sm: 'py-3 px-5',
        md: 'py-4 px-6',
        lg: 'py-5 px-8',
    };

    const textVariantStyles = {
        primary: 'text-white',
        secondary: 'text-text',
        ghost: 'text-text',
    };

    const textSizeStyles = {
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg',
    };

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled || loading}
            className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled ? 'opacity-50' : 'opacity-100'}
      `}
            activeOpacity={0.8}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'primary' ? '#FFFFFF' : '#3A4A45'} />
            ) : (
                <Text
                    className={`
            font-medium
            ${textVariantStyles[variant]}
            ${textSizeStyles[size]}
          `}
                >
                    {children}
                </Text>
            )}
        </TouchableOpacity>
    );
};
