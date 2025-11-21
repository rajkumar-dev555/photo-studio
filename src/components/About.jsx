import React, { useState } from 'react'
import { Award, Users, Camera, Heart } from 'lucide-react'
import AboutModal from './AboutModal'

const About = ({ isDark }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const features = [
    {
      icon: <Award className="h-8 w-8" />,
      title: "Award Winning",
      description: "Recognized for excellence in professional photography"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Client Focused",
      description: "Dedicated to bringing your vision to life"
    },
    {
      icon: <Camera className="h-8 w-8" />,
      title: "Modern Equipment",
      description: "Latest technology for stunning results"
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Passionate",
      description: "Love for photography shows in every shot"
    }
  ]

  return (
    <section id="about" className={`py-20 ${isDark ? 'bg-primary-800' : 'bg-gray-100'}`}>
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="inline-block bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-2 mb-6">
              <span className="text-sm font-medium text-accent-500">About Us</span>
            </div>
            
            <h2 className={`text-4xl md:text-5xl font-bold font-serif mb-6 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Crafting Visual
              <span className="text-gradient"> Stories</span>
            </h2>
            
            <p className={`text-lg mb-6 leading-relaxed ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              With over 5 years of experience in professional photography, we specialize in 
              capturing life's most precious moments. Our passion for visual storytelling 
              drives us to create images that not only look beautiful but also tell your 
              unique story.
            </p>
            
            <p className={`text-lg mb-8 leading-relaxed ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              From intimate portraits to grand celebrations, we approach each project with 
              creativity, professionalism, and an unwavering commitment to excellence.
            </p>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="btn-primary"
            >
              Learn More About Us
            </button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl transition-all duration-300 hover:transform hover:scale-105 ${
                  isDark 
                    ? 'bg-primary-700 hover:bg-primary-600' 
                    : 'bg-white hover:bg-gray-50'
                } shadow-lg`}
              >
                <div className="text-accent-500 mb-4">
                  {feature.icon}
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {feature.title}
                </h3>
                <p className={`${
                  isDark ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Modal */}
      <AboutModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        isDark={isDark} 
      />
    </section>
  )
}

export default About
