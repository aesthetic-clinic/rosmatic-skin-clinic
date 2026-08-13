"use client";

import { useEffect, useRef } from "react";

export default function About() {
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
    <section id="about" className="py-20 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header — matching other sections */}
        <div className="text-center mb-16">
          <p className="text-peach-500 font-medium uppercase tracking-wider mb-2">
            About Us
          </p>
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Welcome to Rosmatic Skin Clinic
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Led by Dr. Sania Javaid — a top-rated Dermatologist with 10+ years
            of experience in clinical and aesthetic dermatology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="scroll-animate relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/assets/dr-sania-Javaid.png"
                alt="Dr. Sania Javaid - Dermatologist & Aesthetic Expert"
                className="w-full aspect-[4/3] object-cover object-top"
              />
            </div>
            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 border border-peach-100">
              <div className="text-center">
                <span className="text-3xl font-bold text-peach-500">10+</span>
                <p className="text-gray-600 text-sm">Years Experience</p>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-peach-200 rounded-full opacity-50 -z-10"></div>
          </div>

          {/* Content Side */}
          <div className="scroll-animate">
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              Dr. Sania Javaid is a highly experienced Dermatologist currently
              practicing at Rosmatic Skin, Laser & Dental Clinic in DHA Phase 3,
              Lahore. She holds an MBBS, MCPS in Dermatology, and a Diploma in
              Dermatology, along with certifications in Advanced Cosmetology and
              Advanced Injectables.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              With her expertise in clinical and aesthetic dermatology, Dr. Sania
              provides comprehensive care for a wide range of skin, hair, and
              nail conditions. From acne treatments and chemical peels to PRP
              therapy and advanced laser procedures — every treatment is
              personalized to deliver the best results for each patient.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                { icon: "fa-graduation-cap", text: "MBBS, MCPS (Dermatology)" },
                { icon: "fa-certificate", text: "Dip. in Dermatology" },
                { icon: "fa-magic", text: "Advanced Cosmetology" },
                { icon: "fa-syringe", text: "Advanced Injectables" },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-peach-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className={`fas ${item.icon} text-peach-500`}></i>
                  </div>
                  <span className="text-gray-700 font-medium text-sm">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/923204800368"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-peach-400 to-pink-400 hover:from-peach-500 hover:to-pink-500 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-lg shadow-peach-500/30"
            >
              <i className="fab fa-whatsapp text-lg"></i>
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
