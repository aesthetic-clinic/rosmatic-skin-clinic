"use client";

import { useEffect, useRef } from "react";

export default function WelcomeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = sectionRef.current?.querySelectorAll(".scroll-animate");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Side */}
          <div className="scroll-animate">
            <p className="text-peach-500 font-medium mb-3 flex items-center gap-2">
              <i className="fas fa-star text-sm"></i>
              Welcome To Rosmatic
            </p>
            <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Skin, Laser &<br />Aesthetic Clinic
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              Welcome to Rosmatic Skin Clinic — your one-stop destination for
              advanced aesthetic and dermatological care. We offer a comprehensive
              range of treatments including hydrafacials, microneedling, laser
              hair removal, PRP therapy, body contouring, and weight management.
              Our clinic is equipped with state-of-the-art technology and staffed
              by skilled professionals dedicated to enhancing your natural beauty
              through personalized care.
            </p>
            <a
              href="#about"
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-8 py-3.5 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-lg"
            >
              View More About Us
            </a>
          </div>

          {/* Image Side */}
          <div className="scroll-animate">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/assets/banner_image.png"
                alt="Rosmatic Skin Clinic Interior"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
