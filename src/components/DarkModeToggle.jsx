import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const DarkModeToggle = ({ className = '' }) => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`relative inline-flex items-center justify-center w-14 h-8 rounded-full transition-all duration-500 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 group ${className}`}
      style={{
        background: isDarkMode 
          ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          : 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        boxShadow: isDarkMode 
          ? '0 4px 15px rgba(102, 126, 234, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
          : '0 4px 15px rgba(252, 182, 159, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
        focusRingColor: isDarkMode ? '#667eea' : '#fcb69f'
      }}
      aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
    >
      {/* Toggle Circle */}
      <div
        className={`absolute top-1 left-1 w-6 h-6 rounded-full transition-all duration-500 ease-in-out transform flex items-center justify-center ${
          isDarkMode ? 'translate-x-6' : 'translate-x-0'
        }`}
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          boxShadow: isDarkMode 
            ? '0 2px 8px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1)'
            : '0 2px 8px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05)'
        }}
      >
        {/* Sun Icon */}
        <svg
          className={`w-3 h-3 transition-all duration-300 ${isDarkMode ? 'opacity-0 rotate-180 scale-0' : 'opacity-100 rotate-0 scale-100'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          style={{ color: '#f59e0b' }}
        >
          <path
            fillRule="evenodd"
            d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
            clipRule="evenodd"
          />
        </svg>
        
        {/* Moon Icon */}
        <svg
          className={`absolute w-3 h-3 transition-all duration-300 ${isDarkMode ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-180 scale-0'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          style={{ color: '#e2e8f0' }}
        >
          <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
        </svg>
      </div>
      
      {/* Background Stars (Dark Mode) */}
      {isDarkMode && (
        <div className="absolute inset-0 rounded-full overflow-hidden">
          <div className="absolute top-2 left-3 w-0.5 h-0.5 bg-white rounded-full opacity-60 animate-pulse" />
          <div className="absolute top-3 right-4 w-0.5 h-0.5 bg-white rounded-full opacity-40 animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute bottom-2 left-4 w-0.5 h-0.5 bg-white rounded-full opacity-50 animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
      )}
      
      {/* Background Rays (Light Mode) */}
      {!isDarkMode && (
        <div className="absolute inset-0 rounded-full overflow-hidden">
          <div className="absolute top-1 left-1/2 w-px h-2 bg-yellow-300 opacity-30 transform -translate-x-1/2" />
          <div className="absolute bottom-1 left-1/2 w-px h-2 bg-yellow-300 opacity-30 transform -translate-x-1/2" />
          <div className="absolute left-1 top-1/2 w-2 h-px bg-yellow-300 opacity-30 transform -translate-y-1/2" />
          <div className="absolute right-1 top-1/2 w-2 h-px bg-yellow-300 opacity-30 transform -translate-y-1/2" />
        </div>
      )}
      
      {/* Hover Glow Effect */}
      <div 
        className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        style={{
          background: isDarkMode 
            ? 'radial-gradient(circle, rgba(102, 126, 234, 0.3) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(252, 182, 159, 0.3) 0%, transparent 70%)'
        }}
      />
    </button>
  );
};

export default DarkModeToggle;