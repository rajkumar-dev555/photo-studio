import React from 'react'
import { Camera, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react'

const Footer = ({ isDark }) => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    services: [
      { name: 'Portrait Photography', href: '#services' },
      { name: 'Wedding Photography', href: '#services' },
      { name: 'Event Photography', href: '#services' },
      { name: 'Product Photography', href: '#services' },
      { name: 'Video Services', href: '#services' }
    ],
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Team', href: '#about' },
      { name: 'Portfolio', href: '#gallery' },
      { name: 'Testimonials', href: '#testimonials' },
      { name: 'Contact', href: '#contact' }
    ],
    support: [
      { name: 'FAQ', href: '#faq' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Booking', href: '#booking' },
      { name: 'Cancellation Policy', href: '#policy' },
      { name: 'Privacy Policy', href: '#privacy' }
    ]
  }

  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: '#', label: 'Facebook' },
    { icon: <Instagram className="h-5 w-5" />, href: '#', label: 'Instagram' },
    { icon: <Twitter className="h-5 w-5" />, href: '#', label: 'Twitter' },
    { icon: <Youtube className="h-5 w-5" />, href: '#', label: 'YouTube' }
  ]

  return (
    <footer className={`${isDark ? 'bg-primary-900' : 'bg-gray-900'} text-white`}>
      <div className="container-max section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Camera className="h-8 w-8 text-accent-500" />
              <span className="text-xl font-bold font-serif">PhotoStudio</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Professional photography services that capture life's most precious moments. 
              Creating timeless memories with every click.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 bg-primary-800 hover:bg-accent-500 rounded-lg transition-colors duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-accent-500 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-accent-500 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-accent-500 mt-0.5" />
                <div>
                  <p className="text-gray-400">Email</p>
                  <a
                    href="mailto:info@photostudio.com"
                    className="text-white hover:text-accent-500 transition-colors"
                  >
                    info@photostudio.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-accent-500 mt-0.5" />
                <div>
                  <p className="text-gray-400">Phone</p>
                  <a
                    href="tel:+15551234567"
                    className="text-white hover:text-accent-500 transition-colors"
                  >
                    +1 (555) 123-4567
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-accent-500 mt-0.5" />
                <div>
                  <p className="text-gray-400">Address</p>
                  <p className="text-white">
                    123 Photography St<br />
                    Creative City, CC 12345
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} PhotoStudio. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#privacy" className="text-gray-400 hover:text-accent-500 transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-gray-400 hover:text-accent-500 transition-colors">
                Terms of Service
              </a>
              <a href="#cookies" className="text-gray-400 hover:text-accent-500 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
