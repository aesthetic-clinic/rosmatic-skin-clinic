"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello! I'm ${formData.name}.\n\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nMessage: ${formData.message}`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/923204800368?text=${encoded}`, "_blank");
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-peach-500 font-medium uppercase tracking-wider mb-2">
            Get In Touch
          </p>
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Contact Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Ready to start your transformation? Reach out to us today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-peach-50 rounded-3xl p-8 sm:p-10">
            <h3 className="font-[var(--font-playfair)] text-2xl font-bold text-gray-900 mb-6">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-5 py-4 rounded-xl border border-peach-200 focus:border-peach-500 focus:ring-2 focus:ring-peach-200 outline-none transition-all bg-white"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-5 py-4 rounded-xl border border-peach-200 focus:border-peach-500 focus:ring-2 focus:ring-peach-200 outline-none transition-all bg-white"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-5 py-4 rounded-xl border border-peach-200 focus:border-peach-500 focus:ring-2 focus:ring-peach-200 outline-none transition-all bg-white"
                />
              </div>
              <div>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-5 py-4 rounded-xl border border-peach-200 focus:border-peach-500 focus:ring-2 focus:ring-peach-200 outline-none transition-all bg-white resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-peach-400 to-pink-400 hover:from-peach-500 hover:to-pink-500 text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-peach-500/30 flex items-center justify-center gap-2"
              >
                <i className="fab fa-whatsapp text-xl"></i>
                Send via WhatsApp
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-start gap-4 p-6 bg-peach-50 rounded-2xl hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-r from-peach-400 to-pink-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-map-marker-alt text-white text-lg"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Our Location
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Plaza 134, Y Block, Sector Y DHA Phase 3, Lahore, 54000,
                    Pakistan
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-6 bg-peach-50 rounded-2xl hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-r from-peach-400 to-pink-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-phone-alt text-white text-lg"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Call Us
                  </h4>
                  <a
                    href="tel:03204800368"
                    className="text-gray-600 text-sm hover:text-peach-500 transition-colors"
                  >
                    0320-4800368
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4 p-6 bg-peach-50 rounded-2xl hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fab fa-whatsapp text-white text-lg"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    WhatsApp
                  </h4>
                  <a
                    href="https://wa.me/923204800368"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 text-sm hover:text-peach-500 transition-colors"
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4 p-6 bg-peach-50 rounded-2xl hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-r from-peach-400 to-pink-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-clock text-white text-lg"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Working Hours
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Monday - Saturday: 10:00 AM - 8:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-gradient-to-r from-peach-400 to-pink-400 rounded-2xl p-6 text-white">
              <h4 className="font-semibold text-lg mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/rosmaticclinic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  aria-label="Instagram"
                >
                  <i className="fab fa-instagram text-xl"></i>
                </a>
                <a
                  href="https://www.facebook.com/drsaniajavaid"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  aria-label="Facebook"
                >
                  <i className="fab fa-facebook-f text-xl"></i>
                </a>
                <a
                  href="https://wa.me/923204800368"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  aria-label="WhatsApp"
                >
                  <i className="fab fa-whatsapp text-xl"></i>
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-peach-100 h-48">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.869372327859!2d74.37438337469433!3d31.472779349493468!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391907d7019fbc0f%3A0xcc8ea29310ceb217!2sRosmatic%20Skin%20Clinic!5e0!3m2!1sen!2sus!4v1786635263110!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Rosmatic Skin Clinic Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
