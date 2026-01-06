import React, { useState } from 'react';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  MapPinIcon, 
  ClockIcon,
  PaperAirplaneIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { useTheme } from '../contexts/ThemeContext';

const Contact = () => {
  const { isDarkMode, colors } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        message: ''
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: PhoneIcon,
      title: 'Phone',
      details: ['+267 123 4567', '+267 987 6543'],
      description: 'Call us during business hours'
    },
    {
      icon: EnvelopeIcon,
      title: 'Email',
      details: ['info@aipd.co.bw', 'thabo@aipd.co.bw'],
      description: 'Send us an email anytime'
    },
    {
      icon: MapPinIcon,
      title: 'Address',
      details: ['Plot 123, Independence Avenue', 'Gaborone, Botswana'],
      description: 'Visit our office'
    },
    {
      icon: ClockIcon,
      title: 'Business Hours',
      details: ['Monday - Friday: 8:00 AM - 5:00 PM', 'Saturday: 9:00 AM - 1:00 PM'],
      description: 'We\'re here to help'
    }
  ];

  const services = [
    'Organisational & Personal Development',
    'Team Building Development & Facilitation',
    'Strategy Implementation',
    'Events Management',
    'Executive Coaching',
    'Leadership Development',
    'Other'
  ];

  return (
    <div 
      className="min-h-screen transition-all duration-300"
      style={{
        background: isDarkMode 
          ? colors.dark.background
          : colors.light.background
      }}
    >
      {/* Hero Section */}
      <section 
        className="text-white py-20 relative overflow-hidden"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.95) 50%, rgba(51, 65, 85, 0.95) 100%)'
            : 'linear-gradient(135deg, rgba(30, 64, 175, 0.9) 0%, rgba(29, 78, 216, 0.9) 50%, rgba(37, 99, 235, 0.9) 100%)'
        }}
      >
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div 
            className="absolute top-20 right-20 w-40 h-40 rounded-full opacity-20 animate-pulse"
            style={{
              background: isDarkMode 
                ? 'radial-gradient(circle, #06d6a0 0%, transparent 70%)'
                : 'radial-gradient(circle, #ffffff 0%, transparent 70%)'
            }}
          />
          <div 
            className="absolute bottom-20 left-20 w-32 h-32 rounded-full opacity-20 float"
            style={{
              background: isDarkMode 
                ? 'radial-gradient(circle, #4facfe 0%, transparent 70%)'
                : 'radial-gradient(circle, #ffffff 0%, transparent 70%)'
            }}
          />
          <div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10"
            style={{
              background: isDarkMode 
                ? 'conic-gradient(from 0deg, #06d6a0, #4facfe, #06d6a0)'
                : 'conic-gradient(from 0deg, #ffffff, #dbeafe, #ffffff)',
              animation: 'spin 20s linear infinite'
            }}
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 
              className="text-4xl md:text-5xl font-bold mb-6"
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
              Contact Us
            </h1>
            <p 
              className="text-xl md:text-2xl max-w-4xl mx-auto"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#dbeafe'
              }}
            >
              Ready to transform your organization? Let's start the conversation.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section 
        className="py-20 relative"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.8) 100%)'
            : 'linear-gradient(135deg, rgba(248, 250, 252, 0.9) 0%, rgba(241, 245, 249, 0.9) 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div 
              className="rounded-2xl p-8 backdrop-blur-lg border transition-all duration-300"
              style={{
                background: isDarkMode 
                  ? 'rgba(30, 41, 59, 0.3)'
                  : 'rgba(255, 255, 255, 0.7)',
                border: isDarkMode 
                  ? '1px solid rgba(6, 214, 160, 0.2)'
                  : '1px solid rgba(59, 130, 246, 0.2)',
                boxShadow: isDarkMode 
                  ? '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  : '0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.8)'
              }}
            >
              <h2 
                className="text-3xl font-bold mb-8"
                style={{
                  background: isDarkMode 
                    ? colors.dark.gradientAccent
                    : 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Get In Touch
              </h2>
              <p 
                className="text-lg mb-8"
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#64748b'
                }}
              >
                Ready to unlock your organization's potential? Fill out the form below and we'll get back to you within 24 hours.
              </p>

              {isSubmitted ? (
                <div 
                  className="rounded-lg p-8 text-center border transition-all duration-300"
                  style={{
                    background: isDarkMode 
                      ? 'rgba(6, 214, 160, 0.1)'
                      : 'rgba(34, 197, 94, 0.1)',
                    border: isDarkMode 
                      ? '1px solid rgba(6, 214, 160, 0.3)'
                      : '1px solid rgba(34, 197, 94, 0.3)',
                    boxShadow: isDarkMode 
                      ? '0 8px 32px rgba(6, 214, 160, 0.2)'
                      : '0 8px 32px rgba(34, 197, 94, 0.2)'
                  }}
                >
                  <CheckCircleIcon 
                    className="h-16 w-16 mx-auto mb-4"
                    style={{
                      color: isDarkMode ? '#06d6a0' : '#22c55e'
                    }}
                  />
                  <h3 
                    className="text-2xl font-bold mb-2"
                    style={{
                      color: isDarkMode ? '#06d6a0' : '#15803d'
                    }}
                  >
                    Thank You!
                  </h3>
                  <p 
                    style={{
                      color: isDarkMode ? colors.dark.textSecondary : '#16a34a'
                    }}
                  >
                    Your message has been sent successfully. We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label 
                        htmlFor="name" 
                        className="block text-sm font-medium mb-2"
                        style={{
                          color: isDarkMode ? colors.dark.textPrimary : '#374151'
                        }}
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg transition-all duration-300 backdrop-blur-sm"
                        style={{
                          background: isDarkMode 
                            ? 'rgba(51, 65, 85, 0.3)'
                            : 'rgba(255, 255, 255, 0.8)',
                          border: isDarkMode 
                            ? '1px solid rgba(6, 214, 160, 0.3)'
                            : '1px solid rgba(209, 213, 219, 0.8)',
                          color: isDarkMode ? colors.dark.textPrimary : '#111827'
                        }}
                        onFocus={(e) => {
                          if (isDarkMode) {
                            e.target.style.border = '1px solid rgba(6, 214, 160, 0.6)';
                            e.target.style.boxShadow = '0 0 0 3px rgba(6, 214, 160, 0.1)';
                          } else {
                            e.target.style.border = '1px solid #3b82f6';
                            e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                          }
                        }}
                        onBlur={(e) => {
                          if (isDarkMode) {
                            e.target.style.border = '1px solid rgba(6, 214, 160, 0.3)';
                          } else {
                            e.target.style.border = '1px solid rgba(209, 213, 219, 0.8)';
                          }
                          e.target.style.boxShadow = 'none';
                        }}
                        placeholder="Your full name"
                      />
                    </div>
                    
                    <div>
                      <label 
                        htmlFor="email" 
                        className="block text-sm font-medium mb-2"
                        style={{
                          color: isDarkMode ? colors.dark.textPrimary : '#374151'
                        }}
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg transition-all duration-300 backdrop-blur-sm"
                        style={{
                          background: isDarkMode 
                            ? 'rgba(51, 65, 85, 0.3)'
                            : 'rgba(255, 255, 255, 0.8)',
                          border: isDarkMode 
                            ? '1px solid rgba(6, 214, 160, 0.3)'
                            : '1px solid rgba(209, 213, 219, 0.8)',
                          color: isDarkMode ? colors.dark.textPrimary : '#111827'
                        }}
                        onFocus={(e) => {
                          if (isDarkMode) {
                            e.target.style.border = '1px solid rgba(6, 214, 160, 0.6)';
                            e.target.style.boxShadow = '0 0 0 3px rgba(6, 214, 160, 0.1)';
                          } else {
                            e.target.style.border = '1px solid #3b82f6';
                            e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                          }
                        }}
                        onBlur={(e) => {
                          if (isDarkMode) {
                            e.target.style.border = '1px solid rgba(6, 214, 160, 0.3)';
                          } else {
                            e.target.style.border = '1px solid rgba(209, 213, 219, 0.8)';
                          }
                          e.target.style.boxShadow = 'none';
                        }}
                        placeholder="your.email@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label 
                        htmlFor="company" 
                        className="block text-sm font-medium mb-2"
                        style={{
                          color: isDarkMode ? colors.dark.textPrimary : '#374151'
                        }}
                      >
                        Company/Organization
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg transition-all duration-300 backdrop-blur-sm"
                        style={{
                          background: isDarkMode 
                            ? 'rgba(51, 65, 85, 0.3)'
                            : 'rgba(255, 255, 255, 0.8)',
                          border: isDarkMode 
                            ? '1px solid rgba(6, 214, 160, 0.3)'
                            : '1px solid rgba(209, 213, 219, 0.8)',
                          color: isDarkMode ? colors.dark.textPrimary : '#111827'
                        }}
                        onFocus={(e) => {
                          if (isDarkMode) {
                            e.target.style.border = '1px solid rgba(6, 214, 160, 0.6)';
                            e.target.style.boxShadow = '0 0 0 3px rgba(6, 214, 160, 0.1)';
                          } else {
                            e.target.style.border = '1px solid #3b82f6';
                            e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                          }
                        }}
                        onBlur={(e) => {
                          if (isDarkMode) {
                            e.target.style.border = '1px solid rgba(6, 214, 160, 0.3)';
                          } else {
                            e.target.style.border = '1px solid rgba(209, 213, 219, 0.8)';
                          }
                          e.target.style.boxShadow = 'none';
                        }}
                        placeholder="Your organization"
                      />
                    </div>
                    
                    <div>
                      <label 
                        htmlFor="phone" 
                        className="block text-sm font-medium mb-2"
                        style={{
                          color: isDarkMode ? colors.dark.textPrimary : '#374151'
                        }}
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg transition-all duration-300 backdrop-blur-sm"
                        style={{
                          background: isDarkMode 
                            ? 'rgba(51, 65, 85, 0.3)'
                            : 'rgba(255, 255, 255, 0.8)',
                          border: isDarkMode 
                            ? '1px solid rgba(6, 214, 160, 0.3)'
                            : '1px solid rgba(209, 213, 219, 0.8)',
                          color: isDarkMode ? colors.dark.textPrimary : '#111827'
                        }}
                        onFocus={(e) => {
                          if (isDarkMode) {
                            e.target.style.border = '1px solid rgba(6, 214, 160, 0.6)';
                            e.target.style.boxShadow = '0 0 0 3px rgba(6, 214, 160, 0.1)';
                          } else {
                            e.target.style.border = '1px solid #3b82f6';
                            e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                          }
                        }}
                        onBlur={(e) => {
                          if (isDarkMode) {
                            e.target.style.border = '1px solid rgba(6, 214, 160, 0.3)';
                          } else {
                            e.target.style.border = '1px solid rgba(209, 213, 219, 0.8)';
                          }
                          e.target.style.boxShadow = 'none';
                        }}
                        placeholder="+267 123 4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label 
                      htmlFor="service" 
                      className="block text-sm font-medium mb-2"
                      style={{
                        color: isDarkMode ? colors.dark.textPrimary : '#374151'
                      }}
                    >
                      Service of Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg transition-all duration-300 backdrop-blur-sm"
                      style={{
                        background: isDarkMode 
                          ? 'rgba(51, 65, 85, 0.3)'
                          : 'rgba(255, 255, 255, 0.8)',
                        border: isDarkMode 
                          ? '1px solid rgba(6, 214, 160, 0.3)'
                          : '1px solid rgba(209, 213, 219, 0.8)',
                        color: isDarkMode ? colors.dark.textPrimary : '#111827'
                      }}
                      onFocus={(e) => {
                        if (isDarkMode) {
                          e.target.style.border = '1px solid rgba(6, 214, 160, 0.6)';
                          e.target.style.boxShadow = '0 0 0 3px rgba(6, 214, 160, 0.1)';
                        } else {
                          e.target.style.border = '1px solid #3b82f6';
                          e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                        }
                      }}
                      onBlur={(e) => {
                        if (isDarkMode) {
                          e.target.style.border = '1px solid rgba(6, 214, 160, 0.3)';
                        } else {
                          e.target.style.border = '1px solid rgba(209, 213, 219, 0.8)';
                        }
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <option value="">Select a service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label 
                      htmlFor="message" 
                      className="block text-sm font-medium mb-2"
                      style={{
                        color: isDarkMode ? colors.dark.textPrimary : '#374151'
                      }}
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg transition-all duration-300 backdrop-blur-sm resize-none"
                      style={{
                        background: isDarkMode 
                          ? 'rgba(51, 65, 85, 0.3)'
                          : 'rgba(255, 255, 255, 0.8)',
                        border: isDarkMode 
                          ? '1px solid rgba(6, 214, 160, 0.3)'
                          : '1px solid rgba(209, 213, 219, 0.8)',
                        color: isDarkMode ? colors.dark.textPrimary : '#111827'
                      }}
                      onFocus={(e) => {
                        if (isDarkMode) {
                          e.target.style.border = '1px solid rgba(6, 214, 160, 0.6)';
                          e.target.style.boxShadow = '0 0 0 3px rgba(6, 214, 160, 0.1)';
                        } else {
                          e.target.style.border = '1px solid #3b82f6';
                          e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                        }
                      }}
                      onBlur={(e) => {
                        if (isDarkMode) {
                          e.target.style.border = '1px solid rgba(6, 214, 160, 0.3)';
                        } else {
                          e.target.style.border = '1px solid rgba(209, 213, 219, 0.8)';
                        }
                        e.target.style.boxShadow = 'none';
                      }}
                      placeholder="Tell us about your organization's needs and how we can help..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center backdrop-blur-sm"
                    style={{
                      background: isDarkMode 
                        ? colors.dark.gradientAccent
                        : 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                      color: '#ffffff',
                      border: isDarkMode 
                        ? '1px solid rgba(6, 214, 160, 0.3)'
                        : '1px solid rgba(59, 130, 246, 0.3)',
                      boxShadow: isDarkMode 
                        ? '0 8px 32px rgba(6, 214, 160, 0.3)'
                        : '0 8px 32px rgba(59, 130, 246, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                      if (isDarkMode) {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 12px 40px rgba(6, 214, 160, 0.4)';
                      } else {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 12px 40px rgba(59, 130, 246, 0.4)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      if (isDarkMode) {
                        e.target.style.boxShadow = '0 8px 32px rgba(6, 214, 160, 0.3)';
                      } else {
                        e.target.style.boxShadow = '0 8px 32px rgba(59, 130, 246, 0.3)';
                      }
                    }}
                  >
                    Send Message
                    <PaperAirplaneIcon className="h-5 w-5 ml-2" />
                  </button>
                </form>
              )}
            </div>

            {/* Contact Information */}
            <div>
              <h2 
                className="text-3xl font-bold mb-8"
                style={{
                  background: isDarkMode 
                    ? colors.dark.gradientAccent
                    : 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Contact Information
              </h2>
              <p 
                className="text-lg mb-8"
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#64748b'
                }}
              >
                We're here to help you transform your organization. Reach out to us through any of the following channels.
              </p>

              <div className="space-y-8">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <div key={index} className="flex items-start">
                      <div 
                        className="rounded-lg p-3 mr-4 backdrop-blur-sm"
                        style={{
                          background: isDarkMode 
                            ? 'rgba(6, 214, 160, 0.1)'
                            : 'rgba(59, 130, 246, 0.1)',
                          border: isDarkMode 
                            ? '1px solid rgba(6, 214, 160, 0.2)'
                            : '1px solid rgba(59, 130, 246, 0.2)'
                        }}
                      >
                        <IconComponent 
                          className="h-6 w-6"
                          style={{
                            color: isDarkMode ? '#06d6a0' : '#3b82f6'
                          }}
                        />
                      </div>
                      <div>
                        <h3 
                          className="text-lg font-semibold mb-2"
                          style={{
                            color: isDarkMode ? colors.dark.textPrimary : '#111827'
                          }}
                        >
                          {info.title}
                        </h3>
                        {info.details.map((detail, detailIndex) => (
                          <p 
                            key={detailIndex} 
                            className="mb-1"
                            style={{
                              color: isDarkMode ? colors.dark.textSecondary : '#374151'
                            }}
                          >
                            {detail}
                          </p>
                        ))}
                        <p 
                          className="text-sm"
                          style={{
                            color: isDarkMode ? '#64748b' : '#6b7280'
                          }}
                        >
                          {info.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Additional Information */}
              <div 
                className="mt-12 rounded-lg p-6 backdrop-blur-sm border"
                style={{
                  background: isDarkMode 
                    ? 'rgba(30, 41, 59, 0.3)'
                    : 'rgba(248, 250, 252, 0.8)',
                  border: isDarkMode 
                    ? '1px solid rgba(6, 214, 160, 0.2)'
                    : '1px solid rgba(59, 130, 246, 0.2)'
                }}
              >
                <h3 
                  className="text-xl font-bold mb-4"
                  style={{
                    color: isDarkMode ? colors.dark.textPrimary : '#111827'
                  }}
                >
                  Why Choose AIPD?
                </h3>
                <ul className="space-y-3">
                  {[
                    'Over 20 years of experience in human capital development',
                    'Proven track record with leading African organizations',
                    'Customized solutions tailored to your specific needs',
                    'Ongoing support and partnership approach',
                    'Deep understanding of African business contexts'
                  ].map((point, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircleIcon 
                        className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0"
                        style={{
                          color: isDarkMode ? '#06d6a0' : '#22c55e'
                        }}
                      />
                      <span 
                        style={{
                          color: isDarkMode ? colors.dark.textSecondary : '#374151'
                        }}
                      >
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section 
        className="py-20"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, rgba(37, 99, 235, 0.8) 0%, rgba(59, 130, 246, 0.8) 100%)'
            : 'bg-gray-50'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 
              className="text-3xl font-bold mb-4"
              style={{
                background: isDarkMode 
                  ? colors.dark.gradientAccent
                  : 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Visit Our Office
            </h2>
            <p 
              className="text-lg"
              style={{
                color: isDarkMode ? colors.dark.textSecondary : '#64748b'
              }}
            >
              Located in the heart of Gaborone, we're easily accessible for in-person consultations.
            </p>
          </div>
          
          {/* Map Placeholder */}
          <div 
            className="rounded-lg h-96 flex items-center justify-center backdrop-blur-sm border"
            style={{
              background: isDarkMode 
                ? 'rgba(30, 41, 59, 0.3)'
                : 'rgba(229, 231, 235, 0.8)',
              border: isDarkMode 
                ? '1px solid rgba(6, 214, 160, 0.2)'
                : '1px solid rgba(209, 213, 219, 0.8)'
            }}
          >
            <div className="text-center">
              <MapPinIcon 
                className="h-16 w-16 mx-auto mb-4"
                style={{
                  color: isDarkMode ? '#06d6a0' : '#9ca3af'
                }}
              />
              <p 
                className="text-lg"
                style={{
                  color: isDarkMode ? colors.dark.textSecondary : '#4b5563'
                }}
              >
                Interactive Map Coming Soon
              </p>
              <p 
                style={{
                  color: isDarkMode ? '#64748b' : '#6b7280'
                }}
              >
                Plot 123, Independence Avenue, Gaborone, Botswana
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section 
        className="py-20 text-white"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, rgba(37, 99, 235, 0.95) 0%, rgba(59, 130, 246, 0.95) 50%, rgba(79, 172, 254, 0.95) 100%)'
            : 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #1d4ed8 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold mb-6"
            style={{
              background: isDarkMode 
                ? colors.dark.gradientAccent
                : 'linear-gradient(135deg, #ffffff 0%, #dbeafe 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            Ready to Begin Your Transformation Journey?
          </h2>
          <p 
            className="text-xl mb-8 max-w-3xl mx-auto"
            style={{
              color: isDarkMode ? colors.dark.textSecondary : '#dbeafe'
            }}
          >
            At AIPD, we don't just develop people—we develop Africa's future. Let's build your people, strengthen your strategy, and create sustainable success together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:info@aipd.co.bw"
              className="inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 backdrop-blur-sm"
              style={{
                background: isDarkMode 
                  ? 'rgba(255, 255, 255, 0.9)'
                  : '#ffffff',
                color: isDarkMode ? '#1e3a8a' : '#1e3a8a',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = isDarkMode ? 'rgba(255, 255, 255, 1)' : '#f8fafc';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = isDarkMode ? 'rgba(255, 255, 255, 0.9)' : '#ffffff';
              }}
            >
              Email Us Now
              <EnvelopeIcon className="h-5 w-5 ml-2" />
            </a>
            <a
              href="tel:+2671234567"
              className="inline-flex items-center px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 backdrop-blur-sm"
              style={{
                background: 'transparent',
                color: '#ffffff',
                border: '2px solid rgba(255, 255, 255, 0.8)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.9)';
                e.target.style.color = '#1e3a8a';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.color = '#ffffff';
              }}
            >
              Call Us Today
              <PhoneIcon className="h-5 w-5 ml-2" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;