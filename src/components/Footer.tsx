export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <a href="#home">
              <img
                src="/assets/logo.png"
                alt="Rosmatic Skin Clinic"
                className="h-12 w-auto mb-4"
              />
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Premium skin and aesthetic clinic offering world-class treatments
              for skin, hair, nails, and body contouring in Lahore, Pakistan.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/rosmaticclinic"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-gradient-to-r hover:from-peach-400 hover:to-pink-400 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="https://www.facebook.com/drsaniajavaid"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-gradient-to-r hover:from-peach-400 hover:to-pink-400 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="https://wa.me/923204800368"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-green-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="WhatsApp"
              >
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Services", "Before & After", "About", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                      className="text-gray-400 hover:text-peach-300 transition-colors text-sm flex items-center gap-2"
                    >
                      <i className="fas fa-chevron-right text-xs text-peach-400"></i>
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Our Services</h4>
            <ul className="space-y-3">
              {[
                "Hydrafacial",
                "Microneedling",
                "Laser Hair Removal",
                "PRP Treatment",
                "Body Contouring",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-peach-300 transition-colors text-sm flex items-center gap-2"
                  >
                    <i className="fas fa-chevron-right text-xs text-peach-400"></i>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <i className="fas fa-map-marker-alt text-peach-300 mt-1"></i>
                <p className="text-gray-400 text-sm">
                  Plaza 134, Y Block, Sector Y DHA Phase 3, Lahore, 54000
                </p>
              </div>
              <div className="flex items-center gap-3">
                <i className="fas fa-phone-alt text-peach-300"></i>
                <a
                  href="tel:03204800368"
                  className="text-gray-400 hover:text-peach-300 transition-colors text-sm"
                >
                  0320-4800368
                </a>
              </div>
              <div className="flex items-center gap-3">
                <i className="fab fa-whatsapp text-peach-300"></i>
                <a
                  href="https://wa.me/923204800368"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-peach-300 transition-colors text-sm"
                >
                  WhatsApp Us
                </a>
              </div>
              <div className="flex items-center gap-3">
                <i className="fas fa-clock text-peach-300"></i>
                <p className="text-gray-400 text-sm">Mon-Sat: 10AM - 8PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 Rosmatic Skin Clinic. All Rights Reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Designed with{" "}
            <i className="fas fa-heart text-peach-400 text-xs"></i> for beauty
          </p>
        </div>
      </div>
    </footer>
  );
}
