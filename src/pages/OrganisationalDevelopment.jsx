import React from 'react';
import { Link } from 'react-router-dom';
import { 
  LightBulbIcon, 
  UserIcon, 
  ChartBarIcon, 
  AcademicCapIcon,
  ArrowRightIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { useTheme } from '../contexts/ThemeContext';

const OrganisationalDevelopment = () => {
  const { isDarkMode, colors } = useTheme();
  
  const keyAreas = [
    {
      title: 'Leadership Development',
      description: 'Comprehensive programs to develop authentic, effective leaders at all organizational levels.',
      icon: UserIcon
    },
    {
      title: 'Skills Enhancement',
      description: 'Targeted training programs to build critical competencies and technical skills.',
      icon: AcademicCapIcon
    },
    {
      title: 'Performance Optimization',
      description: 'Systems and processes to maximize individual and team performance.',
      icon: ChartBarIcon
    },
    {
      title: 'Cultural Transformation',
      description: 'Initiatives to build positive, productive organizational cultures.',
      icon: LightBulbIcon
    }
  ];

  const benefits = [
    'Enhanced leadership capabilities across all levels',
    'Improved employee engagement and retention',
    'Increased productivity and performance',
    'Stronger organizational culture and values alignment',
    'Better change management and adaptability',
    'Improved communication and collaboration',
    'Enhanced innovation and creative thinking',
    'Sustainable competitive advantage'
  ];

  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      style={{
        background: isDarkMode 
          ? 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #16213e 100%)'
          : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute top-20 right-20 w-64 h-64 rounded-full opacity-10 animate-pulse"
          style={{
            background: isDarkMode 
              ? 'radial-gradient(circle, #4facfe 0%, transparent 70%)'
              : 'radial-gradient(circle, #60a5fa 0%, transparent 70%)'
          }}
        />
        <div 
          className="absolute bottom-20 left-20 w-48 h-48 rounded-full opacity-10 float"
          style={{
            background: isDarkMode 
              ? 'radial-gradient(circle, #06d6a0 0%, transparent 70%)'
              : 'radial-gradient(circle, #34d399 0%, transparent 70%)'
          }}
        />
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 animate-spin"
          style={{
            background: isDarkMode 
              ? 'conic-gradient(from 0deg, #4facfe, #06d6a0, #4facfe)'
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
            ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.9) 100%)'
            : 'linear-gradient(135deg, rgba(29, 78, 216, 0.9) 0%, rgba(30, 64, 175, 0.9) 100%)'
        }}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 
                className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in"
                style={{
                  background: isDarkMode 
                    ? colors.dark.gradientAccent
                    : 'linear-gradient(135deg, #ffffff 0%, #dbeafe 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: isDarkMode ? '0 0 30px rgba(6, 214, 160, 0.5)' : '0 0 30px rgba(255, 255, 255, 0.3)'
                }}
              >
                Organisational & Personal Development
              </h1>
              <p 
                className="text-xl mb-8 leading-relaxed"
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#dbeafe'
                }}
              >
                We design programs that equip employees and leaders with the skills, mindset, and tools needed to excel in their roles and drive organizational success.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                style={{
                  background: isDarkMode 
                    ? colors.dark.gradientAccent
                    : 'linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%)',
                  color: isDarkMode ? colors.dark.background : '#1e40af',
                  boxShadow: isDarkMode 
                    ? '0 4px 20px rgba(6, 214, 160, 0.3)'
                    : '0 4px 20px rgba(255, 255, 255, 0.3)'
                }}
              >
                Get Started
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
            </div>
            <div className="flex justify-center">
              <LightBulbIcon 
                className="h-64 w-64 animate-pulse"
                style={{
                  color: isDarkMode ? colors.dark.accent : '#93c5fd',
                  filter: isDarkMode ? 'drop-shadow(0 0 20px rgba(6, 214, 160, 0.5))' : 'drop-shadow(0 0 20px rgba(147, 197, 253, 0.5))'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl font-bold mb-8"
              style={{
                color: isDarkMode ? colors.dark.textPrimary : '#111827',
                background: isDarkMode ? colors.dark.gradientAccent : 'none',
                WebkitBackgroundClip: isDarkMode ? 'text' : 'initial',
                WebkitTextFillColor: isDarkMode ? 'transparent' : 'initial',
                backgroundClip: isDarkMode ? 'text' : 'initial'
              }}
            >
              Transforming People, Transforming Organizations
            </h2>
            <p 
              className="text-lg max-w-4xl mx-auto"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#6b7280'
              }}
            >
              Our Organisational & Personal Development services are designed to unlock the full potential of your most valuable asset—your people. We believe that when individuals grow, organizations thrive. Our comprehensive approach addresses both personal growth and organizational needs, creating a synergy that drives sustainable success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {keyAreas.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <div key={index} className="text-center group">
                  <div 
                    className="rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: isDarkMode 
                        ? 'linear-gradient(135deg, rgba(6, 214, 160, 0.2) 0%, rgba(79, 172, 254, 0.2) 100%)'
                        : 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 197, 253, 0.2) 100%)',
                      border: isDarkMode 
                        ? '1px solid rgba(6, 214, 160, 0.3)'
                        : '1px solid rgba(59, 130, 246, 0.3)',
                      boxShadow: isDarkMode 
                        ? '0 4px 20px rgba(6, 214, 160, 0.1)'
                        : '0 4px 20px rgba(59, 130, 246, 0.1)'
                    }}
                  >
                    <IconComponent 
                      className="h-10 w-10"
                      style={{
                        color: isDarkMode ? colors.dark.accent : '#2563eb'
                      }}
                    />
                  </div>
                  <h3 
                    className="text-xl font-bold mb-4"
                    style={{
                      color: isDarkMode ? colors.dark.textPrimary : '#111827'
                    }}
                  >
                    {area.title}
                  </h3>
                  <p 
                    style={{
                      color: isDarkMode ? colors.dark.textSecondary : '#6b7280'
                    }}
                  >
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Description */}
      <section 
        className="py-20 relative"
        style={{
          background: isDarkMode
             ? 'linear-gradient(135deg, rgba(37, 99, 235, 0.2) 0%, rgba(79, 70, 229, 0.2) 100%)'
             : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 
                className="text-3xl md:text-4xl font-bold mb-8"
                style={{
                  color: isDarkMode ? colors.dark.textPrimary : '#111827'
                }}
              >
                Our Approach
              </h2>
              <div className="space-y-6">
                <p 
                  className="text-lg leading-relaxed"
                  style={{
                    color: isDarkMode ? colors.dark.textSecondary : '#374151'
                  }}
                >
                  At AIPD, we understand that effective organizational development requires a holistic approach that addresses both individual capabilities and systemic organizational factors. Our programs are carefully designed to create lasting change that goes beyond surface-level improvements.
                </p>
                
                <p 
                  className="text-lg leading-relaxed"
                  style={{
                    color: isDarkMode ? colors.dark.textSecondary : '#374151'
                  }}
                >
                  We begin every engagement with a comprehensive assessment to understand your organization's unique context, challenges, and aspirations. This allows us to design customized solutions that align with your strategic objectives and cultural values.
                </p>
                
                <p 
                  className="text-lg leading-relaxed"
                  style={{
                    color: isDarkMode ? colors.dark.textSecondary : '#374151'
                  }}
                >
                  Our methodology combines proven international best practices with deep understanding of African business contexts, ensuring that our solutions are both globally relevant and locally applicable. We focus on building internal capabilities that enable your organization to sustain and expand upon the improvements long after our engagement concludes.
                </p>
              </div>
            </div>
            
            <div 
              className="rounded-lg shadow-lg p-8"
              style={{
                background: isDarkMode
                  ? 'linear-gradient(135deg, rgba(30, 58, 138, 0.2) 0%, rgba(67, 56, 202, 0.2) 100%)'
                  : '#ffffff',
                border: isDarkMode ? '1px solid rgba(59, 130, 246, 0.3)' : 'none'
              }}
            >
              <h3 
                className="text-2xl font-bold mb-6"
                style={{
                  color: isDarkMode ? colors.dark.textPrimary : '#111827'
                }}
              >
                Key Benefits
              </h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span 
                      style={{
                        color: isDarkMode ? colors.dark.textSecondary : '#374151'
                      }}
                    >
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Components */}
      <section 
        className="py-20 relative"
        style={{
          background: isDarkMode
             ? 'linear-gradient(135deg, rgba(37, 99, 235, 0.3) 0%, rgba(59, 130, 246, 0.3) 100%)'
             : '#ffffff'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl font-bold mb-8"
              style={{
                color: isDarkMode ? colors.dark.textPrimary : '#111827'
              }}
            >
              Program Components
            </h2>
            <p 
              className="text-lg max-w-3xl mx-auto"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#6b7280'
              }}
            >
              Our comprehensive development programs include a variety of components designed to address different learning styles and organizational needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div 
              className="rounded-lg p-6"
              style={{
                background: isDarkMode
                  ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 197, 253, 0.2) 100%)'
                  : 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)'
              }}
            >
              <h3 
                className="text-xl font-bold mb-4"
                style={{
                  color: isDarkMode ? colors.dark.textPrimary : '#111827'
                }}
              >
                Leadership Workshops
              </h3>
              <p 
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#374151'
                }}
              >
                Interactive sessions focused on developing authentic leadership skills, emotional intelligence, and strategic thinking capabilities.
              </p>
            </div>
            
            <div 
              className="rounded-lg p-6"
              style={{
                background: isDarkMode
                  ? 'linear-gradient(135deg, rgba(6, 214, 160, 0.1) 0%, rgba(52, 211, 153, 0.2) 100%)'
                  : 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)'
              }}
            >
              <h3 
                className="text-xl font-bold mb-4"
                style={{
                  color: isDarkMode ? colors.dark.textPrimary : '#111827'
                }}
              >
                Skills Training
              </h3>
              <p 
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#374151'
                }}
              >
                Targeted programs to build specific competencies including communication, problem-solving, project management, and technical skills.
              </p>
            </div>
            
            <div 
              className="rounded-lg p-6"
              style={{
                background: isDarkMode
                  ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(196, 181, 253, 0.2) 100%)'
                  : 'linear-gradient(135deg, #e9d5ff 0%, #ddd6fe 100%)'
              }}
            >
              <h3 
                className="text-xl font-bold mb-4"
                style={{
                  color: isDarkMode ? colors.dark.textPrimary : '#111827'
                }}
              >
                Coaching & Mentoring
              </h3>
              <p 
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#374151'
                }}
              >
                One-on-one and group coaching sessions to provide personalized support and accelerate individual development.
              </p>
            </div>
            
            <div 
              className="rounded-lg p-6"
              style={{
                background: isDarkMode
                  ? 'linear-gradient(135deg, rgba(251, 146, 60, 0.1) 0%, rgba(253, 186, 116, 0.2) 100%)'
                  : 'linear-gradient(135deg, #fed7aa 0%, #fdba74 100%)'
              }}
            >
              <h3 
                className="text-xl font-bold mb-4"
                style={{
                  color: isDarkMode ? colors.dark.textPrimary : '#111827'
                }}
              >
                Assessment & Feedback
              </h3>
              <p 
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#374151'
                }}
              >
                Comprehensive evaluation tools to measure progress, identify development areas, and provide actionable feedback.
              </p>
            </div>
            
            <div 
              className="rounded-lg p-6"
              style={{
                background: isDarkMode
                  ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(248, 113, 113, 0.2) 100%)'
                  : 'linear-gradient(135deg, #fecaca 0%, #fca5a5 100%)'
              }}
            >
              <h3 
                className="text-xl font-bold mb-4"
                style={{
                  color: isDarkMode ? colors.dark.textPrimary : '#111827'
                }}
              >
                Action Learning Projects
              </h3>
              <p 
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#374151'
                }}
              >
                Real-world projects that allow participants to apply new skills while solving actual organizational challenges.
              </p>
            </div>
            
            <div 
              className="rounded-lg p-6"
              style={{
                background: isDarkMode
                  ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(165, 180, 252, 0.2) 100%)'
                  : 'linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)'
              }}
            >
              <h3 
                className="text-xl font-bold mb-4"
                style={{
                  color: isDarkMode ? colors.dark.textPrimary : '#111827'
                }}
              >
                Follow-up Support
              </h3>
              <p 
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#374151'
                }}
              >
                Ongoing support and reinforcement activities to ensure sustainable behavior change and continuous improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section 
        className="text-white py-20 relative overflow-hidden"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.9) 100%)'
            : 'linear-gradient(135deg, rgba(30, 64, 175, 0.9) 0%, rgba(29, 78, 216, 0.9) 100%)'
        }}
      >
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div 
            className="absolute top-10 right-10 w-32 h-32 rounded-full opacity-20 animate-pulse"
            style={{
              background: isDarkMode 
                ? 'radial-gradient(circle, #06d6a0 0%, transparent 70%)'
                : 'radial-gradient(circle, #ffffff 0%, transparent 70%)'
            }}
          />
          <div 
            className="absolute bottom-10 left-10 w-24 h-24 rounded-full opacity-20 float"
            style={{
              background: isDarkMode 
                ? 'radial-gradient(circle, #4facfe 0%, transparent 70%)'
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
                : 'linear-gradient(135deg, #ffffff 0%, #dbeafe 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: isDarkMode ? '0 0 30px rgba(6, 214, 160, 0.5)' : '0 0 30px rgba(255, 255, 255, 0.3)'
            }}
          >
            Ready to Unlock Your Organization's Potential?
          </h2>
          <p 
            className="text-xl mb-8 max-w-3xl mx-auto"
            style={{
              color: isDarkMode ? colors.dark.textSecondary : '#dbeafe'
            }}
          >
            Let's discuss how our Organisational & Personal Development programs can transform your people and drive sustainable organizational success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              style={{
                background: isDarkMode 
                  ? colors.dark.gradientAccent
                  : 'linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%)',
                color: isDarkMode ? colors.dark.background : '#1e40af',
                boxShadow: isDarkMode 
                  ? '0 4px 20px rgba(6, 214, 160, 0.3)'
                  : '0 4px 20px rgba(255, 255, 255, 0.3)'
              }}
            >
              Contact Us Today
              <ArrowRightIcon className="h-5 w-5 ml-2" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              style={{
                background: 'transparent',
                color: isDarkMode ? colors.dark.textPrimary : '#ffffff',
                border: isDarkMode 
                  ? '2px solid rgba(6, 214, 160, 0.5)'
                  : '2px solid rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)'
              }}
              onMouseEnter={(e) => {
                if (isDarkMode) {
                  e.currentTarget.style.background = 'rgba(6, 214, 160, 0.1)';
                  e.currentTarget.style.border = '2px solid rgba(6, 214, 160, 0.8)';
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(6, 214, 160, 0.2)';
                } else {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.border = '2px solid rgba(255, 255, 255, 1)';
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(255, 255, 255, 0.2)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                if (isDarkMode) {
                  e.currentTarget.style.border = '2px solid rgba(6, 214, 160, 0.5)';
                } else {
                  e.currentTarget.style.border = '2px solid rgba(255, 255, 255, 0.8)';
                }
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrganisationalDevelopment;