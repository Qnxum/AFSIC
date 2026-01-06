import React, { useState } from 'react';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  MapPinIcon,
  ArrowTopRightOnSquareIcon
} from '@heroicons/react/24/outline';
import { useTheme } from '../contexts/ThemeContext';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const { isDarkMode, colors } = useTheme();

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Our Services', href: '/services' },
    { name: 'Our Impact', href: '/impact' },
    { name: 'Contact Us', href: '/contact' }
  ];

  const services = [
    { name: 'Organisational Development', href: '/services/organisational-development' },
    { name: 'Team Building', href: '/services/team-building' },
    { name: 'Strategy Implementation', href: '/services/strategy-implementation' },
    { name: 'Events Management', href: '/services/events-management' }
  ];

  const socialLinks = [
    {
      name: 'LinkedIn',
      href: '#',
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    },
    {
      name: 'Twitter',
      href: '#',
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      )
    },
    {
      name: 'Facebook',
      href: '#',
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      href: '#',
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323C5.902 8.198 7.053 7.708 8.35 7.708s2.448.49 3.323 1.297c.897.875 1.387 2.026 1.387 3.323s-.49 2.448-1.297 3.323c-.875.897-2.026 1.387-3.323 1.387zm7.718 0c-1.297 0-2.448-.49-3.323-1.297-.897-.875-1.387-2.026-1.387-3.323s.49-2.448 1.297-3.323c.875-.897 2.026-1.387 3.323-1.387s2.448.49 3.323 1.297c.897.875 1.387 2.026 1.387 3.323s-.49 2.448-1.297 3.323c-.875.897-2.026 1.387-3.323 1.387z"/>
        </svg>
      )
    }
  ];

  return (
    <footer 
      className="text-white relative overflow-hidden"
      style={{
        background: isDarkMode 
          ? 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)'
          : 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-10 animate-pulse"
          style={{
            background: isDarkMode 
              ? 'radial-gradient(circle, #4facfe 0%, transparent 70%)'
              : 'radial-gradient(circle, #60a5fa 0%, transparent 70%)'
          }}
        />
        <div 
          className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full opacity-10 float"
          style={{
            background: isDarkMode 
              ? 'radial-gradient(circle, #06d6a0 0%, transparent 70%)'
              : 'radial-gradient(circle, #34d399 0%, transparent 70%)'
          }}
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 
                className="text-2xl font-bold mb-2"
                style={{
                  background: isDarkMode 
                    ? colors.dark.gradientAccent
                    : 'linear-gradient(135deg, #60a5fa 0%, #34d399 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: isDarkMode ? 'drop-shadow(0 0 8px rgba(6, 214, 160, 0.5))' : 'none'
                }}
              >
                AIPD
              </h3>
              <p 
                className="text-sm"
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#cbd5e1'
                }}
              >
                African Institute of People Development
              </p>
            </div>
            <p 
              className="mb-6 leading-relaxed"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#cbd5e1'
              }}
            >
              Thought Leaders in Human Capital Consultancy. We believe that people are the greatest asset of any organization.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center group cursor-pointer">
                <PhoneIcon 
                  className="h-5 w-5 mr-3 flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{
                    color: isDarkMode ? colors.dark.accent : '#60a5fa'
                  }}
                />
                <span 
                  className="group-hover:text-white transition-colors duration-300"
                  style={{
                    color: isDarkMode ? colors.dark.textSecondary : '#cbd5e1'
                  }}
                >
                  +267 123 4567
                </span>
              </div>
              <div className="flex items-center group cursor-pointer">
                <EnvelopeIcon 
                  className="h-5 w-5 mr-3 flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{
                    color: isDarkMode ? colors.dark.accent : '#60a5fa'
                  }}
                />
                <span 
                  className="group-hover:text-white transition-colors duration-300"
                  style={{
                    color: isDarkMode ? colors.dark.textSecondary : '#cbd5e1'
                  }}
                >
                  info@aipd.co.bw
                </span>
              </div>
              <div className="flex items-start group cursor-pointer">
                <MapPinIcon 
                  className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5 transition-all duration-300 group-hover:scale-110"
                  style={{
                    color: isDarkMode ? colors.dark.accent : '#60a5fa'
                  }}
                />
                <span 
                  className="group-hover:text-white transition-colors duration-300"
                  style={{
                    color: isDarkMode ? colors.dark.textSecondary : '#cbd5e1'
                  }}
                >
                  Plot 123, Independence Avenue<br />
                  Gaborone, Botswana
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 
              className="text-lg font-semibold mb-6"
              style={{
                color: isDarkMode ? colors.dark.textPrimary : '#ffffff'
              }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="group flex items-center space-x-2 transition-all duration-300 hover:translate-x-1"
                    style={{
                      color: isDarkMode ? colors.dark.textSecondary : '#cbd5e1'
                    }}
                  >
                    <div 
                      className="w-1.5 h-1.5 rounded-full transition-all duration-300 group-hover:scale-150"
                      style={{
                        background: isDarkMode ? colors.dark.accent : '#60a5fa'
                      }}
                    />
                    <span className="group-hover:text-white transition-colors duration-300">
                      {link.name}
                    </span>
                    <ArrowTopRightOnSquareIcon className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 
              className="text-lg font-semibold mb-6"
              style={{
                color: isDarkMode ? colors.dark.textPrimary : '#ffffff'
              }}
            >
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="group flex items-center space-x-2 transition-all duration-300 hover:translate-x-1"
                    style={{
                      color: isDarkMode ? colors.dark.textSecondary : '#cbd5e1'
                    }}
                  >
                    <div 
                      className="w-1.5 h-1.5 rounded-full transition-all duration-300 group-hover:scale-150"
                      style={{
                        background: isDarkMode ? colors.dark.accent : '#60a5fa'
                      }}
                    />
                    <span className="group-hover:text-white transition-colors duration-300">
                      {service.name}
                    </span>
                    <ArrowTopRightOnSquareIcon className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Us */}
          <div>
            <h4 
              className="text-lg font-semibold mb-6"
              style={{
                color: isDarkMode ? colors.dark.textPrimary : '#ffffff'
              }}
            >
              Connect With Us
            </h4>
            <p 
              className="mb-6"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#cbd5e1'
              }}
            >
              Follow us on social media for the latest updates and insights.
            </p>
            
            {/* Social Media Links */}
            <div className="flex space-x-4 mb-8">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="group p-3 rounded-lg transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                  style={{
                    background: isDarkMode 
                      ? 'rgba(15, 23, 42, 0.6)'
                      : 'rgba(30, 41, 59, 0.6)',
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${isDarkMode ? 'rgba(6, 214, 160, 0.2)' : 'rgba(96, 165, 250, 0.2)'}`,
                    boxShadow: isDarkMode 
                      ? '0 4px 15px rgba(6, 214, 160, 0.1)'
                      : '0 4px 15px rgba(96, 165, 250, 0.1)',
                    color: isDarkMode ? colors.dark.textSecondary : '#cbd5e1'
                  }}
                  aria-label={`Follow us on ${social.name}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div>
              <h5 className="text-sm font-semibold text-white mb-3">
                Stay Updated
              </h5>
              <p className="text-gray-300 text-sm mb-4">
                Subscribe to our newsletter for insights and updates.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300"
                  style={{
                    background: isDarkMode 
                      ? 'rgba(15, 23, 42, 0.8)'
                      : 'rgba(30, 41, 59, 0.8)',
                    border: `1px solid ${isDarkMode ? 'rgba(6, 214, 160, 0.3)' : 'rgba(96, 165, 250, 0.3)'}`,
                    backdropFilter: 'blur(10px)',
                    focusRingColor: isDarkMode ? colors.dark.accent : '#60a5fa'
                  }}
                />
                <button 
                  type="submit"
                  className="px-4 py-2 rounded-r-lg transition-all duration-300 hover:scale-105 active:scale-95"
                  style={{
                    background: isDarkMode 
                      ? colors.dark.gradientAccent
                      : 'linear-gradient(135deg, #60a5fa 0%, #34d399 100%)',
                    boxShadow: isDarkMode 
                      ? '0 4px 15px rgba(6, 214, 160, 0.3)'
                      : '0 4px 15px rgba(96, 165, 250, 0.3)'
                  }}
                >
                  <ArrowTopRightOnSquareIcon className="h-5 w-5" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div 
          className="mt-12 pt-8 relative"
          style={{
            borderTop: `1px solid ${isDarkMode ? 'rgba(6, 214, 160, 0.2)' : 'rgba(96, 165, 250, 0.2)'}`
          }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div 
              className="text-sm mb-4 md:mb-0 flex items-center space-x-2"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#94a3b8'
              }}
            >
              <span>© {currentYear} African Institute of People Development.</span>
              <span className="hidden md:inline">•</span>
              <span>All Rights Reserved.</span>
            </div>
            
            <div className="flex space-x-6 text-sm">
              <a 
                href="#" 
                className="transition-all duration-300 hover:scale-105 relative group"
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#94a3b8'
                }}
              >
                <span className="group-hover:text-white transition-colors duration-300">Privacy Policy</span>
                <div 
                  className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300"
                  style={{
                    background: isDarkMode ? colors.dark.accent : '#60a5fa'
                  }}
                />
              </a>
              <a 
                href="#" 
                className="transition-all duration-300 hover:scale-105 relative group"
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#94a3b8'
                }}
              >
                <span className="group-hover:text-white transition-colors duration-300">Terms of Service</span>
                <div 
                  className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300"
                  style={{
                    background: isDarkMode ? colors.dark.accent : '#60a5fa'
                  }}
                />
              </a>
              <a 
                href="#" 
                className="transition-all duration-300 hover:scale-105 relative group"
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#94a3b8'
                }}
              >
                <span className="group-hover:text-white transition-colors duration-300">Cookie Policy</span>
                <div 
                  className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300"
                  style={{
                    background: isDarkMode ? colors.dark.accent : '#60a5fa'
                  }}
                />
              </a>
            </div>
          </div>
          
          {/* Additional Info */}
          <div 
            className="mt-6 pt-6 text-center"
            style={{
              borderTop: `1px solid ${isDarkMode ? 'rgba(6, 214, 160, 0.1)' : 'rgba(96, 165, 250, 0.1)'}`
            }}
          >
            <p 
              className="text-sm"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#94a3b8'
              }}
            >
              Transforming organizations across Africa through innovative human capital solutions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;