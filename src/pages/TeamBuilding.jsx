import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { 
  UserGroupIcon, 
  HeartIcon, 
  LightBulbIcon, 
  ChatBubbleLeftRightIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  TrophyIcon
} from '@heroicons/react/24/outline';

const TeamBuilding = () => {
  const { isDarkMode } = useTheme();
  const teamBuildingAreas = [
    {
      title: 'Communication Excellence',
      description: 'Building effective communication channels and improving interpersonal relationships.',
      icon: ChatBubbleLeftRightIcon
    },
    {
      title: 'Collaborative Problem-Solving',
      description: 'Developing collective intelligence and innovative solution-finding capabilities.',
      icon: LightBulbIcon
    },
    {
      title: 'Trust & Relationships',
      description: 'Fostering deep trust and meaningful professional relationships within teams.',
      icon: HeartIcon
    },
    {
      title: 'High Performance Culture',
      description: 'Creating environments where teams consistently deliver exceptional results.',
      icon: TrophyIcon
    }
  ];

  const interventionTypes = [
    {
      title: 'Outdoor Team Challenges',
      description: 'Adventure-based learning experiences that build trust, communication, and collaborative problem-solving skills in dynamic outdoor environments.',
      features: ['Leadership rotation exercises', 'Trust-building activities', 'Problem-solving challenges', 'Reflection and debrief sessions']
    },
    {
      title: 'Workshop-Based Interventions',
      description: 'Structured indoor sessions focusing on specific team dynamics, communication patterns, and collaborative processes.',
      features: ['Team assessment and profiling', 'Communication style workshops', 'Conflict resolution training', 'Goal alignment sessions']
    },
    {
      title: 'Ongoing Team Coaching',
      description: 'Long-term support programs that provide continuous guidance and development for teams working on complex projects or undergoing change.',
      features: ['Regular coaching sessions', 'Performance monitoring', 'Skill development tracking', 'Continuous improvement planning']
    }
  ];

  const benefits = [
    'Enhanced team cohesion and unity',
    'Improved communication and collaboration',
    'Increased trust and psychological safety',
    'Better conflict resolution capabilities',
    'Higher levels of engagement and motivation',
    'Improved problem-solving and innovation',
    'Stronger collective accountability',
    'Enhanced adaptability to change'
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-green-900 to-black' 
        : 'bg-white'
    }`}>
      {/* Hero Section */}
      <section className={`relative py-20 overflow-hidden ${
        isDarkMode
          ? 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700'
          : 'bg-gradient-to-br from-green-900 via-green-800 to-green-700'
      }`}>
        {isDarkMode && (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-emerald-500/10 to-teal-500/10 animate-pulse"></div>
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
                  ? 'bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent animate-gradient-x'
                  : 'text-white'
              }`}>
                Team Building Development & Facilitation
              </h1>
              <p className={`text-xl mb-8 ${
                isDarkMode
                  ? 'text-blue-100 drop-shadow-lg'
                  : 'text-green-100'
              }`}>
                Through engaging and impactful team interventions, we help organizations build cohesive, high-performing teams that collaborate effectively and achieve exceptional results.
              </p>
              <Link
                to="/contact"
                className={`inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                  isDarkMode
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/40'
                    : 'bg-white text-green-900 hover:bg-green-50'
                }`}
              >
                Build Your Team
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
            </div>
            <div className="flex justify-center">
              <UserGroupIcon className={`h-64 w-64 ${
                isDarkMode
                  ? 'text-green-400/60 drop-shadow-2xl'
                  : 'text-green-300'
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
                ? 'bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent'
                : 'text-gray-900'
            }`}>
              Building Teams That Thrive
            </h2>
            <p className={`text-lg max-w-4xl mx-auto ${
              isDarkMode
                ? 'text-blue-200'
                : 'text-gray-600'
            }`}>
              In today's complex business environment, the ability to work effectively as a team is not just an advantage—it's essential for survival and success. Our team building programs go beyond traditional activities to create meaningful, lasting change in how teams function, communicate, and achieve their goals together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamBuildingAreas.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <div key={index} className={`text-center p-6 rounded-xl transition-all duration-300 hover:scale-105 ${
                  isDarkMode
                    ? 'bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-green-500/30'
                    : 'hover:bg-gray-50'
                }`}>
                  <div className={`rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 ${
                    isDarkMode
                      ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-sm border border-green-500/30'
                      : 'bg-green-100'
                  }`}>
                    <IconComponent className={`h-10 w-10 ${
                      isDarkMode
                        ? 'text-green-400'
                        : 'text-green-600'
                    }`} />
                  </div>
                  <h3 className={`text-xl font-bold mb-4 ${
                    isDarkMode
                      ? 'text-white'
                      : 'text-gray-900'
                  }`}>{area.title}</h3>
                  <p className={isDarkMode ? 'text-blue-200' : 'text-gray-600'}>{area.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Approach */}
      <section className={`py-20 ${
        isDarkMode
          ? 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-600'
          : 'bg-gray-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className={`text-3xl md:text-4xl font-bold mb-8 ${
                isDarkMode
                  ? 'bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent'
                  : 'text-gray-900'
              }`}>
                Our Philosophy
              </h2>
              <div className="space-y-6">
                <p className={`text-lg leading-relaxed ${
                  isDarkMode
                    ? 'text-blue-200'
                    : 'text-gray-700'
                }`}>
                  We believe that effective teams are built on a foundation of trust, clear communication, shared purpose, and mutual accountability. Our approach focuses on creating experiences that allow team members to discover these principles naturally through guided interaction and reflection.
                </p>
                
                <p className={`text-lg leading-relaxed ${
                  isDarkMode
                    ? 'text-gray-300'
                    : 'text-gray-700'
                }`}>
                  Every team building intervention is carefully designed to address the specific dynamics, challenges, and goals of your team. We use a combination of experiential learning, structured dialogue, and practical application to ensure that insights gained during our sessions translate into improved day-to-day collaboration.
                </p>
                
                <p className={`text-lg leading-relaxed ${
                  isDarkMode
                    ? 'text-gray-300'
                    : 'text-gray-700'
                }`}>
                  Our facilitators are skilled in creating safe spaces where team members can be vulnerable, honest, and open to growth. We understand that real team development happens when people feel psychologically safe to express their authentic selves and work through challenges together.
                </p>
              </div>
            </div>
            
            <div className={`rounded-lg p-8 ${
              isDarkMode
                ? 'bg-blue-500/10 backdrop-blur-sm border border-blue-400/20 shadow-2xl'
                : 'bg-white shadow-lg'
            }`}>
              <h3 className={`text-2xl font-bold mb-6 ${
                isDarkMode
                  ? 'text-blue-100'
                  : 'text-gray-900'
              }`}>Team Building Benefits</h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircleIcon className={`h-6 w-6 mr-3 mt-0.5 flex-shrink-0 ${
                      isDarkMode
                        ? 'text-green-400'
                        : 'text-green-500'
                    }`} />
                    <span className={isDarkMode ? 'text-blue-200' : 'text-gray-700'}>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intervention Types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Our Team Building Interventions
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We offer a variety of team building formats to meet different needs, preferences, and organizational contexts.
            </p>
          </div>

          <div className="space-y-12">
            {interventionTypes.map((intervention, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                    {intervention.title}
                  </h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    {intervention.description}
                  </p>
                  <div className="space-y-3">
                    {intervention.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className={`bg-gradient-to-br ${index === 0 ? 'from-green-100 to-green-200' : index === 1 ? 'from-blue-100 to-blue-200' : 'from-purple-100 to-purple-200'} rounded-lg p-8 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="text-center">
                    <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${index === 0 ? 'bg-green-500' : index === 1 ? 'bg-blue-500' : 'bg-purple-500'}`}>
                      <span className="text-3xl font-bold text-white">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-4">
                      {intervention.title}
                    </h4>
                    <p className="text-gray-600">
                      Tailored to your team's specific needs and organizational context
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Our Process
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We follow a structured approach to ensure maximum impact and sustainable results from every team building intervention.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Assessment', description: 'Comprehensive evaluation of team dynamics, challenges, and goals' },
              { step: '02', title: 'Design', description: 'Custom intervention design based on assessment findings and objectives' },
              { step: '03', title: 'Facilitation', description: 'Expert-led sessions with engaging activities and meaningful discussions' },
              { step: '04', title: 'Integration', description: 'Follow-up support to ensure insights are applied in daily work' }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="bg-green-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                  {phase.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{phase.title}</h3>
                <p className="text-gray-600">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className={`py-20 relative overflow-hidden ${
        isDarkMode
          ? 'bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900'
          : 'bg-green-900'
      }`}>
        {isDarkMode && (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-emerald-500/10 to-teal-500/10 animate-pulse" />
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-400/20 rounded-full blur-xl animate-float" />
              <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-indigo-400/20 rounded-full blur-xl animate-float-delayed" />
              <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-cyan-400/20 rounded-full blur-xl animate-bounce-slow" />
            </div>
          </>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className={`text-3xl md:text-4xl font-bold mb-6 ${
            isDarkMode
              ? 'bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent animate-gradient-x'
              : 'text-white'
          }`}>
            Ready to Build a High-Performing Team?
          </h2>
          <p className={`text-xl mb-8 max-w-3xl mx-auto ${
            isDarkMode
              ? 'text-blue-100 drop-shadow-lg'
              : 'text-green-100'
          }`}>
            Let's design a team building experience that transforms how your team works together and achieves extraordinary results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className={`inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                isDarkMode
                  ? 'bg-gradient-to-r from-white to-gray-100 text-green-900 shadow-lg shadow-white/25 hover:shadow-xl hover:shadow-white/40'
                  : 'bg-white text-green-900 hover:bg-green-50'
              }`}
            >
              Start Building Today
              <ArrowRightIcon className="h-5 w-5 ml-2" />
            </Link>
            <Link
              to="/services"
              className={`inline-flex items-center border-2 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                isDarkMode
                  ? 'border-green-400 text-green-400 hover:bg-green-400 hover:text-gray-900 shadow-lg shadow-green-400/25 hover:shadow-xl hover:shadow-green-400/40'
                  : 'border-white text-white hover:bg-white hover:text-green-900'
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

export default TeamBuilding;