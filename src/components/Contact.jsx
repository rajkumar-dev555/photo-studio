import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send, Clock, CheckCircle } from 'lucide-react'

const Contact = ({ isDark }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app, you would send this data to your backend
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      details: "info@photostudio.com",
      link: "mailto:info@photostudio.com"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone",
      details: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Location",
      details: "123 Photography St, Creative City, CC 12345",
      link: "https://maps.google.com"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Hours",
      details: "Mon-Fri: 9AM-6PM, Sat: 10AM-4PM",
      link: null
    }
  ]

  return (
    <section id="contact" className={`py-20 ${isDark ? 'bg-primary-900' : 'bg-white'}`}>
      <div className="container-max section-padding">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-medium text-accent-500">Get In Touch</span>
          </div>
          
          <h2 className={`text-4xl md:text-5xl font-bold font-serif mb-6 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Let's Create
            <span className="text-gradient"> Together</span>
          </h2>
          
          <p className={`text-lg max-w-2xl mx-auto ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Ready to capture your special moments? Get in touch with us to discuss your photography needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className={`text-2xl font-bold mb-8 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Contact Information
            </h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="text-accent-500 mt-1">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className={`font-semibold mb-1 ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      {info.title}
                    </h4>
                    {info.link ? (
                      <a
                        href={info.link}
                        className={`transition-colors hover:text-accent-500 ${
                          isDark ? 'text-gray-300' : 'text-gray-600'
                        }`}
                      >
                        {info.details}
                      </a>
                    ) : (
                      <p className={`${
                        isDark ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {info.details}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Response */}
            <div className={`mt-8 p-6 rounded-xl ${
              isDark ? 'bg-primary-800' : 'bg-gray-50'
            }`}>
              <h4 className={`font-semibold mb-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Quick Response
              </h4>
              <p className={`${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                We typically respond to all inquiries within 24 hours. 
                For urgent requests, please call us directly.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className={`text-2xl font-bold mb-8 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Send us a Message
            </h3>
            
            {isSubmitted ? (
              <div className={`p-8 rounded-xl text-center ${
                isDark ? 'bg-green-900/20 border border-green-500/20' : 'bg-green-50 border border-green-200'
              }`}>
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-green-500 mb-2">
                  Message Sent!
                </h4>
                <p className={`${
                  isDark ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Thank you for your message. We'll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                        isDark
                          ? 'bg-primary-800 border-primary-600 text-white focus:border-accent-500'
                          : 'bg-white border-gray-300 text-gray-900 focus:border-accent-500'
                      } focus:outline-none focus:ring-2 focus:ring-accent-500/20`}
                    />
                  </div>
                  
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                        isDark
                          ? 'bg-primary-800 border-primary-600 text-white focus:border-accent-500'
                          : 'bg-white border-gray-300 text-gray-900 focus:border-accent-500'
                      } focus:outline-none focus:ring-2 focus:ring-accent-500/20`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                        isDark
                          ? 'bg-primary-800 border-primary-600 text-white focus:border-accent-500'
                          : 'bg-white border-gray-300 text-gray-900 focus:border-accent-500'
                      } focus:outline-none focus:ring-2 focus:ring-accent-500/20`}
                    />
                  </div>
                  
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Service Type
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border transition-colors ${
                        isDark
                          ? 'bg-primary-800 border-primary-600 text-white focus:border-accent-500'
                          : 'bg-white border-gray-300 text-gray-900 focus:border-accent-500'
                      } focus:outline-none focus:ring-2 focus:ring-accent-500/20`}
                    >
                      <option value="">Select a service</option>
                      <option value="portrait">Portrait Photography</option>
                      <option value="wedding">Wedding Photography</option>
                      <option value="event">Event Photography</option>
                      <option value="product">Product Photography</option>
                      <option value="fashion">Fashion Photography</option>
                      <option value="video">Video Services</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className={`w-full px-4 py-3 rounded-lg border transition-colors resize-none ${
                      isDark
                        ? 'bg-primary-800 border-primary-600 text-white focus:border-accent-500'
                        : 'bg-white border-gray-300 text-gray-900 focus:border-accent-500'
                    } focus:outline-none focus:ring-2 focus:ring-accent-500/20`}
                    placeholder="Tell us about your photography needs..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
