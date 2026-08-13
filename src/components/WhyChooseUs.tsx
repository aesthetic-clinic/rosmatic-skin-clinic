"use client";

const features = [
  {
    icon: "fa-award",
    title: "Expert Dermatologists",
    description:
      "Board-certified skin specialists with years of experience in aesthetic treatments.",
  },
  {
    icon: "fa-gem",
    title: "Premium Equipment",
    description:
      "Latest FDA-approved devices and technology for safe, effective results.",
  },
  {
    icon: "fa-handshake",
    title: "Personalized Care",
    description:
      "Customized treatment plans tailored to your unique skin type and goals.",
  },
  {
    icon: "fa-chart-line",
    title: "Proven Results",
    description:
      "Thousands of satisfied patients with visible, lasting transformations.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gradient-to-b from-peach-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-peach-500 font-medium uppercase tracking-wider mb-2">
            Why Rosmatic
          </p>
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We are committed to excellence in every aspect of patient care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group text-center p-8 rounded-3xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-peach-50 hover:border-peach-200"
            >
              <div className="w-20 h-20 bg-peach-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-gradient-to-r group-hover:from-peach-400 group-hover:to-pink-400 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
                <i
                  className={`fas ${feature.icon} text-peach-500 group-hover:text-white text-3xl transition-colors duration-300`}
                ></i>
              </div>
              <h3 className="font-[var(--font-playfair)] text-xl font-bold text-gray-900 mb-3 group-hover:text-peach-500 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
