"use client";

import { useEffect, useRef, useState } from "react";

interface StatItem {
  icon: string;
  number: number;
  label: string;
  suffix: string;
}

const stats: StatItem[] = [
  { icon: "fa-spa", number: 10, label: "Hydrafacial Reviews", suffix: "+" },
  { icon: "fa-syringe", number: 8, label: "Microneedling Reviews", suffix: "+" },
  { icon: "fa-bolt", number: 10, label: "Laser Hair Removal Reviews", suffix: "+" },
  { icon: "fa-tint", number: 8, label: "PRP Reviews", suffix: "+" },
  { icon: "fa-users", number: 31, label: "Cooperative Staff Reviews", suffix: "+" },
  { icon: "fa-radiation", number: 7, label: "Laser Treatment Reviews", suffix: "+" },
  { icon: "fa-user-md", number: 24, label: "Professional Team Reviews", suffix: "+" },
  { icon: "fa-star", number: 2, label: "Full Body Laser Reviews", suffix: "+" },
  { icon: "fa-clinic-medical", number: 6, label: "Aesthetic Clinic Reviews", suffix: "+" },
  { icon: "fa-magic", number: 5, label: "Tailored Treatments Reviews", suffix: "+" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [hasStarted, target]);

  return (
    <div ref={ref} className="text-3xl sm:text-4xl font-bold text-peach-500">
      {count}
      {suffix}
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-peach-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Patient Reviews
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            What our patients say about our services and treatments
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-6 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-peach-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-gradient-to-r group-hover:from-peach-400 group-hover:to-pink-400 transition-colors duration-300">
                <i
                  className={`fas ${stat.icon} text-peach-500 group-hover:text-white text-xl transition-colors duration-300`}
                ></i>
              </div>
              <Counter target={stat.number} suffix={stat.suffix} />
              <p className="text-gray-600 text-sm mt-2 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
