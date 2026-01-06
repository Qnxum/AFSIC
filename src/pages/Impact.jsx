import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { 
  BuildingOfficeIcon, 
  TrophyIcon, 
  UserGroupIcon, 
  ChartBarIcon,
  ArrowRightIcon,
  StarIcon,
  CalendarDaysIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

const Impact = () => {
  const { isDarkMode } = useTheme();
  const clientPartners = [
    {
      name: 'Mascom Wireless',
      sector: 'Telecommunications',
      description: 'Strategic partnership in organizational development and leadership training'
    },
    {
      name: 'Old Mutual',
      sector: 'Financial Services',
      description: 'Comprehensive team building and performance enhancement programs'
    },
    {
      name: 'FNB Botswana',
      sector: 'Banking & Finance',
      description: 'Executive coaching and strategic implementation support'
    },
    {
      name: 'Ministry of Finance & Economic Development',
      sector: 'Government',
      description: 'Public sector capacity building and policy implementation training'
    },
    {
      name: 'Marsh Botswana',
      sector: 'Insurance & Risk Management',
      description: 'Leadership development and organizational transformation initiatives'
    },
    {
      name: 'LEAD Botswana',
      sector: 'Leadership Development',
      description: 'Collaborative programs in leadership excellence and capacity building'
    }
  ];

  const impactMetrics = [
    {
      number: '500+',
      label: 'Leaders Developed',
      description: 'Across various sectors and industries',
      icon: UserGroupIcon
    },
    {
      number: '50+',
      label: 'Organizations Transformed',
      description: 'From startups to multinational corporations',
      icon: BuildingOfficeIcon
    },
    {
      number: '2',
      label: 'Flagship Conferences',
      description: 'Annual events driving continental change',
      icon: CalendarDaysIcon
    },
    {
      number: '15+',
      label: 'Countries Reached',
      description: 'Expanding impact across Africa',
      icon: GlobeAltIcon
    }
  ];

  const conferences = [
    {
      name: 'African Sports Investment Conference (AFSIC)',
      description: 'The premier platform for sports investment across Africa, bringing together investors, industry leaders, and stakeholders to explore opportunities in the rapidly growing African sports sector.',
      highlights: [
        'Over 300 delegates from 20+ African countries',
        'Investment deals worth $50M+ facilitated',
        'Policy frameworks developed for sports investment',
        'Strategic partnerships formed across the continent'
      ],
      impact: 'Transforming the African sports investment landscape',
      color: 'from-blue-600 to-purple-600'
    },
    {
      name: 'African Strategic Solutions Conference (ASSCo)',
      description: 'A thought leadership platform focused on developing innovative solutions to Africa\'s most pressing development challenges, bringing together policymakers, business leaders, and development practitioners.',
      highlights: [
        'Strategic solutions developed for key sectors',
        'Cross-border collaboration initiatives launched',
        'Policy recommendations adopted by governments',
        'Sustainable development frameworks created'
      ],
      impact: 'Driving strategic solutions for African development',
      color: 'from-green-600 to-teal-600'
    }
  ];

  const testimonials = [
    {
      quote: "AIPD's strategic implementation support transformed our organization's ability to execute on our vision. Their approach is both practical and transformational.",
      author: "Senior Executive",
      company: "Leading Financial Institution",
      rating: 5
    },
    {
      quote: "The team building intervention conducted by AIPD created a fundamental shift in how our teams collaborate. The impact has been sustained over two years.",
      author: "HR Director",
      company: "Telecommunications Company",
      rating: 5
    },
    {
      quote: "AFSIC has become the must-attend event for anyone serious about sports investment in Africa. The quality of content and networking is unparalleled.",
      author: "Investment Manager",
      company: "Private Equity Firm",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className={`py-20 relative overflow-hidden ${
        isDarkMode
          ? 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700'
          : 'bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700'
      }`}>
        {isDarkMode && (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-teal-500/10 animate-pulse" />
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/30 rounded-full blur-xl animate-float" />
              <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-indigo-500/25 rounded-full blur-xl animate-float-delayed" />
              <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-cyan-500/25 rounded-full blur-xl animate-bounce-slow" />
            </div>
          </>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className={`text-4xl md:text-5xl font-bold mb-6 ${
              isDarkMode
                ? 'bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent animate-gradient-x'
                : 'text-white'
            }`}>
              Our Impact
            </h1>
            <p className={`text-xl md:text-2xl max-w-4xl mx-auto ${
              isDarkMode
                ? 'text-blue-100 drop-shadow-lg'
                : 'text-blue-100'
            }`}>
              Transforming organizations and developing leaders across Africa
            </p>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className={`py-20 ${
        isDarkMode
          ? 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-600'
          : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-8 ${
              isDarkMode
                ? 'bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent'
                : 'text-gray-900'
            }`}>
              Measurable Impact Across Africa
            </h2>
            <p className={`text-lg max-w-3xl mx-auto ${
              isDarkMode
                  ? 'text-blue-200'
                  : 'text-gray-600'
            }`}>
              Our commitment to excellence and transformation is reflected in the tangible results we've achieved with our partners across the continent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactMetrics.map((metric, index) => {
              const IconComponent = metric.icon;
              return (
                <div key={index} className={`text-center p-6 rounded-xl transition-all duration-300 hover:scale-105 ${
                  isDarkMode
                    ? 'bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-blue-500/30'
                    : 'hover:bg-gray-50'
                }`}>
                  <div className={`rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 ${
                    isDarkMode
                      ? 'bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-500/30'
                      : 'bg-blue-100'
                  }`}>
                    <IconComponent className={`h-10 w-10 ${
                      isDarkMode
                        ? 'text-blue-400'
                        : 'text-blue-600'
                    }`} />
                  </div>
                  <div className={`text-4xl md:text-5xl font-bold mb-2 ${
                    isDarkMode
                      ? 'bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent'
                      : 'text-blue-600'
                  }`}>
                    {metric.number}
                  </div>
                  <h3 className={`text-xl font-bold mb-2 ${
                    isDarkMode
                ? 'text-blue-100'
                : 'text-gray-900'
                  }`}>{metric.label}</h3>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{metric.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Partners */}
      <section className={`py-20 ${
        isDarkMode
          ? 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-600'
          : 'bg-gray-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-8 ${
              isDarkMode
                ? 'bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent'
                : 'text-gray-900'
            }`}>
              Trusted by Leading Organizations
            </h2>
            <p className={`text-lg max-w-3xl mx-auto ${
              isDarkMode
                ? 'text-gray-300'
                : 'text-gray-600'
            }`}>
              We are proud to partner with some of Africa's most respected organizations across various sectors, helping them achieve their strategic objectives and develop their human capital.
            </p>
          </div>

          {/* Client Logos Carousel */}
          <div className="mb-16">
            <div className={`rounded-lg p-8 ${
              isDarkMode
                ? 'bg-blue-500/10 backdrop-blur-sm border border-blue-400/20 shadow-2xl'
                : 'bg-white shadow-lg'
            }`}>
              <h3 className={`text-2xl font-bold text-center mb-8 ${
                isDarkMode
                  ? 'text-white'
                  : 'text-gray-900'
              }`}>Our Valued Partners</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                {clientPartners.map((client, index) => (
                  <div key={index} className="text-center">
                    <div className={`rounded-lg p-6 h-24 flex items-center justify-center mb-3 transition-all duration-300 hover:scale-105 ${
                      isDarkMode
                        ? 'bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}>
                      <span className={`font-semibold text-sm ${
                        isDarkMode
                          ? 'text-gray-300'
                          : 'text-gray-600'
                      }`}>{client.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Detailed Client Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clientPartners.map((client, index) => (
              <div key={index} className={`rounded-lg p-6 transition-all duration-300 hover:scale-105 ${
                isDarkMode
                  ? 'bg-white/5 backdrop-blur-sm border border-white/10 shadow-2xl hover:bg-white/10 hover:border-blue-500/30'
                  : 'bg-white shadow-lg hover:shadow-xl'
              }`}>
                <div className="flex items-center mb-4">
                  <BuildingOfficeIcon className={`h-8 w-8 mr-3 ${
                    isDarkMode
                      ? 'text-blue-400'
                      : 'text-blue-600'
                  }`} />
                  <div>
                    <h3 className={`text-lg font-bold ${
                      isDarkMode
                        ? 'text-white'
                        : 'text-gray-900'
                    }`}>{client.name}</h3>
                    <p className={`text-sm font-medium ${
                      isDarkMode
                        ? 'text-blue-400'
                        : 'text-blue-600'
                    }`}>{client.sector}</p>
                  </div>
                </div>
                <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{client.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Conferences */}
      <section className={`py-20 ${
        isDarkMode
          ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-purple-900'
          : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-8 ${
              isDarkMode
                ? 'bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent'
                : 'text-gray-900'
            }`}>
              Flagship Conferences Driving Continental Change
            </h2>
            <p className={`text-lg max-w-3xl mx-auto ${
              isDarkMode
                ? 'text-gray-300'
                : 'text-gray-600'
            }`}>
              Our signature conferences have become landmark events that bring together thought leaders, policymakers, and industry experts to shape the future of Africa.
            </p>
          </div>

          <div className="space-y-16">
            {conferences.map((conference, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <h3 className={`text-2xl md:text-3xl font-bold mb-6 ${
                    isDarkMode
                      ? 'text-white'
                      : 'text-gray-900'
                  }`}>
                    {conference.name}
                  </h3>
                  <p className={`text-lg leading-relaxed mb-6 ${
                    isDarkMode
                      ? 'text-gray-300'
                      : 'text-gray-700'
                  }`}>
                    {conference.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className={`text-lg font-semibold mb-4 ${
                      isDarkMode
                        ? 'text-white'
                        : 'text-gray-900'
                    }`}>Key Achievements:</h4>
                    <div className="space-y-3">
                      {conference.highlights.map((highlight, highlightIndex) => (
                        <div key={highlightIndex} className="flex items-start">
                          <TrophyIcon className={`h-5 w-5 mr-3 mt-0.5 flex-shrink-0 ${
                            isDarkMode
                              ? 'text-yellow-400'
                              : 'text-yellow-500'
                          }`} />
                          <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className={`rounded-lg p-4 ${
                    isDarkMode
                      ? 'bg-white/5 backdrop-blur-sm border border-white/10'
                      : 'bg-gray-50'
                  }`}>
                    <p className={`text-lg font-semibold ${
                      isDarkMode
                        ? 'text-white'
                        : 'text-gray-900'
                    }`}>{conference.impact}</p>
                  </div>
                </div>
                
                <div className={`bg-gradient-to-br ${conference.color} rounded-lg p-8 text-white ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="text-center">
                    <CalendarDaysIcon className="h-24 w-24 mx-auto mb-6 text-white opacity-80" />
                    <h4 className="text-2xl font-bold mb-4">
                      {conference.name.split('(')[0].trim()}
                    </h4>
                    <p className="text-lg opacity-90 mb-6">
                      Annual conference driving transformation across Africa
                    </p>
                    <Link
                      to="/services/events-management"
                      className="inline-flex items-center bg-white bg-opacity-20 hover:bg-opacity-30 px-6 py-3 rounded-lg font-semibold transition-colors"
                    >
                      Learn More
                      <ArrowRightIcon className="h-5 w-5 ml-2" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={`py-20 ${
        isDarkMode
          ? 'bg-gradient-to-br from-gray-800 via-gray-900 to-blue-800'
          : 'bg-gray-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-8 ${
              isDarkMode
                ? 'bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent'
                : 'text-gray-900'
            }`}>
              What Our Partners Say
            </h2>
            <p className={`text-lg max-w-3xl mx-auto ${
              isDarkMode
                ? 'text-gray-300'
                : 'text-gray-600'
            }`}>
              The success of our partnerships is best reflected in the words of those we've had the privilege to work with.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className={`rounded-lg p-6 transition-all duration-300 hover:scale-105 ${
                isDarkMode
                  ? 'bg-white/5 backdrop-blur-sm border border-white/10 shadow-2xl hover:bg-white/10 hover:border-blue-500/30'
                  : 'bg-white shadow-lg hover:shadow-xl'
              }`}>
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, starIndex) => (
                    <StarIcon key={starIndex} className={`h-5 w-5 fill-current ${
                      isDarkMode
                        ? 'text-yellow-400'
                        : 'text-yellow-400'
                    }`} />
                  ))}
                </div>
                <blockquote className={`italic mb-6 ${
                  isDarkMode
                    ? 'text-gray-300'
                    : 'text-gray-700'
                }`}>
                  "{testimonial.quote}"
                </blockquote>
                <div className={`border-t pt-4 ${
                  isDarkMode
                    ? 'border-white/20'
                    : 'border-gray-200'
                }`}>
                  <p className={`font-semibold ${
                    isDarkMode
                      ? 'text-white'
                      : 'text-gray-900'
                  }`}>{testimonial.author}</p>
                  <p className={`text-sm ${
                    isDarkMode
                      ? 'text-gray-400'
                      : 'text-gray-600'
                  }`}>{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className={`py-20 relative overflow-hidden ${
        isDarkMode
          ? 'bg-gradient-to-br from-blue-900 via-purple-900 to-teal-900'
          : 'bg-blue-900'
      }`}>
        {isDarkMode && (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-teal-500/10 animate-pulse" />
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-400/20 rounded-full blur-xl animate-float" />
              <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-purple-400/20 rounded-full blur-xl animate-float-delayed" />
              <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-teal-400/20 rounded-full blur-xl animate-bounce-slow" />
            </div>
          </>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className={`text-3xl md:text-4xl font-bold mb-6 ${
            isDarkMode
              ? 'bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent animate-gradient-x'
              : 'text-white'
          }`}>
            Ready to Create Your Success Story?
          </h2>
          <p className={`text-xl mb-8 max-w-3xl mx-auto ${
            isDarkMode
              ? 'text-gray-300 drop-shadow-lg'
              : 'text-blue-100'
          }`}>
            Join the growing community of organizations that have transformed their human capital and achieved exceptional results with AIPD.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className={`inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                isDarkMode
                  ? 'bg-gradient-to-r from-white to-gray-100 text-blue-900 shadow-lg shadow-white/25 hover:shadow-xl hover:shadow-white/40'
                  : 'bg-white text-blue-900 hover:bg-blue-50'
              }`}
            >
              Partner With Us
              <ArrowRightIcon className="h-5 w-5 ml-2" />
            </Link>
            <Link
              to="/services"
              className={`inline-flex items-center border-2 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                isDarkMode
                  ? 'border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-gray-900 shadow-lg shadow-blue-400/25 hover:shadow-xl hover:shadow-blue-400/40'
                  : 'border-white text-white hover:bg-white hover:text-blue-900'
              }`}
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;