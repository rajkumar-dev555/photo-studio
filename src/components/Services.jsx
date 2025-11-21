import React from 'react'
import { Camera, Users, Heart, Calendar, Image, Video } from 'lucide-react'

const Services = ({ isDark }) => {
  const services = [
    {
      icon: <Users className="h-8 w-8" />,
      title: "Portrait Photography",
      description: "Professional headshots and personal portraits that capture your personality",
      price: "Starting at $150"
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Wedding Photography",
      description: "Capture your special day with beautiful, timeless wedding photography",
      price: "Starting at $800"
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "Event Photography",
      description: "Corporate events, parties, and celebrations professionally documented",
      price: "Starting at $200"
    },
    {
      icon: <Image className="h-8 w-8" />,
      title: "Product Photography",
      description: "High-quality product shots for e-commerce and marketing",
      price: "Starting at $100"
    },
    {
      icon: <Camera className="h-8 w-8" />,
      title: "Fashion Photography",
      description: "Creative fashion shoots and editorial photography",
      price: "Starting at $300"
    },
    {
      icon: <Video className="h-8 w-8" />,
      title: "Video Services",
      description: "Professional video production and cinematography",
      price: "Starting at $500"
    }
  ]

  return (
    <section id="services" className={`py-20 ${isDark ? 'bg-primary-900' : 'bg-white'}`}>
      <div className="container-max section-padding">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-medium text-accent-500">Our Services</span>
          </div>
          
          <h2 className={`text-4xl md:text-5xl font-bold font-serif mb-6 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Professional
            <span className="text-gradient"> Photography</span>
            <br />Services
          </h2>
          
          <p className={`text-lg max-w-2xl mx-auto ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            We offer a comprehensive range of photography services to meet all your needs, 
            from intimate portraits to grand celebrations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`p-8 rounded-xl transition-all duration-300 hover:transform hover:scale-105 ${
                isDark 
                  ? 'bg-primary-800 hover:bg-primary-700' 
                  : 'bg-gray-50 hover:bg-white'
              } shadow-lg border ${
                isDark ? 'border-primary-700' : 'border-gray-200'
              }`}
            >
              <div className="text-accent-500 mb-6">
                {service.icon}
              </div>
              
              <h3 className={`text-xl font-semibold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {service.title}
              </h3>
              
              <p className={`mb-6 leading-relaxed ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {service.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-accent-500 font-semibold">
                  {service.price}
                </span>
                <button className="text-accent-500 hover:text-accent-600 font-medium transition-colors">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="btn-primary">
            Book Your Session
          </button>
        </div>
      </div>
    </section>
  )
}

export default Services
