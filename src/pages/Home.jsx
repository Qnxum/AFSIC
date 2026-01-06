import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { ArrowRightIcon, UserGroupIcon, LightBulbIcon, ChartBarIcon, CalendarIcon } from '@heroicons/react/24/outline';

const Home = () => {
  const { isDarkMode, colors } = useTheme();

  const services = [
    {
      title: 'Organisational & Personal Development',
      description: 'We design programs that equip employees and leaders with the skills, mindset, and tools needed to excel in their roles and drive organizational success.',
      icon: UserGroupIcon,
      link: '/services/organisational-development'
    },
    {
      title: 'Team Building Development & Facilitation',
      description: 'Through engaging and impactful team interventions, we help organizations build cohesive, high-performing teams that collaborate effectively and achieve shared goals.',
      icon: UserGroupIcon,
      link: '/services/team-building'
    },
    {
      title: 'Strategy Implementation',
      description: 'AIPD helps organizations move from vision to results by providing strategic guidance, implementation frameworks, and ongoing support to ensure successful execution.',
      icon: ChartBarIcon,
      link: '/services/strategy-implementation'
    },
    {
      title: 'Events Management',
      description: 'From conferences and workshops to executive retreats and corporate events, we create memorable experiences that inspire, educate, and drive meaningful connections.',
      icon: CalendarIcon,
      link: '/services/events-management'
    }
  ];

  const partners = [
    'Mascom Wireless',
    'Old Mutual',
    'FNB Botswana',
    'Ministry of Finance & Economic Development',
    'Marsh Botswana',
    'LEAD Botswana'
  ];

  return (
    <div 
      className="min-h-screen transition-all duration-300"
      style={{
        background: isDarkMode 
          ? 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)'
          : '#ffffff'
      }}
    >
      {/* Hero Section */}
      <section 
        className="relative text-white py-20 overflow-hidden"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 50%, #1e40af 100%)'
            : 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 50%, #be185d 100%)'
        }}
      >
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div 
            className="absolute top-10 left-10 w-20 h-20 rounded-full opacity-20 animate-pulse"
            style={{
              background: isDarkMode 
                ? 'radial-gradient(circle, #00f2fe 0%, transparent 70%)'
                : 'radial-gradient(circle, #60a5fa 0%, transparent 70%)'
            }}
          />
          <div 
            className="absolute top-1/3 right-20 w-32 h-32 rounded-full opacity-10 float"
            style={{
              background: isDarkMode 
                ? 'radial-gradient(circle, #4facfe 0%, transparent 70%)'
                : 'radial-gradient(circle, #a78bfa 0%, transparent 70%)'
            }}
          />
          <div 
            className="absolute bottom-20 left-1/4 w-16 h-16 rounded-full opacity-15 animate-pulse"
            style={{
              background: isDarkMode 
                ? 'radial-gradient(circle, #06d6a0 0%, transparent 70%)'
                : 'radial-gradient(circle, #34d399 0%, transparent 70%)',
              animationDelay: '1s'
            }}
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
              style={{
                textShadow: isDarkMode 
                  ? '0 0 30px rgba(255, 255, 255, 0.3)'
                  : '0 4px 20px rgba(0, 0, 0, 0.3)'
              }}
            >
              African Institute of People Development
              <span 
                className="block text-2xl md:text-3xl font-normal mt-4"
                style={{
                  background: isDarkMode 
                    ? 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)'
                    : 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                (AIPD)
              </span>
            </h1>
            <h2 className="text-xl md:text-2xl font-semibold mb-8 opacity-90">
              Thought Leaders in Human Capital Consultancy
            </h2>
            <p className="text-lg md:text-xl max-w-4xl mx-auto mb-10 leading-relaxed opacity-90">
              At the African Institute of People Development (AIPD), we believe that people are the greatest asset of any organization. Our mission is to unlock human potential across Africa by providing world-class consultancy services that transform individuals, teams, and organizations. Through our comprehensive approach to human capital development, we help businesses build sustainable competitive advantages while contributing to Africa's economic growth and social development.
            </p>
            <Link
              to="/services"
              className="group relative inline-flex items-center px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 overflow-hidden"
              style={{
                background: isDarkMode 
                  ? 'rgba(255, 255, 255, 0.1)'
                  : 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                boxShadow: isDarkMode 
                  ? '0 8px 25px rgba(0, 0, 0, 0.3)'
                  : '0 8px 25px rgba(0, 0, 0, 0.2)'
              }}
            >
              <span className="relative z-10">Explore Our Services</span>
              <ArrowRightIcon className="ml-2 h-5 w-5 relative z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-700" />
            </Link>
          </div>
        </div>
      </section>

      {/* Our Core Services Section */}
      <section 
        className="py-20 transition-all duration-300"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
            : '#f8fafc'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{
                color: isDarkMode ? colors.dark.text : colors.light.text
              }}
            >
              Our Core Services
            </h2>
            <p 
              className="text-lg max-w-3xl mx-auto"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : colors.light.textSecondary
              }}
            >
              We offer comprehensive human capital solutions designed to transform your organization and drive sustainable success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Link
                  key={index}
                  to={service.link}
                  className="group relative rounded-xl p-6 transition-all duration-500 hover:scale-105 cursor-pointer"
                  style={{
                    background: isDarkMode 
                      ? 'rgba(255, 255, 255, 0.05)'
                      : 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.1)' : '#e2e8f0'}`,
                    boxShadow: isDarkMode 
                      ? '0 8px 32px rgba(0, 0, 0, 0.3)'
                      : '0 8px 32px rgba(0, 0, 0, 0.1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                    e.currentTarget.style.boxShadow = isDarkMode 
                      ? '0 20px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(59, 130, 246, 0.2)'
                      : '0 20px 40px rgba(0, 0, 0, 0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = isDarkMode 
                      ? '0 8px 32px rgba(0, 0, 0, 0.3)'
                      : '0 8px 32px rgba(0, 0, 0, 0.1)';
                  }}
                >
                  {/* Gradient overlay on hover */}
                  <div 
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: isDarkMode 
                        ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)'
                        : 'linear-gradient(135deg, rgba(37, 99, 235, 0.05) 0%, rgba(124, 58, 237, 0.05) 100%)'
                    }}
                  />
                  
                  <div className="relative z-10">
                    <div 
                      className="mb-4 group-hover:scale-110 transition-all duration-300"
                      style={{
                        color: isDarkMode ? '#60a5fa' : '#2563eb'
                      }}
                    >
                      <IconComponent className="h-12 w-12" />
                    </div>
                    <h3 
                      className="text-xl font-semibold mb-3 transition-colors"
                      style={{
                        color: isDarkMode ? colors.dark.text : colors.light.text
                      }}
                    >
                      {service.title}
                    </h3>
                    <p 
                      className="leading-relaxed mb-4"
                      style={{
                        color: isDarkMode ? colors.dark.textSecondary : colors.light.textSecondary
                      }}
                    >
                      {service.description}
                    </p>
                    <div 
                      className="flex items-center transition-all duration-300 group-hover:translate-x-1"
                      style={{
                        color: isDarkMode ? '#60a5fa' : '#2563eb'
                      }}
                    >
                      <span className="text-sm font-medium">Learn More</span>
                      <ArrowRightIcon className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Impact Section */}
      <section 
        className="py-20 transition-all duration-300"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
            : '#ffffff'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{
                color: isDarkMode ? colors.dark.text : colors.light.text
              }}
            >
              Our Impact
            </h2>
            <p 
              className="text-lg max-w-3xl mx-auto"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : colors.light.textSecondary
              }}
            >
              Trusted by leading organizations across Africa to drive transformation and achieve sustainable success.
            </p>
          </div>

          {/* Client Showcase */}
          <div className="mb-16">
            <h3 
              className="text-2xl font-semibold text-center mb-8"
              style={{
                color: isDarkMode ? colors.dark.text : colors.light.text
              }}
            >
              Trusted Partners
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
              {partners.map((partner, index) => (
                <div key={index} className="text-center">
                  <div 
                    className="rounded-lg p-6 h-24 flex items-center justify-center transition-colors"
                    style={{
                      background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : '#f1f5f9',
                      border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : '#e2e8f0'}`
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = isDarkMode ? 'rgba(59, 130, 246, 0.2)' : '#e2e8f0';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = isDarkMode ? 'rgba(59, 130, 246, 0.1)' : '#f1f5f9';
                    }}
                  >
                    <span 
                      className="text-sm font-medium"
                      style={{
                        color: isDarkMode ? colors.dark.text : colors.light.text
                      }}
                    >{partner}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conference Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">African Strategic Solutions Conference (ASSCo)</h3>
              <p className="text-blue-100 leading-relaxed">
                Our flagship conference bringing together thought leaders, executives, and innovators to discuss strategic solutions for Africa's development challenges.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">African Sports Investment Conference (AFSIC)</h3>
              <p className="text-green-100 leading-relaxed">
                A premier platform for exploring investment opportunities in African sports, fostering partnerships, and driving the growth of the sports economy across the continent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy Section */}
      <section 
        className="py-20 transition-all duration-300"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #1e293b 0%, #334155 100%)'
            : '#eff6ff'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 
              className="text-3xl md:text-4xl font-bold mb-8"
              style={{
                color: isDarkMode ? colors.dark.text : colors.light.text
              }}
            >
              Our Philosophy
            </h2>
            <div className="max-w-4xl mx-auto">
              <div 
                className="rounded-lg p-8 shadow-lg"
                style={{
                  background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : '#ffffff',
                  border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.3)' : '#bfdbfe'}`,
                  backdropFilter: 'blur(10px)'
                }}
              >
                <LightBulbIcon 
                  className="h-16 w-16 mx-auto mb-6"
                  style={{
                    color: isDarkMode ? '#60a5fa' : '#2563eb'
                  }}
                />
                <p 
                  className="text-lg leading-relaxed"
                  style={{
                    color: isDarkMode ? colors.dark.textSecondary : colors.light.textSecondary
                  }}
                >
                  We understand that true transformation happens when people are equipped, inspired, and aligned with purpose. Our philosophy centers on the belief that every individual has untapped potential waiting to be unleashed. By combining cutting-edge methodologies with deep cultural understanding, we create sustainable change that resonates across all levels of an organization. We don't just deliver training—we build capabilities, foster innovation, and create lasting impact that drives both personal fulfillment and organizational excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call-to-Action Section */}
      <section 
        className="py-20 text-white transition-all duration-300"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #0ea5e9 100%)'
            : 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            At AIPD, we don't just develop people—we develop Africa's future.
          </h2>
          <p className="text-xl md:text-2xl mb-10 text-blue-100 max-w-4xl mx-auto">
            Let's build your people, strengthen your strategy, and create sustainable success together.
          </p>
          <Link
            to="/contact"
            className="group relative inline-flex items-center px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 overflow-hidden"
            style={{
              background: isDarkMode 
                ? 'rgba(255, 255, 255, 0.1)'
                : 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)',
              color: isDarkMode ? '#ffffff' : '#1e3a8a'
            }}
          >
            <span className="relative z-10">Get in Touch</span>
            <ArrowRightIcon className="ml-2 h-5 w-5 relative z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-700" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;