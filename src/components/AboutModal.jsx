import React from 'react'
import { X, Camera, Award, Users, Heart, Star, CheckCircle } from 'lucide-react'

const AboutModal = ({ isOpen, onClose, isDark }) => {
  if (!isOpen) return null

  // Prevent body scroll when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const features = [
    {
      icon: <Award className="h-6 w-6" />,
      title: "Award Winning",
      description: "Recognized by Photography Association 2023"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "500+ Happy Clients",
      description: "Satisfied customers across the city"
    },
    {
      icon: <Camera className="h-6 w-6" />,
      title: "Professional Equipment",
      description: "Latest Canon & Sony cameras and lenses"
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Passionate Team",
      description: "Love for photography in every shot"
    }
  ]

  const services = [
    "Portrait Photography",
    "Wedding Photography", 
    "Event Photography",
    "Product Photography",
    "Fashion Photography",
    "Video Production"
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Wedding Client",
      text: "Amazing work! They captured every special moment perfectly.",
      rating: 5
    },
    {
      name: "Mike Chen",
      role: "Corporate Client", 
      text: "Professional, creative, and delivered exactly what we needed.",
      rating: 5
    }
  ]

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className={`relative max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl transform transition-all duration-300 animate-fade-in ${
        isDark ? 'bg-primary-800' : 'bg-white'
      }`}>
        {/* Header */}
        <div className={`sticky top-0 z-10 p-6 border-b ${
          isDark ? 'border-primary-700 bg-primary-800' : 'border-gray-200 bg-white'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Camera className="h-8 w-8 text-accent-500" />
              <h2 className={`text-2xl font-bold font-serif ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                About PhotoStudio
              </h2>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                isDark ? 'text-gray-400 hover:text-white hover:bg-primary-700' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Hero Image */}
          <div className="relative h-64 rounded-xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1554048612-b6a482b5d2ba?w=800&h=400&fit=crop"
              alt="Professional Photography Studio"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="text-xl font-semibold">Professional Photography Studio</h3>
              <p className="text-sm opacity-90">Creating memories that last a lifetime</p>
            </div>
          </div>

          {/* Story Section */}
          <div>
            <h3 className={`text-xl font-semibold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Our Story
            </h3>
            <p className={`leading-relaxed ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Founded in 2018, PhotoStudio has been dedicated to capturing life's most precious moments. 
              Our team of professional photographers combines technical expertise with creative vision to 
              deliver stunning images that tell your unique story. From intimate portraits to grand celebrations, 
              we approach each project with passion, professionalism, and an unwavering commitment to excellence.
            </p>
          </div>

          {/* Features Grid */}
          <div>
            <h3 className={`text-xl font-semibold mb-6 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Why Choose Us
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg ${
                    isDark ? 'bg-primary-700' : 'bg-gray-50'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="text-accent-500 mt-1">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className={`font-semibold mb-1 ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}>
                        {feature.title}
                      </h4>
                      <p className={`text-sm ${
                        isDark ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className={`text-xl font-semibold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Our Services
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {services.map((service, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg text-center ${
                    isDark ? 'bg-primary-700' : 'bg-gray-50'
                  }`}
                >
                  <CheckCircle className="h-5 w-5 text-accent-500 mx-auto mb-2" />
                  <p className={`text-sm font-medium ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {service}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <h3 className={`text-xl font-semibold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              What Our Clients Say
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg ${
                    isDark ? 'bg-primary-700' : 'bg-gray-50'
                  }`}
                >
                  <div className="flex items-center mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className={`text-sm mb-3 ${
                    isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p className={`font-semibold text-sm ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      {testimonial.name}
                    </p>
                    <p className={`text-xs ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gallery Preview */}
          <div>
            <h3 className={`text-xl font-semibold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Recent Work
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop",
                "https://images.unsplash.com/photo-1519741497674-611481863552?w=300&h=300&fit=crop",
                "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=300&h=300&fit=crop",
                "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=300&fit=crop"
              ].map((image, index) => (
                <div key={index} className="relative group cursor-pointer">
                  <img
                    src={image}
                    alt={`Portfolio ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                    <Camera className="h-6 w-6 text-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`p-6 border-t ${
          isDark ? 'border-primary-700 bg-primary-800' : 'border-gray-200 bg-gray-50'
        }`}>
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div className="text-center sm:text-left">
              <p className={`font-semibold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Ready to work with us?
              </p>
              <p className={`text-sm ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Contact us today to discuss your photography needs
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="btn-secondary"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onClose()
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-primary"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutModal
