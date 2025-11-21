import React from 'react'
import { Camera, ArrowRight, Star } from 'lucide-react'

const Hero = ({ isDark }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=1920&h=1080&fit=crop&crop=center')`
          }}
        ></div>
        {/* Additional overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40"></div>
        <div className={`absolute inset-0 ${
          isDark ? 'bg-primary-900/85' : 'bg-white/85'
        }`}></div>
        <div className="w-full h-full bg-gradient-to-br from-accent-500/30 via-transparent to-primary-800/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container-max section-padding text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-2 mb-8">
            <Star className="h-4 w-4 text-accent-500" />
            <span className="text-sm font-medium text-accent-500">Professional Photography</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold font-serif mb-6 animate-fade-in">
            <span className={`${isDark ? 'text-white' : 'text-gray-900'} drop-shadow-lg`}>
              Capture Your
            </span>
            <br />
            <span className="text-gradient drop-shadow-lg">Perfect Moments</span>
          </h1>

          {/* Subtitle */}
          <p className={`text-xl md:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Professional photography services that bring your vision to life. 
            From portraits to events, we create timeless memories.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button className="btn-primary flex items-center space-x-2 group">
              <span>View Portfolio</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn-secondary">
              Book Session
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-500 mb-2">500+</div>
              <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Happy Clients
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-500 mb-2">5+</div>
              <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Years Experience
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-500 mb-2">1000+</div>
              <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Photos Captured
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <Camera className="h-8 w-8 text-accent-500/30" />
      </div>
      <div className="absolute bottom-20 right-10 animate-float" style={{ animationDelay: '2s' }}>
        <Camera className="h-6 w-6 text-accent-500/20" />
      </div>
    </section>
  )
}

export default Hero
