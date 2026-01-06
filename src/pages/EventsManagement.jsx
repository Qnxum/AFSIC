import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  CalendarDaysIcon, 
  UserGroupIcon, 
  MicrophoneIcon, 
  TrophyIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  MapPinIcon
} from '@heroicons/react/24/outline';
import { useTheme } from '../contexts/ThemeContext';

const EventsManagement = () => {
  const { isDarkMode, colors } = useTheme();
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // AFSIC 26 target date: July 30, 2026
  const targetDate = new Date('2026-07-30T00:00:00').getTime();

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const eventServices = [
    {
      title: 'Conference Planning & Management',
      description: 'End-to-end conference management from concept to execution, ensuring memorable and impactful events.',
      icon: MicrophoneIcon
    },
    {
      title: 'Workshop Facilitation',
      description: 'Interactive workshops designed to engage participants and deliver practical, actionable insights.',
      icon: UserGroupIcon
    },
    {
      title: 'Executive Retreats',
      description: 'Strategic retreats that combine business objectives with team building and leadership development.',
      icon: TrophyIcon
    },
    {
      title: 'Corporate Events',
      description: 'Large-scale corporate events that inspire, educate, and create meaningful professional connections.',
      icon: CalendarDaysIcon
    }
  ];

  const eventBenefits = [
    'Professional event planning and execution',
    'Expert facilitation and content delivery',
    'Seamless logistics and vendor management',
    'Engaging and interactive event formats',
    'Measurable outcomes and impact assessment',
    'Post-event follow-up and engagement',
    'Technology integration and digital solutions',
    'Sustainable and memorable experiences'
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
            : 'linear-gradient(135deg, rgba(234, 88, 12, 0.9) 0%, rgba(194, 65, 12, 0.9) 100%)'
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
                    : 'linear-gradient(135deg, #ffffff 0%, #fed7aa 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: isDarkMode ? '0 0 30px rgba(6, 214, 160, 0.5)' : '0 0 30px rgba(255, 255, 255, 0.3)'
                }}
              >
                Events Management
              </h1>
              <p 
                className="text-xl mb-8 leading-relaxed"
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#fed7aa'
                }}
              >
                From conferences and workshops to executive retreats and large-scale corporate events, we create memorable experiences that inspire, educate, and drive meaningful connections.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                style={{
                  background: isDarkMode 
                    ? colors.dark.gradientAccent
                    : 'linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%)',
                  color: isDarkMode ? colors.dark.background : '#ea580c',
                  boxShadow: isDarkMode 
                    ? '0 4px 20px rgba(6, 214, 160, 0.3)'
                    : '0 4px 20px rgba(255, 255, 255, 0.3)'
                }}
              >
                Plan Your Event
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
            </div>
            <div className="flex justify-center">
              <CalendarDaysIcon 
                className="h-64 w-64 animate-pulse"
                style={{
                  color: isDarkMode ? colors.dark.accent : '#fed7aa'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* AFSIC Countdown Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              African Sports Investment Conference (AFSIC) 26
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              The premier sports investment conference in Africa
            </p>
            <div className="space-y-2 mb-8">
              <div className="flex items-center justify-center">
                <CalendarDaysIcon className="h-6 w-6 mr-2" />
                <span className="text-lg">30th & 31st July 2026</span>
              </div>
              <div className="flex items-center justify-center">
                <MapPinIcon className="h-6 w-6 mr-2" />
                <span className="text-lg">CAPE TOWN, WESTERN CAPE.</span>
              </div>
              <div className="text-lg text-blue-100">Conference | Sports Expo | Golf Day</div>
            </div>
          </div>

          <div className="bg-white bg-opacity-10 rounded-lg p-8 backdrop-blur-sm">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-4 flex items-center justify-center">
                <ClockIcon className="h-8 w-8 mr-3" />
                AFSIC 26 Event Countdown
              </h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">{timeLeft.days}</div>
                <div className="text-sm uppercase tracking-wide">Days</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">{timeLeft.hours}</div>
                <div className="text-sm uppercase tracking-wide">Hours</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">{timeLeft.minutes}</div>
                <div className="text-sm uppercase tracking-wide">Minutes</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">{timeLeft.seconds}</div>
                <div className="text-sm uppercase tracking-wide">Seconds</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="rounded-lg p-6 bg-gray-100">
              <h3 className="text-xl font-bold mb-2">Speakers</h3>
              <p>Speakers to be announced soon</p>
            </div>
            <div className="rounded-lg p-6 bg-gray-100">
              <h3 className="text-xl font-bold mb-2">Delegate Packages</h3>
              <p>Details to be announced soon</p>
            </div>
            <div className="rounded-lg p-6 bg-gray-100">
              <h3 className="text-xl font-bold mb-2">Banking Info</h3>
              <p>Information to be announced soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section 
        className="py-20 relative"
        style={{
          background: isDarkMode 
             ? 'rgba(37, 99, 235, 0.3)'
             : '#ffffff'
        }}
      >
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
              Creating Exceptional Event Experiences
            </h2>
            <p 
              className="text-lg max-w-4xl mx-auto"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#6b7280'
              }}
            >
              At AIPD, we understand that events are powerful platforms for learning, networking, and transformation. Our events management services combine strategic thinking with flawless execution to create experiences that not only meet your objectives but exceed your expectations. Whether you're planning an intimate executive retreat or a large-scale international conference, we bring the expertise and attention to detail that ensures success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {eventServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="text-center group">
                  <div 
                    className="rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: isDarkMode 
                        ? 'linear-gradient(135deg, rgba(6, 214, 160, 0.2) 0%, rgba(79, 172, 254, 0.2) 100%)'
                        : 'linear-gradient(135deg, #fed7aa 0%, #fdba74 100%)',
                      border: isDarkMode 
                        ? '2px solid rgba(6, 214, 160, 0.3)'
                        : '2px solid #ea580c',
                      boxShadow: isDarkMode 
                        ? '0 8px 32px rgba(6, 214, 160, 0.2)'
                        : '0 8px 32px rgba(234, 88, 12, 0.2)'
                    }}
                  >
                    <IconComponent 
                      className="h-10 w-10"
                      style={{
                        color: isDarkMode ? colors.dark.accent : '#ea580c'
                      }}
                    />
                  </div>
                  <h3 
                    className="text-xl font-bold mb-4"
                    style={{
                      color: isDarkMode ? colors.dark.textPrimary : '#111827'
                    }}
                  >
                    {service.title}
                  </h3>
                  <p 
                    style={{
                      color: isDarkMode ? colors.dark.textSecondary : '#6b7280'
                    }}
                  >
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flagship Conferences */}
      <section 
        className="py-20"
        style={{
          background: isDarkMode 
             ? 'linear-gradient(135deg, rgba(37, 99, 235, 0.4) 0%, rgba(79, 70, 229, 0.4) 100%)'
             : '#f9fafb'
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
              Our Flagship Conferences
            </h2>
            <p 
              className="text-lg max-w-3xl mx-auto"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#6b7280'
              }}
            >
              AIPD is proud to organize and manage two premier conferences that have become landmark events in their respective sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* AFSIC Conference */}
            <div 
              className="rounded-lg shadow-lg overflow-hidden"
              style={{
                background: isDarkMode 
                  ? 'rgba(30, 58, 138, 0.2)'
                  : '#ffffff',
                border: isDarkMode 
                  ? '1px solid rgba(59, 130, 246, 0.3)'
                  : 'none'
              }}
            >
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">
                  African Sports Investment Conference (AFSIC)
                </h3>
                <p className="text-blue-100">
                  The premier platform for sports investment across Africa
                </p>
              </div>
              <div className="p-6">
                <p 
                  className="leading-relaxed mb-6"
                  style={{
                    color: isDarkMode ? colors.dark.textSecondary : '#374151'
                  }}
                >
                  AFSIC brings together investors, sports industry leaders, government officials, and stakeholders to explore investment opportunities in African sports. The conference serves as a catalyst for transforming the sports landscape across the continent by facilitating partnerships, sharing insights, and showcasing innovative investment models.
                </p>
                <div className="space-y-3">
                  {[
                    'Investment opportunities in African sports',
                    'Industry networking and partnerships',
                    'Policy discussions and regulatory frameworks',
                    'Innovation showcases and technology integration',
                    'Capacity building and skills development'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircleIcon className="h-5 w-5 text-blue-500 mr-3 flex-shrink-0" />
                      <span 
                        style={{
                          color: isDarkMode ? colors.dark.textSecondary : '#374151'
                        }}
                      >
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ASSCo Conference */}
            <div 
              className="rounded-lg shadow-lg overflow-hidden"
              style={{
                background: isDarkMode 
                  ? 'rgba(30, 58, 138, 0.2)'
                  : '#ffffff',
                border: isDarkMode 
                  ? '1px solid rgba(59, 130, 246, 0.3)'
                  : 'none'
              }}
            >
              <div className="bg-gradient-to-r from-green-600 to-teal-600 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">
                  African Strategic Solutions Conference (ASSCo)
                </h3>
                <p className="text-green-100">
                  Strategic solutions for Africa's development challenges
                </p>
              </div>
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed mb-6">
                  ASSCo focuses on developing and sharing strategic solutions to Africa's most pressing development challenges. The conference brings together thought leaders, policymakers, business executives, and development practitioners to collaborate on innovative approaches that drive sustainable growth and social impact across the continent.
                </p>
                <div className="space-y-3">
                  {[
                    'Strategic development solutions',
                    'Policy innovation and implementation',
                    'Cross-sector collaboration initiatives',
                    'Sustainable development practices',
                    'Leadership and capacity building'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section 
        className="py-20"
        style={{
          background: isDarkMode 
            ? 'rgba(15, 23, 42, 0.6)'
            : '#ffffff'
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
                Our Event Management Philosophy
              </h2>
              <div className="space-y-6">
                <p 
                  className="text-lg leading-relaxed"
                  style={{
                    color: isDarkMode ? colors.dark.textSecondary : '#374151'
                  }}
                >
                  We believe that exceptional events are born from meticulous planning, creative thinking, and flawless execution. Our approach combines strategic event design with operational excellence to create experiences that resonate with participants long after the event concludes.
                </p>
                
                <p className="text-lg text-gray-700 leading-relaxed">
                  Every event we manage is treated as a unique opportunity to create value, build relationships, and drive meaningful outcomes. We work closely with our clients to understand their objectives, audience, and desired impact, then design and execute events that exceed expectations.
                </p>
                
                <p className="text-lg text-gray-700 leading-relaxed">
                  Our team brings together expertise in event planning, content development, logistics management, and stakeholder engagement to ensure that every aspect of your event contributes to its overall success and impact.
                </p>
              </div>
            </div>
            
            <div 
              className="rounded-lg shadow-lg p-8"
              style={{
                background: isDarkMode 
                  ? 'rgba(30, 58, 138, 0.2)'
                  : '#ffffff',
                border: isDarkMode 
                  ? '1px solid rgba(59, 130, 246, 0.3)'
                  : 'none'
              }}
            >
              <h3 
                className="text-2xl font-bold mb-6"
                style={{
                  color: isDarkMode ? colors.dark.textPrimary : '#111827'
                }}
              >
                Event Management Benefits
              </h3>
              <div className="space-y-4">
                {eventBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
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

      {/* Event Planning Process */}
      <section 
        className="py-20"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, rgba(30, 58, 138, 0.3) 0%, rgba(67, 56, 202, 0.3) 100%)'
            : '#f9fafb'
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
              Our Event Planning Process
            </h2>
            <p 
              className="text-lg max-w-3xl mx-auto"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#6b7280'
              }}
            >
              We follow a comprehensive, systematic approach to event planning that ensures every detail is considered and executed to perfection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {[
              { step: '01', title: 'Discovery', description: 'Understanding objectives, audience, and success criteria' },
              { step: '02', title: 'Strategy', description: 'Developing event concept, format, and engagement strategy' },
              { step: '03', title: 'Planning', description: 'Detailed planning including logistics, content, and timeline' },
              { step: '04', title: 'Coordination', description: 'Vendor management, stakeholder coordination, and preparation' },
              { step: '05', title: 'Execution', description: 'Flawless event delivery with real-time management' },
              { step: '06', title: 'Follow-up', description: 'Post-event evaluation, feedback collection, and impact assessment' }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="bg-orange-600 text-white rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {phase.step}
                </div>
                <h3 
                  className="text-lg font-bold mb-3"
                  style={{
                    color: isDarkMode ? colors.dark.textPrimary : '#111827'
                  }}
                >
                  {phase.title}
                </h3>
                <p 
                  className="text-sm"
                  style={{
                    color: isDarkMode ? colors.dark.textSecondary : '#6b7280'
                  }}
                >
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section 
        className="text-white py-20 relative overflow-hidden"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.9) 100%)'
            : 'linear-gradient(135deg, rgba(234, 88, 12, 0.9) 0%, rgba(194, 65, 12, 0.9) 100%)'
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
                : 'linear-gradient(135deg, #ffffff 0%, #fed7aa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: isDarkMode ? '0 0 30px rgba(6, 214, 160, 0.5)' : '0 0 30px rgba(255, 255, 255, 0.3)'
            }}
          >
            Ready to Create an Unforgettable Event?
          </h2>
          <p 
            className="text-xl mb-8 max-w-3xl mx-auto"
            style={{
              color: isDarkMode ? colors.dark.textSecondary : '#fed7aa'
            }}
          >
            Let's work together to design and execute an event that inspires, educates, and creates lasting impact for your organization and participants.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              style={{
                background: isDarkMode 
                  ? colors.dark.gradientAccent
                  : 'linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%)',
                color: isDarkMode ? colors.dark.background : '#ea580c',
                boxShadow: isDarkMode 
                  ? '0 4px 20px rgba(6, 214, 160, 0.3)'
                  : '0 4px 20px rgba(255, 255, 255, 0.3)'
              }}
            >
              Plan Your Event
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
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventsManagement;
