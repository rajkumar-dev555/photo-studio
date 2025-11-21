import React, { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const Gallery = ({ isDark }) => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  // High-quality gallery images - professional photography examples
  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=1200&h=800&fit=crop&q=80",
      alt: "Professional Portrait Photography",
      category: "Portraits"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=800&fit=crop&q=80",
      alt: "Elegant Wedding Photography",
      category: "Weddings"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=1200&h=800&fit=crop&q=80",
      alt: "Corporate Event Photography",
      category: "Events"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=800&fit=crop&q=80",
      alt: "High-End Product Photography",
      category: "Products"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1200&h=800&fit=crop&q=80",
      alt: "Creative Fashion Photography",
      category: "Fashion"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=800&fit=crop&q=80",
      alt: "Professional Corporate Photography",
      category: "Corporate"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=800&fit=crop&q=80",
      alt: "Lifestyle Photography",
      category: "Lifestyle"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200&h=800&fit=crop&q=80",
      alt: "Family Portrait Photography",
      category: "Family"
    }
  ]

  const categories = ["All", "Portraits", "Weddings", "Events", "Products", "Fashion", "Corporate", "Lifestyle", "Family"]
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory)

  const openModal = (image, index) => {
    setSelectedImage(image)
    setCurrentIndex(index)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % filteredImages.length
    setCurrentIndex(nextIndex)
    setSelectedImage(filteredImages[nextIndex])
  }

  const prevImage = () => {
    const prevIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1
    setCurrentIndex(prevIndex)
    setSelectedImage(filteredImages[prevIndex])
  }

  return (
    <section id="gallery" className={`py-20 ${isDark ? 'bg-primary-800' : 'bg-gray-100'}`}>
      <div className="container-max section-padding">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-medium text-accent-500">Our Work</span>
          </div>
          
          <h2 className={`text-4xl md:text-5xl font-bold font-serif mb-6 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Portfolio
            <span className="text-gradient"> Gallery</span>
          </h2>
          
          <p className={`text-lg max-w-2xl mx-auto mb-8 ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Explore our collection of professional photography work across different categories.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-accent-500 text-white'
                  : isDark
                  ? 'bg-primary-700 text-gray-300 hover:bg-primary-600'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg"
              onClick={() => openModal(image, index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white">
                  <p className="font-semibold">{image.category}</p>
                  <p className="text-sm opacity-90">Click to view</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 text-white hover:text-gray-300 transition-colors"
              >
                <X className="h-8 w-8" />
              </button>
              
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
              >
                <ChevronLeft className="h-8 w-8" />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
              >
                <ChevronRight className="h-8 w-8" />
              </button>
              
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-semibold">{selectedImage.alt}</p>
                <p className="text-sm opacity-90">{selectedImage.category}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Gallery
