import React, { useState } from 'react';
import { X, ZoomIn, Eye } from 'lucide-react';
import { SectionEyebrow } from '../components/SharedUI';

export default function Gallery() {
  const images = [
    {
      src: "/images/hospital-building.png",
      alt: "Urovita Hospital Building - Main Facade",
      category: "Exterior"
    },
    {
      src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
      alt: "Spacious OPD Waiting Area & Reception",
      category: "Interior"
    },
    {
      src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&h=600&fit=crop",
      alt: "State-of-the-art Urology Diagnostic Setup",
      category: "Equipment"
    },
    {
      src: "https://images.unsplash.com/photo-1584515901367-f1c27b1f5131?w=800&h=600&fit=crop",
      alt: "Advanced Modular Operation Theatre",
      category: "OT"
    },
    {
      src: "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?w=800&h=600&fit=crop",
      alt: "Patient ICU Care Unit",
      category: "ICU"
    },
    {
      src: "https://images.unsplash.com/photo-1551884831-b5907ad1a6f7?w=800&h=600&fit=crop",
      alt: "OPD Consultation Chamber",
      category: "OPD"
    },
    {
      src: "https://images.unsplash.com/photo-1586773860418-d3b3de97e963?w=800&h=600&fit=crop",
      alt: "Nursing Station & Emergency Counter",
      category: "Interior"
    },
    {
      src: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=800&h=600&fit=crop",
      alt: "Patient Recovery Room Suite",
      category: "Rooms"
    }
  ];

  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImg, setLightboxImg] = useState(null);

  const categories = ["All", "Exterior", "Interior", "OT", "ICU", "Rooms", "Equipment"];

  const filteredImages = activeCategory === "All"
    ? images
    : images.filter(img => img.category === activeCategory);

  return (
    <div className="bg-white">
      {/* 1. Header Hero */}
      <section className="bg-brand-skyTint/40 border-b border-brand-border py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <SectionEyebrow className="text-center">Hospital Media</SectionEyebrow>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight mb-4">
            Urovita Photo Gallery
          </h1>
          <p className="text-sm sm:text-base text-brand-textBody max-w-xl mx-auto leading-relaxed font-semibold">
            Explore our advanced infrastructure, sterile operation theatres, cozy wards, and clean consultation spaces.
          </p>
        </div>
      </section>

      {/* 2. Gallery Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-brand-blue text-white shadow-md"
                  : "bg-brand-skyTint/40 text-brand-navy hover:bg-brand-skyTint"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredImages.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setLightboxImg(img)}
              className="group cursor-pointer rounded-2xl overflow-hidden border border-brand-border shadow-sm bg-brand-skyTint relative aspect-[4/3]"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-brand-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                <ZoomIn className="w-8 h-8 text-white mb-2" />
                <span className="text-xs uppercase font-extrabold text-brand-skyTint tracking-wider mb-1">
                  {img.category}
                </span>
                <span className="text-white text-xs font-bold leading-snug px-2">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="py-20 text-center text-brand-textBody font-medium text-sm">
            No images available in this category.
          </div>
        )}
      </section>

      {/* Lightbox Overlay */}
      {lightboxImg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy/90 backdrop-blur-sm animate-fade-in">
          {/* Close button */}
          <button
            onClick={() => setLightboxImg(null)}
            className="absolute top-4 right-4 text-white hover:bg-white/10 p-2.5 rounded-full transition-colors z-50 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Click outside to close */}
          <div className="absolute inset-0" onClick={() => setLightboxImg(null)} />

          {/* Image container */}
          <div className="relative max-w-4xl w-full z-10 flex flex-col items-center">
            <img
              src={lightboxImg.src}
              alt={lightboxImg.alt}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl border border-white/10 object-contain shadow-2xl"
            />
            <div className="text-center mt-4">
              <span className="text-[10px] uppercase font-extrabold text-brand-blue bg-white px-2.5 py-1 rounded-full tracking-wider">
                {lightboxImg.category}
              </span>
              <p className="text-white font-bold text-sm sm:text-base mt-2 px-4 max-w-xl mx-auto">
                {lightboxImg.alt}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
