"use client";

import { useState, useEffect, useCallback } from "react";

const slides = [
  {
    image: "https://plus.unsplash.com/premium_photo-1682145288913-979906a9ebc8?w=1600&h=900&fit=crop",
    heading: "One-Stop-Solution\nfor All Your",
    subtitle: "Skin | Hair | Nails | Body Contouring | Weight Management | Dental Aesthetics",
    description:
      "The Slimming Solution — Transform your look with our premium aesthetic treatments by expert dermatologists.",
  },
  {
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1600&h=900&fit=crop",
    heading: "Advanced Skin\nTreatments",
    subtitle: "Hydrafacial | Microneedling | PRP | Chemical Peels",
    description:
      "Experience world-class facial treatments that rejuvenate, hydrate, and bring out your natural glow.",
  },
  {
    image: "https://images.unsplash.com/photo-1761819922058-d15028ed9817?w=1600&h=900&fit=crop",
    heading: "Body Contouring\n& Wellness",
    subtitle: "Non-Invasive | RF Lifting | Weight Management",
    description:
      "Reshape and tone your figure with our advanced non-invasive body sculpting treatments.",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Slider Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.heading.replace("\n", " ")}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div
            className={`max-w-2xl transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* Heading */}
            <h1 className="font-[var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-[1.1] whitespace-pre-line">
              {slides[currentSlide].heading.split("\n").map((line, i) => (
                <span key={i}>
                  {i === 1 ? (
                    <span className="text-peach-300">{line}</span>
                  ) : (
                    line
                  )}
                  {i === 0 && <br />}
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <p className="text-peach-200 text-sm sm:text-base font-medium tracking-wide mb-6">
              {slides[currentSlide].subtitle}
            </p>

            {/* Description */}
            <p className="text-white/70 text-base sm:text-lg mb-10 max-w-xl leading-relaxed">
              {slides[currentSlide].description}
            </p>

            {/* Buttons */}
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/923204800368"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-peach-400 to-pink-400 hover:from-peach-500 hover:to-pink-500 text-white px-8 py-3.5 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-xl shadow-peach-500/30 flex items-center gap-2"
              >
                <i className="fab fa-whatsapp text-lg"></i>
                Book Now
              </a>
              <a
                href="#contact"
                className="border border-white/40 text-white hover:bg-white/10 px-8 py-3.5 rounded-full font-medium transition-all duration-300"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Slider Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
        aria-label="Previous slide"
      >
        <i className="fas fa-chevron-left text-2xl"></i>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
        aria-label="Next slide"
      >
        <i className="fas fa-chevron-right text-2xl"></i>
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-white w-8"
                : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
