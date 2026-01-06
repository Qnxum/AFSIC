import React from 'react';
import { Link } from 'react-router-dom';
import { 
  UserGroupIcon, 
  LightBulbIcon, 
  ChartBarIcon, 
  CalendarDaysIcon,
  ArrowRightIcon 
} from '@heroicons/react/24/outline';
import { useTheme } from '../contexts/ThemeContext';

const Services = () => {
  const { isDarkMode, colors } = useTheme();
  
  const services = [
    {
      id: 'organisational-development',
      title: 'Organisational & Personal Development',
      description: 'We design programs that equip employees and leaders with the skills, mindset, and tools needed to excel in their roles and drive organizational success.',
      icon: LightBulbIcon,
      color: 'from-blue-600 to-blue-700',
      link: '/services/organisational-development'
    },
    {
      id: 'team-building',
      title: 'Team Building Development & Facilitation',
      description: 'Through engaging and impactful team interventions, we help organizations build cohesive, high-performing teams that collaborate effectively and achieve exceptional results.',
      icon: UserGroupIcon,
      color: 'from-green-600 to-green-700',
      link: '/services/team-building'
    },
    {
      id: 'strategy-implementation',
      title: 'Strategy Implementation',
      description: 'AIPD helps organizations move from vision to results by providing structured frameworks, change management support, and capability building that ensures strategic initiatives deliver measurable impact.',
      icon: ChartBarIcon,
      color: 'from-purple-600 to-purple-700',
      link: '/services/strategy-implementation'
    },
    {
      id: 'events-management',
      title: 'Events Management',
      description: 'From conferences and workshops to executive retreats and large-scale corporate events, we create memorable experiences that inspire, educate, and drive meaningful connections.',
      icon: CalendarDaysIcon,
      color: 'from-orange-600 to-orange-700',
      link: '/services/events-management'
    }
  ];

  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      style={{
        background: isDarkMode 
          ? 'linear-gradient(135deg, #1e3a8a 0%, #3730a3 50%, #1e40af 100%)'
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
              Our Services
            </h1>
            <p 
              className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#e0e7ff'
              }}
            >
              Comprehensive human capital solutions designed to transform your organization
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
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
              Four Pillars of Excellence
            </h2>
            <p 
              className="text-lg max-w-3xl mx-auto"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#6b7280'
              }}
            >
              At AIPD, we offer a comprehensive suite of services designed to address every aspect of human capital development. Our four core service areas work synergistically to create lasting organizational transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={service.id} className="group">
                  <Link to={service.link} className="block">
                    <div 
                      className="rounded-xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 overflow-hidden"
                      style={{
                        background: isDarkMode 
                          ? 'rgba(30, 41, 59, 0.4)'
                          : 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(20px)',
                        border: isDarkMode 
                          ? '1px solid rgba(6, 214, 160, 0.2)'
                          : '1px solid rgba(59, 130, 246, 0.2)',
                        boxShadow: isDarkMode 
                          ? '0 8px 32px rgba(6, 214, 160, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                          : '0 8px 32px rgba(59, 130, 246, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                      }}
                      onMouseEnter={(e) => {
                        if (isDarkMode) {
                          e.currentTarget.style.boxShadow = '0 20px 40px rgba(6, 214, 160, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
                          e.currentTarget.style.border = '1px solid rgba(6, 214, 160, 0.4)';
                        } else {
                          e.currentTarget.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.3)';
                          e.currentTarget.style.border = '1px solid rgba(59, 130, 246, 0.4)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (isDarkMode) {
                          e.currentTarget.style.boxShadow = '0 8px 32px rgba(6, 214, 160, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
                          e.currentTarget.style.border = '1px solid rgba(6, 214, 160, 0.2)';
                        } else {
                          e.currentTarget.style.boxShadow = '0 8px 32px rgba(59, 130, 246, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
                          e.currentTarget.style.border = '1px solid rgba(59, 130, 246, 0.2)';
                        }
                      }}
                    >
                      {/* Service Header */}
                      <div 
                        className="p-6 text-white relative overflow-hidden"
                        style={{
                          background: isDarkMode 
                            ? 'linear-gradient(135deg, rgba(6, 214, 160, 0.8) 0%, rgba(79, 172, 254, 0.8) 100%)'
                            : `linear-gradient(135deg, ${service.color.replace('from-', '').replace('to-', '').replace('-600', '').replace('-700', '')})`,
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                        <div className="relative flex items-center mb-4">
                          <IconComponent className="h-12 w-12 mr-4" />
                          <div 
                            className="rounded-full px-3 py-1 text-sm font-medium"
                            style={{
                              background: 'rgba(255, 255, 255, 0.2)',
                              backdropFilter: 'blur(10px)',
                              border: '1px solid rgba(255, 255, 255, 0.3)'
                            }}
                          >
                            0{index + 1}
                          </div>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold mb-2 relative">
                          {service.title}
                        </h3>
                      </div>
                      
                      {/* Service Content */}
                      <div className="p-6">
                        <p 
                          className="leading-relaxed mb-6"
                          style={{
                            color: isDarkMode ? colors.dark.textSecondary : '#374151'
                          }}
                        >
                          {service.description}
                        </p>
                        
                        <div 
                          className="flex items-center font-semibold group-hover:translate-x-1 transition-all duration-300"
                          style={{
                            color: isDarkMode ? colors.dark.accent : '#3b82f6',
                            textShadow: isDarkMode ? '0 0 10px rgba(6, 214, 160, 0.5)' : 'none'
                          }}
                        >
                          <span>Learn More</span>
                          <ArrowRightIcon className="h-5 w-5 ml-2" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose AIPD */}
      <section 
        className="py-20 relative"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, rgba(37, 99, 235, 0.4) 0%, rgba(79, 70, 229, 0.4) 100%)'
            : 'bg-gray-50'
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
              Why Choose AIPD?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <LightBulbIcon className="h-8 w-8 text-white" />
              </div>
              <h3 
                className="text-xl font-bold mb-4"
                style={{
                  color: isDarkMode ? colors.dark.textPrimary : '#111827'
                }}
              >
                Proven Expertise
              </h3>
              <p 
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#6b7280'
                }}
              >
                Over two decades of experience in transforming organizations across Africa, with a deep understanding of local contexts and global best practices.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <UserGroupIcon className="h-8 w-8 text-white" />
              </div>
              <h3 
                className="text-xl font-bold mb-4"
                style={{
                  color: isDarkMode ? colors.dark.textPrimary : '#111827'
                }}
              >
                Holistic Approach
              </h3>
              <p 
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#6b7280'
                }}
              >
                We address all aspects of human capital development, from individual growth to organizational transformation, ensuring comprehensive and sustainable change.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <ChartBarIcon className="h-8 w-8 text-white" />
              </div>
              <h3 
                className="text-xl font-bold mb-4"
                style={{
                  color: isDarkMode ? colors.dark.textPrimary : '#111827'
                }}
              >
                Measurable Results
              </h3>
              <p 
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#6b7280'
                }}
              >
                Our solutions are designed to deliver tangible outcomes that can be measured and sustained over time, ensuring real value for your investment.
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
            : 'linear-gradient(135deg, rgba(59, 130, 246, 0.9) 0%, rgba(147, 51, 234, 0.9) 100%)'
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
            className="text-xl mb-8 max-w-3xl mx-auto"
            style={{
              color: isDarkMode ? colors.dark.textSecondary : '#e0e7ff'
            }}
          >
            Let's discuss how our comprehensive suite of services can help you unlock your organization's full potential and achieve sustainable success.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 group hover:scale-105 hover:-translate-y-1"
            style={{
              background: isDarkMode 
                ? 'linear-gradient(135deg, #06d6a0 0%, #4facfe 100%)'
                : 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)',
              color: isDarkMode ? '#0a0a0f' : '#3b82f6',
              boxShadow: isDarkMode 
                ? '0 8px 32px rgba(6, 214, 160, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                : '0 8px 32px rgba(255, 255, 255, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
              border: isDarkMode 
                ? '1px solid rgba(255, 255, 255, 0.2)'
                : '1px solid rgba(59, 130, 246, 0.2)'
            }}
            onMouseEnter={(e) => {
              if (isDarkMode) {
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(6, 214, 160, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.3)';
              } else {
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(255, 255, 255, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.6)';
              }
            }}
            onMouseLeave={(e) => {
              if (isDarkMode) {
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(6, 214, 160, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
              } else {
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(255, 255, 255, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.5)';
              }
            }}
          >
            Get Started Today
            <ArrowRightIcon className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;