import { Phone, Mail, MapPin } from "lucide-react";
import textLogo from "../assets/textLogo.jpeg";

const quickLinks = [
  "Home",
  "How It Works",
  "Benefits",
  "For Merchants",
  "FAQs",
  "Contact",
];
const forUsers = [
  "Download App",
  "Find Merchants",
  "Offers",
  "Rewards",
  "Help & Support",
];
const forMerchants = [
  "Partner With Us",
  "Merchant Login",
  "Features",
  "Pricing",
  "Resources",
];

function FacebookIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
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
  { Icon: FacebookIcon, label: "Facebook" },
  { Icon: InstagramIcon, label: "Instagram" },
  { Icon: TwitterIcon, label: "Twitter" },
  { Icon: YoutubeIcon, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-[1200px] mx-auto sm:px-6 lg:px-8 px-4 pt-16 lg:pt-20 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10 lg:gap-8">
          {/* Col 1 - Logo & Description */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="mb-4">
              <img src={textLogo} alt="Luckpati Merchant" className="h-10 object-contain mix-blend-multiply" />
            </div>
            <p className="text-[13px] text-gray-500 leading-relaxed mb-6 max-w-[200px]">
              Luckpati is your go-to rewards platform. Earn coins, unlock offers
              and get rewarded.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-2">
              {socialIcons.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="w-[30px] h-[30px] rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary-light transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 - Quick Links */}
          <div>
            <h4 className="text-[15px] font-bold text-gray-800 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/ /g, "-")}`}
                    className="text-[13px] text-gray-500 hover:text-primary transition-colors font-medium"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 - For Users */}
          <div>
            <h4 className="text-[15px] font-bold text-gray-800 mb-4">
              For Users
            </h4>
            <ul className="space-y-3">
              {forUsers.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[13px] text-gray-500 hover:text-primary transition-colors font-medium"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 - For Merchants */}
          <div>
            <h4 className="text-[15px] font-bold text-gray-800 mb-4">
              For Merchants
            </h4>
            <ul className="space-y-3">
              {forMerchants.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[13px] text-gray-500 hover:text-primary transition-colors font-medium"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5 - Contact */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <h4 className="text-[15px] font-bold text-gray-800 mb-4">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone
                  size={16}
                  className="text-primary shrink-0"
                  strokeWidth={2.5}
                />
                <span className="text-[13px] text-gray-500 font-medium">
                  +91 12345 67890
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  size={16}
                  className="text-primary shrink-0"
                  strokeWidth={2.5}
                />
                <span className="text-[13px] text-gray-500 font-medium">
                  support@luckpati.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  size={16}
                  className="text-primary shrink-0 mt-0.5"
                  strokeWidth={2.5}
                />
                <span className="text-[13px] text-gray-500 font-medium leading-[1.4]">
                  123, Business Park,
                  <br />
                  New Delhi, India - 110001
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      {/* Bottom Bar */}
      <div className="border-t border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[11px] text-gray-500 font-medium">
            © 2026 Luckpati. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="text-[11px] text-gray-500 font-medium hover:text-primary transition-colors"
            >
              Privacy Policy
            </a>
            <span className="text-[11px] text-gray-300 font-medium">|</span>
            <a
              href="#"
              className="text-[11px] text-gray-500 font-medium hover:text-primary transition-colors"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
