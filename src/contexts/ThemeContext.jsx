import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check localStorage first, then system preference
    const saved = localStorage.getItem('theme');
    if (saved) {
      return saved === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    // Save to localStorage
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    
    // Update document class for global styling
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const theme = {
    isDarkMode,
    toggleTheme,
    colors: {
      // Light mode colors
      light: {
        primary: '#2563eb',
        secondary: '#7c3aed',
        accent: '#06b6d4',
        background: '#ffffff',
        surface: '#f8fafc',
        text: '#1e293b',
        textSecondary: '#64748b',
        border: '#e2e8f0',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444'
      },
      // Dark mode colors - blue-focused futuristic palette
      dark: {
        primary: '#3b82f6',
        secondary: '#6366f1',
        accent: '#06d6a0',
        background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #3b82f6 100%)',
        surface: 'rgba(59, 130, 246, 0.15)',
        surfaceHover: 'rgba(59, 130, 246, 0.25)',
        textPrimary: '#f1f5f9',
        textSecondary: '#cbd5e1',
        textAccent: '#06d6a0',
        border: 'rgba(147, 197, 253, 0.3)',
        borderHover: 'rgba(147, 197, 253, 0.5)',
        success: '#22c55e',
        warning: '#fbbf24',
        error: '#f87171',
        // Blue-focused futuristic gradients
        gradient: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #60a5fa 100%)',
        gradientPrimary: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
        gradientSecondary: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
        gradientAccent: 'linear-gradient(135deg, #06d6a0 0%, #3b82f6 50%, #8b5cf6 100%)',
        gradientNeon: 'linear-gradient(135deg, #3b82f6 0%, #06d6a0 100%)',
        // Blue-focused glow effects
        glow: 'rgba(59, 130, 246, 0.4)',
        glowHover: 'rgba(59, 130, 246, 0.6)',
        glowBlue: '0 0 20px rgba(59, 130, 246, 0.6)',
        glowPurple: '0 0 20px rgba(99, 102, 241, 0.5)',
        glowCyan: '0 0 20px rgba(6, 182, 212, 0.5)',
        // Blue-tinted glass morphism
        glassmorphism: 'rgba(59, 130, 246, 0.15)',
        glassmorphismBorder: 'rgba(147, 197, 253, 0.3)',
        glass: 'rgba(59, 130, 246, 0.08)',
        glassBorder: 'rgba(59, 130, 246, 0.15)'
      }
    },
    animations: {
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      transitionSlow: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)'
    }
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};