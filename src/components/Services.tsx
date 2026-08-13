"use client";

import { useEffect, useRef } from "react";

interface Service {
  icon: string;
  title: string;
  description: string;
  image: string;
}

const services: Service[] = [
  {
    icon: "fa-spa",
    title: "Hydrafacial",
    description:
      "Deep cleansing, exfoliation, and hydration for glowing, rejuvenated skin in just one session.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop",
  },
  {
    icon: "fa-syringe",
    title: "Microneedling",
    description:
      "Stimulate collagen production and reduce scars, wrinkles, and pores for smoother skin.",
    image: "https://images.unsplash.com/photo-1761819920857-7edc5e808fd3?w=600&h=400&fit=crop",
  },
  {
    icon: "fa-bolt",
    title: "Laser Hair Removal",
    description:
      "Permanent hair reduction with advanced laser technology. Safe and effective for all skin types.",
    image: "/assets/laser-hair-removal.jpg",
  },
  {
    icon: "fa-tint",
    title: "PRP Treatment",
    description:
      "Platelet Rich Plasma therapy for natural skin rejuvenation and hair restoration.",
    image: "https://plus.unsplash.com/premium_photo-1674841253335-6c892a8b1dc1?w=600&h=400&fit=crop",
  },
  {
    icon: "fa-child",
    title: "Body Contouring",
    description:
      "Non-invasive body sculpting to reshape and tone your figure without surgery.",
    image: "https://images.unsplash.com/photo-1761819922058-d15028ed9817?w=600&h=400&fit=crop",
  },
  {
    icon: "fa-weight",
    title: "Weight Management",
    description:
      "Personalized weight loss programs combining science-backed treatments and expert guidance.",
    image: "https://plus.unsplash.com/premium_photo-1726876998600-ba6286df9c80?w=600&h=400&fit=crop",
  },
  {
    icon: "fa-tooth",
    title: "Dental Aesthetics",
    description:
      "Teeth whitening, veneers, and smile makeovers for a confident, beautiful smile.",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&h=400&fit=crop",
  },
  {
    icon: "fa-hand-sparkles",
    title: "Nail Treatments",
    description:
      "Professional nail care, art, and treatments for healthy, beautiful nails.",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=400&fit=crop",
  },
];

export default function Services() {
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
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll(".service-card");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-20 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-peach-500 font-medium uppercase tracking-wider mb-2">
            What We Offer
          </p>
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Premium Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Experience world-class aesthetic treatments tailored to your unique
            needs by our expert team.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card scroll-animate group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-peach-100 hover:border-peach-300"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="h-52 relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 w-11 h-11 bg-gradient-to-r from-peach-400 to-pink-400 rounded-full flex items-center justify-center shadow-lg">
                  <i className={`fas ${service.icon} text-white text-sm`}></i>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-[var(--font-playfair)] text-xl font-bold text-gray-900 mb-2 group-hover:text-peach-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
                <a
                  href="https://wa.me/923204800368"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-peach-500 font-medium text-sm hover:text-peach-600 transition-colors"
                >
                  Book Now <i className="fas fa-arrow-right text-xs"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
