import { useState, useEffect } from "react";
import { Download, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Benefits", href: "#benefits" },
  { label: "For Merchants", href: "#for-merchants" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setActiveLink(href);
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "border-b border-gray-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-baseline gap-1 shrink-0"
            onClick={() => setActiveLink("#home")}
          >
            <span className="text-xl lg:text-2xl font-bold italic text-primary tracking-tight" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
              LUCKPATI
            </span>
            <span className="text-base lg:text-lg font-normal text-accent" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
              MERCHANT
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`text-[13px] cursor-pointer transition-colors duration-200 pb-0.5 border-b-2 ${
                  activeLink === link.href
                    ? "text-primary border-primary font-semibold"
                    : "text-gray-700 font-medium border-transparent hover:text-primary hover:border-primary/40"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <button className="btn-primary text-[13px] py-2 px-5 rounded-lg">
              <Download size={16} />
              Download App
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X size={24} className="text-primary" />
            ) : (
              <Menu size={24} className="text-primary" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  activeLink === link.href
                    ? "bg-muted text-primary font-semibold"
                    : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3 px-4">
              <button className="btn-primary w-full justify-center text-sm py-2.5">
                <Download size={16} />
                Download App
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
