import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { useTheme } from '../contexts/ThemeContext';
import DarkModeToggle from './DarkModeToggle';

const Navigation = () => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isDarkMode, colors } = useTheme();

  const isActive = (path) => location.pathname === path;
  const isServicesActive = () => location.pathname.startsWith('/services');

  const services = [
    { name: 'Organisational & Personal Development', path: '/services/organisational-development' },
    { name: 'Team Building Development & Facilitation', path: '/services/team-building' },
    { name: 'Strategy Implementation', path: '/services/strategy-implementation' },
    { name: 'Events Management', path: '/services/events-management' }
  ];

  return (
    <nav 
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: isDarkMode 
          ? 'linear-gradient(135deg, rgba(30, 58, 138, 0.95) 0%, rgba(37, 99, 235, 0.95) 100%)'
          : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${isDarkMode ? colors.dark.glassBorder : colors.light.border}`,
        boxShadow: isDarkMode 
          ? '0 8px 32px rgba(0, 0, 0, 0.3)'
          : '0 8px 32px rgba(0, 0, 0, 0.1)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 group">
              <span 
                className="text-2xl font-bold transition-all duration-300 group-hover:scale-105"
                style={{
                  background: isDarkMode 
                    ? colors.dark.gradientPrimary
                    : colors.light.primary,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: isDarkMode ? 'transparent' : colors.light.background,
                  filter: isDarkMode ? 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.5))' : 'none'
                }}
              >
                AIPD
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <DarkModeToggle />
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group`}
              style={{
                color: isActive('/') 
                  ? (isDarkMode ? colors.dark.accent : colors.light.primary)
                  : (isDarkMode ? colors.dark.text : colors.light.text),
                background: isActive('/') 
                  ? (isDarkMode ? colors.dark.glass : colors.light.surface)
                  : 'transparent'
              }}
              onMouseEnter={(e) => {
                if (!isActive('/')) {
                  e.target.style.background = isDarkMode ? colors.dark.glass : colors.light.surface;
                  e.target.style.transform = 'translateY(-1px)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive('/')) {
                  e.target.style.background = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                }
              }}
            >
              Home
              {isActive('/') && (
                <div 
                  className="absolute bottom-0 left-0 w-full h-0.5 rounded-full"
                  style={{
                    background: isDarkMode ? colors.dark.gradientAccent : colors.light.primary
                  }}
                />
              )}
            </Link>

            <Link
              to="/about"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group`}
              style={{
                color: isActive('/about') 
                  ? (isDarkMode ? colors.dark.accent : colors.light.primary)
                  : (isDarkMode ? colors.dark.text : colors.light.text),
                background: isActive('/about') 
                  ? (isDarkMode ? colors.dark.glass : colors.light.surface)
                  : 'transparent'
              }}
              onMouseEnter={(e) => {
                if (!isActive('/about')) {
                  e.target.style.background = isDarkMode ? colors.dark.glass : colors.light.surface;
                  e.target.style.transform = 'translateY(-1px)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive('/about')) {
                  e.target.style.background = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                }
              }}
            >
              About Us
              {isActive('/about') && (
                <div 
                  className="absolute bottom-0 left-0 w-full h-0.5 rounded-full"
                  style={{
                    background: isDarkMode ? colors.dark.gradientAccent : colors.light.primary
                  }}
                />
              )}
            </Link>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group`}
                style={{
                  color: isServicesActive() 
                    ? (isDarkMode ? colors.dark.accent : colors.light.primary)
                    : (isDarkMode ? colors.dark.text : colors.light.text),
                  background: isServicesActive() 
                    ? (isDarkMode ? colors.dark.glass : colors.light.surface)
                    : 'transparent'
                }}
                onMouseEnter={(e) => {
                  if (!isServicesActive()) {
                    e.target.style.background = isDarkMode ? colors.dark.glass : colors.light.surface;
                    e.target.style.transform = 'translateY(-1px)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isServicesActive()) {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                  }
                }}
              >
                Our Services
                <ChevronDownIcon className={`ml-1 h-4 w-4 transition-transform duration-300 ${
                  isServicesOpen ? 'rotate-180' : ''
                }`} />
                {isServicesActive() && (
                  <div 
                    className="absolute bottom-0 left-0 w-full h-0.5 rounded-full"
                    style={{
                      background: isDarkMode ? colors.dark.gradientAccent : colors.light.primary
                    }}
                  />
                )}
              </button>

              {isServicesOpen && (
                <div 
                  className="absolute top-full left-0 mt-1 w-80 rounded-xl shadow-2xl ring-1 transition-all duration-300 transform origin-top scale-100 z-50"
                  style={{
                    background: isDarkMode 
                      ? 'linear-gradient(135deg, rgba(30, 58, 138, 0.98) 0%, rgba(37, 99, 235, 0.98) 100%)'
                      : 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${isDarkMode ? colors.dark.glassBorder : colors.light.border}`,
                    boxShadow: isDarkMode 
                      ? '0 20px 40px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.05)'
                      : '0 20px 40px rgba(0, 0, 0, 0.15)'
                  }}
                >
                  <div className="py-2">
                    <Link
                      to="/services"
                      className="block px-4 py-3 text-sm font-medium transition-all duration-200 relative group"
                      style={{
                        color: isDarkMode ? colors.dark.text : colors.light.text
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = isDarkMode ? colors.dark.glass : colors.light.surface;
                        e.target.style.paddingLeft = '20px';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'transparent';
                        e.target.style.paddingLeft = '16px';
                      }}
                      onClick={() => setIsServicesOpen(false)}
                    >
                      <div className="flex items-center">
                        <div 
                          className="w-1 h-1 rounded-full mr-3 transition-all duration-200"
                          style={{
                            background: isDarkMode ? colors.dark.accent : colors.light.primary
                          }}
                        />
                        All Services
                      </div>
                    </Link>
                    <hr 
                      className="my-1" 
                      style={{
                        borderColor: isDarkMode ? colors.dark.glassBorder : colors.light.border
                      }}
                    />
                    {services.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="block px-4 py-3 text-sm transition-all duration-200 relative group"
                        style={{
                          color: isDarkMode ? colors.dark.text : colors.light.text
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = isDarkMode ? colors.dark.glass : colors.light.surface;
                          e.target.style.paddingLeft = '20px';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = 'transparent';
                          e.target.style.paddingLeft = '16px';
                        }}
                        onClick={() => setIsServicesOpen(false)}
                      >
                        <div className="flex items-center">
                          <div 
                            className="w-1 h-1 rounded-full mr-3 transition-all duration-200"
                            style={{
                              background: isDarkMode ? colors.dark.accent : colors.light.primary
                            }}
                          />
                          {service.name}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/impact"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group`}
              style={{
                color: isActive('/impact') 
                  ? (isDarkMode ? colors.dark.accent : colors.light.primary)
                  : (isDarkMode ? colors.dark.text : colors.light.text),
                background: isActive('/impact') 
                  ? (isDarkMode ? colors.dark.glass : colors.light.surface)
                  : 'transparent'
              }}
              onMouseEnter={(e) => {
                if (!isActive('/impact')) {
                  e.target.style.background = isDarkMode ? colors.dark.glass : colors.light.surface;
                  e.target.style.transform = 'translateY(-1px)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive('/impact')) {
                  e.target.style.background = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                }
              }}
            >
              Our Impact
              {isActive('/impact') && (
                <div 
                  className="absolute bottom-0 left-0 w-full h-0.5 rounded-full"
                  style={{
                    background: isDarkMode ? colors.dark.gradientAccent : colors.light.primary
                  }}
                />
              )}
            </Link>

            <Link
              to="/contact"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 relative group`}
              style={{
                background: isDarkMode ? colors.dark.gradientPrimary : colors.light.primary,
                color: isDarkMode ? colors.dark.text : colors.light.background,
                boxShadow: isDarkMode ? colors.dark.glowBlue : '0 4px 12px rgba(37, 99, 235, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px) scale(1.05)';
                e.target.style.boxShadow = isDarkMode 
                  ? '0 8px 25px rgba(59, 130, 246, 0.4)'
                  : '0 8px 25px rgba(37, 99, 235, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = isDarkMode ? colors.dark.glowBlue : '0 4px 12px rgba(37, 99, 235, 0.3)';
              }}
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <DarkModeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="ml-2"
              style={{
                color: isDarkMode ? colors.dark.text : colors.light.text
              }}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div 
              className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t"
              style={{
                background: isDarkMode ? colors.dark.background : colors.light.background,
                borderColor: isDarkMode ? colors.dark.glassBorder : colors.light.border
              }}
            >
              <Link
                to="/"
                className="block px-3 py-2 rounded-md text-base font-medium transition-all duration-200"
                style={{
                  color: isActive('/') 
                    ? (isDarkMode ? colors.dark.accent : colors.light.primary)
                    : (isDarkMode ? colors.dark.text : colors.light.text),
                  background: isActive('/') 
                    ? (isDarkMode ? colors.dark.glass : colors.light.surface)
                    : 'transparent'
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className="block px-3 py-2 rounded-md text-base font-medium transition-all duration-200"
                style={{
                  color: isActive('/about') 
                    ? (isDarkMode ? colors.dark.accent : colors.light.primary)
                    : (isDarkMode ? colors.dark.text : colors.light.text),
                  background: isActive('/about') 
                    ? (isDarkMode ? colors.dark.glass : colors.light.surface)
                    : 'transparent'
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                to="/services"
                className="block px-3 py-2 rounded-md text-base font-medium transition-all duration-200"
                style={{
                  color: isServicesActive() 
                    ? (isDarkMode ? colors.dark.accent : colors.light.primary)
                    : (isDarkMode ? colors.dark.text : colors.light.text),
                  background: isServicesActive() 
                    ? (isDarkMode ? colors.dark.glass : colors.light.surface)
                    : 'transparent'
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Our Services
              </Link>
              {services.map((service) => (
                <Link
                  key={service.path}
                  to={service.path}
                  className="block px-6 py-2 rounded-md text-sm transition-all duration-200"
                  style={{
                    color: isDarkMode ? colors.dark.textSecondary : colors.light.textSecondary
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {service.name}
                </Link>
              ))}
              <Link
                to="/impact"
                className="block px-3 py-2 rounded-md text-base font-medium transition-all duration-200"
                style={{
                  color: isActive('/impact') 
                    ? (isDarkMode ? colors.dark.accent : colors.light.primary)
                    : (isDarkMode ? colors.dark.text : colors.light.text),
                  background: isActive('/impact') 
                    ? (isDarkMode ? colors.dark.glass : colors.light.surface)
                    : 'transparent'
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Our Impact
              </Link>
              <Link
                to="/contact"
                className="block px-3 py-2 rounded-md text-base font-medium transition-all duration-200"
                style={{
                  color: isActive('/contact') 
                    ? (isDarkMode ? colors.dark.accent : colors.light.primary)
                    : (isDarkMode ? colors.dark.text : colors.light.text),
                  background: isActive('/contact') 
                    ? (isDarkMode ? colors.dark.glass : colors.light.surface)
                    : 'transparent'
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Overlay for closing dropdown */}
      {isServicesOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsServicesOpen(false)}
        />
      )}
    </nav>
  );
};

export default Navigation;