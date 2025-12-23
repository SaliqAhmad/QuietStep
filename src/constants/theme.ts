// Theme constants for QuietStep - calm, soft, emotionally safe

export const colors = {
    background: '#FAFBFC',
    surface: '#FFFFFF',
    primary: '#7C9A92',
    secondary: '#B8C9C3',
    accent: '#6B8F85',
    text: '#3A4A45',
    muted: '#8B9A95',
    success: '#A8C5B5',
    warning: '#E8D5B5',
    border: '#E5EBE8',
    // Feeling colors
    calm: '#A8C5B5',
    nervous: '#E8D5B5',
    anxious: '#D4A5A5',
    better: '#A8C5B5',
    same: '#B8C9C3',
    worse: '#D4A5A5',
};

export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const borderRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
};

export const typography = {
    heading: {
        fontSize: 28,
        fontWeight: '600' as const,
        lineHeight: 36,
    },
    subheading: {
        fontSize: 20,
        fontWeight: '500' as const,
        lineHeight: 28,
    },
    body: {
        fontSize: 16,
        fontWeight: '400' as const,
        lineHeight: 24,
    },
    caption: {
        fontSize: 14,
        fontWeight: '400' as const,
        lineHeight: 20,
    },
};
