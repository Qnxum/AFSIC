import React from 'react';
import { UserIcon, LightBulbIcon, HeartIcon, GlobeAltIcon } from '@heroicons/react/24/outline';
import { useTheme } from '../contexts/ThemeContext';

const About = () => {
  const { isDarkMode, colors } = useTheme();

  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      style={{
        background: isDarkMode 
          ? 'linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #3b82f6 100%)'
          : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute top-20 right-20 w-64 h-64 rounded-full opacity-20 animate-pulse"
          style={{
            background: isDarkMode 
              ? 'radial-gradient(circle, #3b82f6 0%, transparent 70%)'
              : 'radial-gradient(circle, #60a5fa 0%, transparent 70%)'
          }}
        />
        <div 
          className="absolute bottom-20 left-20 w-48 h-48 rounded-full opacity-15 float"
          style={{
            background: isDarkMode 
              ? 'radial-gradient(circle, #06b6d4 0%, transparent 70%)'
              : 'radial-gradient(circle, #34d399 0%, transparent 70%)'
          }}
        />
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 animate-spin"
          style={{
            background: isDarkMode 
              ? 'conic-gradient(from 0deg, #3b82f6, #06b6d4, #3b82f6)'
              : 'conic-gradient(from 0deg, #60a5fa, #34d399, #60a5fa)',
            animationDuration: '20s'
          }}
        />
      </div>
      {/* Hero Section */}
      <section 
        className="text-white py-20 relative"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, rgba(37, 99, 235, 0.9) 0%, rgba(59, 130, 246, 0.9) 100%)'
            : 'linear-gradient(135deg, rgba(59, 130, 246, 0.9) 0%, rgba(147, 51, 234, 0.9) 100%)'
        }}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 
              className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in"
              style={{
                background: isDarkMode 
                  ? colors.dark.gradientAccent
                  : 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: isDarkMode ? '0 0 30px rgba(6, 214, 160, 0.5)' : '0 0 30px rgba(255, 255, 255, 0.3)'
              }}
            >
              About AIPD
            </h1>
            <p 
              className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#e0e7ff'
              }}
            >
              Transforming Africa through exceptional human capital development
            </p>
          </div>
        </div>
      </section>

      {/* Our Philosophy Section */}
      <section 
        className="py-20 relative"
        style={{
          background: isDarkMode 
            ? 'rgba(30, 58, 138, 0.6)'
            : 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)'
        }}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl font-bold mb-8"
              style={{
                background: isDarkMode 
                  ? colors.dark.gradientAccent
                  : 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Our Philosophy
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div 
                className="rounded-lg p-8 backdrop-blur-sm"
                style={{
                  background: isDarkMode 
                    ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(6, 182, 212, 0.15) 100%)'
                    : 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
                  border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.3)' : '#bfdbfe'}`,
                  boxShadow: isDarkMode 
                    ? '0 8px 32px rgba(59, 130, 246, 0.2)'
                    : '0 8px 32px rgba(59, 130, 246, 0.1)'
                }}
              >
                <LightBulbIcon 
                  className="h-16 w-16 mb-6" 
                  style={{
                    color: isDarkMode ? colors.dark.accent : '#2563eb'
                  }}
                />
                <p 
                  className="text-lg leading-relaxed mb-6"
                  style={{
                    color: isDarkMode ? colors.dark.textSecondary : '#374151'
                  }}
                >
                  We understand that true transformation happens when people are equipped, inspired, and aligned with purpose. Our philosophy centers on the belief that every individual has untapped potential waiting to be unleashed.
                </p>
                <p 
                  className="text-lg leading-relaxed"
                  style={{
                    color: isDarkMode ? colors.dark.textSecondary : '#374151'
                  }}
                >
                  By combining cutting-edge methodologies with deep cultural understanding, we create sustainable change that resonates across all levels of an organization. We don't just deliver training—we build capabilities, foster innovation, and create lasting impact that drives both personal fulfillment and organizational excellence.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div 
                className="rounded-lg p-6 text-white backdrop-blur-sm"
                style={{
                  background: isDarkMode 
                    ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.9) 0%, rgba(37, 99, 235, 0.95) 100%)'
                    : 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                  boxShadow: '0 8px 25px rgba(59, 130, 246, 0.3)'
                }}
              >
                <HeartIcon className="h-10 w-10 mb-4" />
                <h3 className="text-xl font-semibold mb-2">People-Centered Approach</h3>
                <p className="text-blue-100">
                  We believe people are the greatest asset of any organization and focus on unlocking their full potential.
                </p>
              </div>
              
              <div 
                className="rounded-lg p-6 text-white backdrop-blur-sm"
                style={{
                  background: isDarkMode 
                    ? 'linear-gradient(135deg, rgba(6, 182, 212, 0.8) 0%, rgba(8, 145, 178, 0.9) 100%)'
                    : 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                  boxShadow: '0 8px 25px rgba(6, 182, 212, 0.3)'
                }}
              >
                <GlobeAltIcon className="h-10 w-10 mb-4" />
                <h3 className="text-xl font-semibold mb-2">African Context</h3>
                <p className="text-green-100">
                  Our solutions are designed with deep understanding of African cultures, challenges, and opportunities.
                </p>
              </div>
              
              <div 
                className="rounded-lg p-6 text-white backdrop-blur-sm"
                style={{
                  background: isDarkMode 
                    ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.8) 0%, rgba(147, 51, 234, 0.9) 100%)'
                    : 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
                  boxShadow: '0 8px 25px rgba(147, 51, 234, 0.3)'
                }}
              >
                <LightBulbIcon className="h-10 w-10 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Sustainable Impact</h3>
                <p className="text-purple-100">
                  We create lasting change that drives both personal fulfillment and organizational excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Leadership Section */}
      <section 
        className="py-20 relative"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, rgba(10, 10, 15, 0.8) 0%, rgba(26, 26, 46, 0.8) 100%)'
            : 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)'
        }}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{
                background: isDarkMode 
                  ? colors.dark.gradientAccent
                  : 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Our Leadership
            </h2>
            <p 
              className="text-lg max-w-3xl mx-auto"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#64748b'
              }}
            >
              Meet the visionary leader driving transformation across Africa
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div 
              className="rounded-lg overflow-hidden backdrop-blur-sm"
              style={{
                background: isDarkMode 
                  ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.8) 100%)'
                  : 'rgba(255, 255, 255, 0.9)',
                border: `1px solid ${isDarkMode ? 'rgba(79, 172, 254, 0.2)' : 'rgba(226, 232, 240, 0.8)'}`,
                boxShadow: isDarkMode 
                  ? '0 25px 50px rgba(0, 0, 0, 0.3)'
                  : '0 25px 50px rgba(0, 0, 0, 0.1)'
              }}
            >
              <div className="md:flex">
                {/* Profile Image Placeholder */}
                <div className="md:w-1/3">
                  <div 
                    className="h-64 md:h-full flex items-center justify-center relative overflow-hidden"
                    style={{
                      background: isDarkMode 
                        ? 'linear-gradient(135deg, rgba(79, 172, 254, 0.8) 0%, rgba(6, 214, 160, 0.8) 100%)'
                        : 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
                    }}
                  >
                    <UserIcon className="h-32 w-32 text-white relative z-10" />
                    {/* Animated background elements */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white animate-pulse" />
                      <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full bg-white float" />
                    </div>
                  </div>
                </div>
                
                {/* Profile Content */}
                <div className="md:w-2/3 p-8">
                  <div className="mb-6">
                    <h3 
                      className="text-2xl md:text-3xl font-bold mb-2"
                      style={{
                        color: isDarkMode ? colors.dark.textPrimary : '#1e293b'
                      }}
                    >
                      Thabo Andile Mhlanga
                    </h3>
                    <p 
                      className="text-lg font-semibold"
                      style={{
                        color: isDarkMode ? colors.dark.accent : '#2563eb'
                      }}
                    >
                      Founder & Chief Executive Officer
                    </p>
                  </div>
                  
                  <div 
                    className="space-y-4"
                    style={{
                      color: isDarkMode ? colors.dark.textSecondary : '#374151'
                    }}
                  >
                    <p className="leading-relaxed">
                      Thabo Andile Mhlanga is a visionary leader and thought pioneer in human capital development across Africa. With over two decades of experience in organizational development, strategic consulting, and leadership transformation, he has dedicated his career to unlocking the potential of individuals and organizations throughout the continent.
                    </p>
                    
                    <p className="leading-relaxed">
                      As the founder of AIPD, Thabo brings a unique blend of academic rigor, practical experience, and deep cultural understanding to every engagement. His approach combines cutting-edge international methodologies with indigenous African wisdom, creating solutions that are both globally relevant and locally resonant.
                    </p>
                    
                    <p className="leading-relaxed">
                      Under his leadership, AIPD has become a trusted partner to leading organizations across Africa, from multinational corporations to government institutions and emerging enterprises. Thabo's work has directly impacted thousands of professionals and contributed to the transformation of numerous organizations across various sectors.
                    </p>
                    
                    <p className="leading-relaxed">
                      Beyond his consulting work, Thabo is a sought-after speaker and thought leader, regularly contributing to conferences, workshops, and publications focused on African development, leadership excellence, and human capital optimization. His vision extends beyond individual organizations to encompass the broader goal of building Africa's human capital capacity for sustainable economic growth and social development.
                    </p>
                  </div>
                  
                  <div 
                    className="mt-6 pt-6"
                    style={{
                      borderTop: `1px solid ${isDarkMode ? 'rgba(79, 172, 254, 0.2)' : '#e5e7eb'}`
                    }}
                  >
                    <h4 
                      className="text-lg font-semibold mb-3"
                      style={{
                        color: isDarkMode ? colors.dark.textPrimary : '#1f2937'
                      }}
                    >
                      Areas of Expertise
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Organizational Development',
                        'Leadership Transformation',
                        'Strategic Implementation',
                        'Team Building',
                        'Change Management',
                        'Executive Coaching',
                        'Cultural Intelligence',
                        'African Business Context'
                      ].map((expertise, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm"
                          style={{
                            background: isDarkMode 
                              ? 'rgba(79, 172, 254, 0.2)'
                              : 'rgba(59, 130, 246, 0.1)',
                            color: isDarkMode ? colors.dark.accent : '#1d4ed8',
                            border: `1px solid ${isDarkMode ? 'rgba(79, 172, 254, 0.3)' : 'rgba(59, 130, 246, 0.2)'}`
                          }}
                        >
                          {expertise}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section 
        className="py-20 text-white relative"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.9) 100%)'
            : 'linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%)'
        }}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="text-center md:text-left">
              <h3 
                className="text-2xl md:text-3xl font-bold mb-6"
                style={{
                  background: isDarkMode 
                    ? colors.dark.gradientAccent
                    : 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Our Mission
              </h3>
              <p 
                className="text-lg leading-relaxed"
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#dbeafe'
                }}
              >
                To unlock human potential across Africa by providing world-class consultancy services that transform individuals, teams, and organizations, contributing to sustainable economic growth and social development across the continent.
              </p>
            </div>
            
            <div className="text-center md:text-left">
              <h3 
                className="text-2xl md:text-3xl font-bold mb-6"
                style={{
                  background: isDarkMode 
                    ? colors.dark.gradientAccent
                    : 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Our Vision
              </h3>
              <p 
                className="text-lg leading-relaxed"
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#dbeafe'
                }}
              >
                To be Africa's leading human capital development institute, recognized for creating transformational change that drives organizational excellence and contributes to building a prosperous, sustainable future for the continent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section 
        className="py-16 relative overflow-hidden"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(6, 214, 160, 0.1) 100%)'
            : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)'
        }}
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div 
            className="absolute top-10 right-10 w-32 h-32 rounded-full opacity-20 animate-pulse"
            style={{
              background: isDarkMode 
                ? 'radial-gradient(circle, #4facfe 0%, transparent 70%)'
                : 'radial-gradient(circle, #ffffff 0%, transparent 70%)'
            }}
          />
          <div 
            className="absolute bottom-10 left-10 w-24 h-24 rounded-full opacity-20 float"
            style={{
              background: isDarkMode 
                ? 'radial-gradient(circle, #06d6a0 0%, transparent 70%)'
                : 'radial-gradient(circle, #ffffff 0%, transparent 70%)'
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold mb-6"
            style={{
              background: isDarkMode 
                ? colors.dark.gradientAccent
                : 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: isDarkMode ? '0 0 30px rgba(6, 214, 160, 0.5)' : '0 0 30px rgba(255, 255, 255, 0.3)'
            }}
          >
            Ready to Transform Your Organization?
          </h2>
          <p 
            className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed"
            style={{
              color: isDarkMode ? colors.dark.textSecondary : '#e0e7ff'
            }}
          >
            Let's work together to unlock your organization's potential and create lasting impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              className="px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 active:scale-95 group"
              style={{
                background: isDarkMode 
                  ? colors.dark.gradientAccent
                  : 'rgba(255, 255, 255, 0.9)',
                color: isDarkMode ? '#ffffff' : '#1e40af',
                boxShadow: isDarkMode 
                  ? '0 8px 25px rgba(6, 214, 160, 0.3)'
                  : '0 8px 25px rgba(255, 255, 255, 0.3)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <span className="group-hover:scale-110 transition-transform duration-300 inline-block">
                Get Started
              </span>
            </button>
            <button 
              className="px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 active:scale-95 group backdrop-blur-sm"
              style={{
                border: `2px solid ${isDarkMode ? colors.dark.accent : '#ffffff'}`,
                color: isDarkMode ? colors.dark.accent : '#ffffff',
                background: 'rgba(255, 255, 255, 0.1)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = isDarkMode ? colors.dark.accent : '#ffffff';
                e.target.style.color = isDarkMode ? '#ffffff' : '#1e40af';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                e.target.style.color = isDarkMode ? colors.dark.accent : '#ffffff';
              }}
            >
              <span className="group-hover:scale-110 transition-transform duration-300 inline-block">
                Learn More
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;