export const lightTheme = {
    name: 'light',
    colors: {
        bg: '#FAFAFA',
        bgSecondary: '#F0F0F3',
        bgTertiary: '#E8E8EC',
        surface: '#FFFFFF',
        surfaceHover: 'rgba(255,255,255,0.9)',
        text: '#0B0B15',
        textSecondary: '#242438',
        textMuted: '#5A5A72',
        accent: '#10B981',
        accentDark: '#059669',
        accentLight: '#34D399',
        accentGlow: 'rgba(16, 185, 129, 0.25)',
        gradient: 'linear-gradient(135deg, #10B981 0%, #0EA5E9 50%, #6366F1 100%)',
        gradientSubtle: 'linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(14,165,233,0.08) 100%)',
        gradientText: 'linear-gradient(135deg, #10B981 0%, #0EA5E9 100%)',
        border: 'rgba(26, 26, 46, 0.08)',
        borderHover: 'rgba(16, 185, 129, 0.3)',
        shadow: '0 4px 24px rgba(26, 26, 46, 0.06)',
        shadowLg: '0 12px 48px rgba(26, 26, 46, 0.1)',
        glass: 'rgba(255, 255, 255, 0.7)',
        glassBorder: 'rgba(255, 255, 255, 0.4)',
        overlay: 'rgba(26, 26, 46, 0.5)',
        navBg: 'rgba(250, 250, 250, 0.8)',
        cardBg: '#FFFFFF',
        inputBg: '#F5F5F8',
        success: '#10B981',
        error: '#EF4444',
        particle: '#10B981',
    },
    fonts: {
        heading: "'Outfit', sans-serif",
        body: "'Plus Jakarta Sans', sans-serif",
        mono: "'JetBrains Mono', monospace",
    },
    fontSizes: {
        xs: '0.75rem',
        sm: '0.875rem',
        md: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
        '5xl': '3.5rem',
        '6xl': '4.5rem',
        hero: 'clamp(2.5rem, 6vw, 5.5rem)',
    },
    spacing: {
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
        '2xl': '3rem',
        '3xl': '4rem',
        '4xl': '6rem',
        section: 'clamp(4rem, 10vh, 8rem)',
    },
    radii: {
        sm: '0.375rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.5rem',
        full: '9999px',
    },
    transitions: {
        fast: '0.15s ease',
        base: '0.3s ease',
        slow: '0.5s ease',
        spring: '0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
    },
    breakpoints: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
    },
};

export const darkTheme = {
    ...lightTheme,
    name: 'dark',
    colors: {
        ...lightTheme.colors,
        bg: '#09090b',                     // Black
        bgSecondary: '#030712',            // Deep Navy
        bgTertiary: '#0f111a',             // Soft Deep Navy
        surface: '#0f1322',                // Slightly lighter Deep Navy for surfaces
        surfaceHover: 'rgba(24, 30, 56, 0.9)',
        text: '#f4f4f5',                   // Zinc 100
        textSecondary: '#a1a1aa',          // Zinc 400
        textMuted: '#71717a',              // Zinc 500
        accent: '#8b5cf6',                 // Violet Glow
        accentDark: '#1e3a8a',             // Blue Accent
        accentLight: '#d946ef',            // Magenta Accent
        accentGlow: 'rgba(139, 92, 246, 0.25)',  // Violet glow opacity
        gradient: 'linear-gradient(135deg, #1e3a8a 0%, #8b5cf6 50%, #d946ef 100%)', // Blue to Violet to Magenta
        gradientSubtle: 'linear-gradient(135deg, rgba(30,58,138,0.08) 0%, rgba(139,92,246,0.08) 100%)',
        gradientText: 'linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)', // Violet to Magenta
        border: 'rgba(255, 255, 255, 0.08)',
        borderHover: 'rgba(139, 92, 246, 0.4)',
        shadow: '0 4px 24px rgba(0, 0, 0, 0.5)',
        shadowLg: '0 12px 48px rgba(0, 0, 0, 0.7)',
        glass: 'rgba(3, 7, 18, 0.65)',     // Deep Navy glassmorphism
        glassBorder: 'rgba(139, 92, 246, 0.15)', // Violet glow border
        overlay: 'rgba(9, 9, 11, 0.85)',
        navBg: 'rgba(9, 9, 11, 0.85)',      // Black nav
        cardBg: '#030712',                  // Deep Navy card
        inputBg: '#030712',
        success: '#10b981',
        error: '#ef4444',
        particle: '#8b5cf6',                // Violet particles
    },
};
