import { Phone, Mail, MapPin } from 'lucide-react';

const quickLinks = ['Home', 'How It Works', 'Benefits', 'For Merchants', 'FAQs', 'Contact'];
const forUsers = ['Download App', 'Find Merchants', 'Offers', 'Rewards', 'Help & Support'];
const forMerchants = ['Partner With Us', 'Merchant Login', 'Features', 'Pricing', 'Resources'];

function FacebookIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TwitterIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YoutubeIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 4-8 4z" />
    </svg>
  );
}

const socialIcons = [
  { Icon: FacebookIcon, label: 'Facebook' },
  { Icon: InstagramIcon, label: 'Instagram' },
  { Icon: TwitterIcon, label: 'Twitter' },
  { Icon: YoutubeIcon, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-bg-alt border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {/* Col 1 - Logo & Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4">
              <span className="text-xl font-extrabold text-primary">LUCKPATI</span>
              <br />
              <span className="text-lg font-medium text-accent">MERCHANT</span>
            </div>
            <p className="text-sm text-text-body leading-relaxed mb-5 max-w-xs">
              Luckpati is your go-to rewards platform. Earn coins, unlock offers and get rewarded.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-2">
              {socialIcons.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="w-9 h-9 rounded-full border-2 border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 - Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-primary mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/ /g, '-')}`}
                    className="text-sm text-text-body hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 - For Users */}
          <div>
            <h4 className="text-sm font-bold text-primary mb-4">For Users</h4>
            <ul className="space-y-2.5">
              {forUsers.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-text-body hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 - For Merchants */}
          <div>
            <h4 className="text-sm font-bold text-primary mb-4">For Merchants</h4>
            <ul className="space-y-2.5">
              {forMerchants.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-text-body hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5 - Contact */}
          <div>
            <h4 className="text-sm font-bold text-primary mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone size={16} className="text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-text-body">+91 12345 67890</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={16} className="text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-text-body">support@luckpati.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-text-body leading-relaxed">
                  123, Business Park,<br />
                  New Delhi, India – 110001
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-gray-500">© 2026 Luckpati. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-gray-500 hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <span className="text-xs text-gray-300">|</span>
            <a href="#" className="text-xs text-gray-500 hover:text-primary transition-colors">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
