import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { 
  ChartBarIcon, 
  CogIcon, 
  LightBulbIcon, 
  UserGroupIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline';

const StrategyImplementation = () => {
  const { isDarkMode } = useTheme();
  const implementationAreas = [
    {
      title: 'Strategic Planning',
      description: 'Developing clear, actionable strategic plans that align with organizational vision and market realities.',
      icon: ClipboardDocumentCheckIcon
    },
    {
      title: 'Change Management',
      description: 'Managing organizational transformation to ensure smooth transition and stakeholder buy-in.',
      icon: CogIcon
    },
    {
      title: 'Performance Monitoring',
      description: 'Establishing systems to track progress, measure impact, and ensure strategic objectives are met.',
      icon: ChartBarIcon
    },
    {
      title: 'Capability Building',
      description: 'Developing internal capabilities to sustain strategic initiatives and drive continuous improvement.',
      icon: ArrowTrendingUpIcon
    }
  ];

  const frameworks = [
    {
      title: 'Strategic Roadmapping',
      description: 'We work with leadership teams to create detailed roadmaps that break down strategic objectives into actionable initiatives with clear timelines, responsibilities, and success metrics.',
      benefits: ['Clear strategic direction', 'Aligned organizational priorities', 'Measurable milestones', 'Resource optimization']
    },
    {
      title: 'Change Management Framework',
      description: 'Our proven change management methodology ensures that strategic transformations are embraced by all stakeholders and embedded into organizational culture.',
      benefits: ['Stakeholder engagement', 'Resistance management', 'Cultural alignment', 'Sustainable adoption']
    },
    {
      title: 'Performance Management Systems',
      description: 'We establish robust monitoring and evaluation systems that provide real-time insights into strategic progress and enable data-driven decision making.',
      benefits: ['Real-time tracking', 'Data-driven insights', 'Course correction capability', 'Accountability mechanisms']
    }
  ];

  const keyBenefits = [
    'Faster strategy execution and time-to-market',
    'Improved organizational alignment and focus',
    'Enhanced change management capabilities',
    'Better resource allocation and utilization',
    'Increased stakeholder engagement and buy-in',
    'Stronger performance monitoring and accountability',
    'Sustainable competitive advantage',
    'Improved organizational agility and adaptability'
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-black' 
        : 'bg-white'
    }`}>
      {/* Hero Section */}
      <section className={`relative py-20 overflow-hidden ${
        isDarkMode
          ? 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700'
          : 'bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700'
      }`}>
        {isDarkMode && (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-pink-500/10 animate-pulse"></div>
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/30 rounded-full blur-xl animate-float"></div>
              <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-indigo-500/25 rounded-full blur-xl animate-float-delayed"></div>
              <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-cyan-500/25 rounded-full blur-xl animate-bounce-slow"></div>
            </div>
          </>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className={`text-4xl md:text-5xl font-bold mb-6 ${
                isDarkMode
                  ? 'bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x'
                  : 'text-white'
              }`}>
                Strategy Implementation
              </h1>
              <p className={`text-xl mb-8 ${
                isDarkMode
                  ? 'text-blue-100 drop-shadow-lg'
                  : 'text-purple-100'
              }`}>
                AIPD helps organizations move from vision to results by providing structured frameworks, change management support, and capability building that ensures strategic initiatives deliver measurable impact.
              </p>
              <Link
                to="/contact"
                className={`inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                  isDarkMode
                    ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40'
                    : 'bg-white text-purple-900 hover:bg-purple-50'
                }`}
              >
                Execute Your Strategy
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
            </div>
            <div className="flex justify-center">
              <ChartBarIcon className={`h-64 w-64 ${
                isDarkMode
                  ? 'text-purple-400/60 drop-shadow-2xl'
                  : 'text-purple-300'
              }`} />
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className={`py-20 ${
        isDarkMode
          ? 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-600'
          : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-8 ${
              isDarkMode
                ? 'bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent'
                : 'text-gray-900'
            }`}>
              From Vision to Results
            </h2>
            <p className={`text-lg max-w-4xl mx-auto ${
              isDarkMode
                ? 'text-gray-300'
                : 'text-gray-600'
            }`}>
              Many organizations struggle with the gap between strategic planning and execution. Our Strategy Implementation services bridge this gap by providing the frameworks, processes, and support needed to turn strategic vision into tangible results. We understand that successful strategy execution requires more than just good planning—it requires effective change management, stakeholder alignment, and continuous monitoring and adjustment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {implementationAreas.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <div key={index} className={`text-center p-6 rounded-xl transition-all duration-300 hover:scale-105 ${
                  isDarkMode
                    ? 'bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-purple-500/30'
                    : 'hover:bg-gray-50'
                }`}>
                  <div className={`rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 ${
                    isDarkMode
                      ? 'bg-gradient-to-br from-purple-500/20 to-cyan-500/20 backdrop-blur-sm border border-purple-500/30'
                      : 'bg-purple-100'
                  }`}>
                    <IconComponent className={`h-10 w-10 ${
                      isDarkMode
                        ? 'text-purple-400'
                        : 'text-purple-600'
                    }`} />
                  </div>
                  <h3 className={`text-xl font-bold mb-4 ${
                    isDarkMode
                      ? 'text-white'
                      : 'text-gray-900'
                  }`}>{area.title}</h3>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{area.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Implementation Frameworks */}
      <section className={`py-20 ${
        isDarkMode
          ? 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-600'
          : 'bg-gray-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-8 ${
              isDarkMode
                ? 'bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent'
                : 'text-gray-900'
            }`}>
              Our Implementation Frameworks
            </h2>
            <p className={`text-lg max-w-3xl mx-auto ${
              isDarkMode
                ? 'text-gray-300'
                : 'text-gray-600'
            }`}>
              We employ proven methodologies and frameworks that have been tested across diverse industries and organizational contexts.
            </p>
          </div>

          <div className="space-y-12">
            {frameworks.map((framework, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <h3 className={`text-2xl md:text-3xl font-bold mb-6 ${
                    isDarkMode
                      ? 'bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent'
                      : 'text-gray-900'
                  }`}>
                    {framework.title}
                  </h3>
                  <p className={`text-lg leading-relaxed mb-6 ${
                    isDarkMode
                      ? 'text-gray-300'
                      : 'text-gray-700'
                  }`}>
                    {framework.description}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {framework.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center">
                        <CheckCircleIcon className={`h-5 w-5 mr-3 flex-shrink-0 ${
                          isDarkMode
                            ? 'text-purple-400'
                            : 'text-purple-500'
                        }`} />
                        <span className={isDarkMode ? 'text-blue-200' : 'text-gray-700'}>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className={`rounded-lg p-8 transition-all duration-300 hover:scale-105 ${index % 2 === 1 ? 'lg:col-start-1' : ''} ${
                  isDarkMode
                    ? `bg-gradient-to-br ${index === 0 ? 'from-purple-900/40 to-purple-800/40' : index === 1 ? 'from-blue-900/40 to-blue-800/40' : 'from-green-900/40 to-green-800/40'} backdrop-blur-sm border border-white/10`
                    : `bg-gradient-to-br ${index === 0 ? 'from-purple-100 to-purple-200' : index === 1 ? 'from-blue-100 to-blue-200' : 'from-green-100 to-green-200'}`
                }`}>
                  <div className="text-center">
                    <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isDarkMode
                        ? `${index === 0 ? 'bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg shadow-purple-500/25' : index === 1 ? 'bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/25' : 'bg-gradient-to-br from-green-500 to-green-600 shadow-lg shadow-green-500/25'}`
                        : `${index === 0 ? 'bg-purple-500' : index === 1 ? 'bg-blue-500' : 'bg-green-500'}`
                    }`}>
                      <span className="text-3xl font-bold text-white">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h4 className={`text-xl font-bold mb-4 ${
                      isDarkMode
                        ? 'text-white'
                        : 'text-gray-900'
                    }`}>
                      {framework.title}
                    </h4>
                    <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                      Proven methodology for successful strategy execution
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className={`py-20 ${
        isDarkMode
          ? 'bg-gradient-to-br from-gray-900 via-purple-900/30 to-gray-900'
          : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className={`text-3xl md:text-4xl font-bold mb-8 ${
                isDarkMode
                  ? 'bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent'
                  : 'text-gray-900'
              }`}>
                Our Approach
              </h2>
              <div className="space-y-6">
                <p className={`text-lg leading-relaxed ${
                  isDarkMode
                    ? 'text-gray-300'
                    : 'text-gray-700'
                }`}>
                  We believe that successful strategy implementation requires a holistic approach that addresses not just the technical aspects of execution, but also the human and cultural dimensions of change. Our methodology is built on the understanding that strategies succeed or fail based on how well they are embraced and executed by people throughout the organization.
                </p>
                
                <p className={`text-lg leading-relaxed ${
                  isDarkMode
                    ? 'text-gray-300'
                    : 'text-gray-700'
                }`}>
                  We begin every engagement with a comprehensive assessment of your current strategic position, organizational capabilities, and implementation readiness. This allows us to design customized implementation plans that leverage your strengths while addressing potential barriers to success.
                </p>
                
                <p className={`text-lg leading-relaxed ${
                  isDarkMode
                    ? 'text-gray-300'
                    : 'text-gray-700'
                }`}>
                  Throughout the implementation process, we provide ongoing support, monitoring, and course correction to ensure that your strategic initiatives stay on track and deliver the intended results. Our goal is not just to help you implement your current strategy, but to build internal capabilities that enable continuous strategic success.
                </p>
              </div>
            </div>
            
            <div className={`rounded-lg p-8 transition-all duration-300 hover:scale-105 ${
              isDarkMode
                ? 'bg-blue-500/10 backdrop-blur-sm border border-blue-400/20 shadow-2xl shadow-blue-500/10'
                : 'bg-white shadow-lg'
            }`}>
              <h3 className={`text-2xl font-bold mb-6 ${
                isDarkMode
                  ? 'bg-gradient-to-r from-blue-100 to-blue-200 bg-clip-text text-transparent'
                  : 'text-gray-900'
              }`}>Key Benefits</h3>
              <div className="space-y-4">
                {keyBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircleIcon className={`h-6 w-6 mr-3 mt-0.5 flex-shrink-0 ${
                      isDarkMode
                        ? 'text-purple-400'
                        : 'text-purple-500'
                    }`} />
                    <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Process */}
      <section className={`py-20 ${
        isDarkMode
          ? 'bg-gradient-to-br from-gray-900 via-purple-900/30 to-gray-900'
          : 'bg-gray-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-8 ${
              isDarkMode
                ? 'bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent'
                : 'text-gray-900'
            }`}>
              Our Implementation Process
            </h2>
            <p className={`text-lg max-w-3xl mx-auto ${
              isDarkMode
                ? 'text-gray-300'
                : 'text-gray-600'
            }`}>
              We follow a structured, phased approach to strategy implementation that ensures systematic progress and measurable results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { step: '01', title: 'Assessment', description: 'Comprehensive evaluation of strategic readiness and organizational capabilities' },
              { step: '02', title: 'Planning', description: 'Detailed implementation roadmap with timelines, resources, and success metrics' },
              { step: '03', title: 'Alignment', description: 'Stakeholder engagement and organizational alignment around strategic priorities' },
              { step: '04', title: 'Execution', description: 'Systematic implementation with ongoing support and guidance' },
              { step: '05', title: 'Monitoring', description: 'Continuous tracking, evaluation, and course correction for optimal results' }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className={`text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 text-lg font-bold transition-all duration-300 hover:scale-105 ${
                  isDarkMode
                    ? 'bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg shadow-purple-500/25'
                    : 'bg-purple-600'
                }`}>
                  {phase.step}
                </div>
                <h3 className={`text-lg font-bold mb-4 ${
                  isDarkMode
                    ? 'text-white'
                    : 'text-gray-900'
                }`}>{phase.title}</h3>
                <p className={`text-sm ${
                  isDarkMode
                    ? 'text-gray-300'
                    : 'text-gray-600'
                }`}>{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className={`py-20 ${
        isDarkMode
          ? 'bg-gradient-to-br from-purple-900/50 via-gray-900 to-indigo-900/50'
          : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-8 ${
              isDarkMode
                ? 'bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent'
                : 'text-gray-900'
            }`}>
              Why Organizations Choose AIPD
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className={`rounded-lg p-8 text-center transition-all duration-300 hover:scale-105 ${
              isDarkMode
                ? 'bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-purple-500/30'
                : 'bg-gradient-to-br from-purple-50 to-purple-100'
            }`}>
              <LightBulbIcon className={`h-16 w-16 mx-auto mb-6 ${
                isDarkMode
                  ? 'text-purple-400'
                  : 'text-purple-600'
              }`} />
              <h3 className={`text-xl font-bold mb-4 ${
                isDarkMode
                  ? 'text-white'
                  : 'text-gray-900'
              }`}>Proven Methodology</h3>
              <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                Our implementation frameworks have been tested and refined across diverse industries and organizational contexts, ensuring reliable results.
              </p>
            </div>
            
            <div className={`rounded-lg p-8 text-center transition-all duration-300 hover:scale-105 ${
              isDarkMode
                ? 'bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-cyan-500/30'
                : 'bg-gradient-to-br from-blue-50 to-blue-100'
            }`}>
              <UserGroupIcon className={`h-16 w-16 mx-auto mb-6 ${
                isDarkMode
                  ? 'text-cyan-400'
                  : 'text-blue-600'
              }`} />
              <h3 className={`text-xl font-bold mb-4 ${
                isDarkMode
                  ? 'text-white'
                  : 'text-gray-900'
              }`}>Expert Guidance</h3>
              <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                Our team brings deep expertise in strategy execution, change management, and organizational development to every engagement.
              </p>
            </div>
            
            <div className={`rounded-lg p-8 text-center transition-all duration-300 hover:scale-105 ${
              isDarkMode
                ? 'bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-green-500/30'
                : 'bg-gradient-to-br from-green-50 to-green-100'
            }`}>
              <ArrowTrendingUpIcon className={`h-16 w-16 mx-auto mb-6 ${
                isDarkMode
                  ? 'text-green-400'
                  : 'text-green-600'
              }`} />
              <h3 className={`text-xl font-bold mb-4 ${
                isDarkMode
                  ? 'text-white'
                  : 'text-gray-900'
              }`}>Sustainable Results</h3>
              <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                We focus on building internal capabilities that enable organizations to continue executing strategies successfully long after our engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className={`relative py-20 overflow-hidden ${
        isDarkMode
          ? 'bg-gradient-to-br from-purple-900 via-indigo-900 to-black'
          : 'bg-purple-900'
      }`}>
        {isDarkMode && (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-pink-500/10 animate-pulse"></div>
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-float"></div>
              <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-cyan-500/20 rounded-full blur-xl animate-float-delayed"></div>
              <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-pink-500/20 rounded-full blur-xl animate-bounce-slow"></div>
            </div>
          </>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className={`text-3xl md:text-4xl font-bold mb-6 ${
            isDarkMode
              ? 'bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x'
              : 'text-white'
          }`}>
            Ready to Turn Your Strategy Into Results?
          </h2>
          <p className={`text-xl mb-8 max-w-3xl mx-auto ${
            isDarkMode
              ? 'text-gray-300 drop-shadow-lg'
              : 'text-purple-100'
          }`}>
            Let's work together to bridge the gap between your strategic vision and measurable business outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className={`inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                isDarkMode
                  ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40'
                  : 'bg-white text-purple-900 hover:bg-purple-50'
              }`}
            >
              Start Implementation
              <ArrowRightIcon className="h-5 w-5 ml-2" />
            </Link>
            <Link
              to="/services"
              className={`inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                isDarkMode
                  ? 'border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white'
                  : 'border-2 border-white text-white hover:bg-white hover:text-purple-900'
              }`}
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StrategyImplementation;