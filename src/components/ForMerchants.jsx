import { CheckCircle, TrendingUp, Users, ScanLine, Coins } from "lucide-react";
import merchantImg from "../assets/merchant.png";

const checklist = [
  "Easy onboarding",
  "Attract more customers",
  "Increase repeat business",
  "Real-time analytics & reports",
];

const stats = [
  { icon: ScanLine, label: "Total Scans", value: "325" },
  { icon: Users, label: "New Customers", value: "128" },
  { icon: Coins, label: "Coins Earned", value: "12,450" },
];

export default function ForMerchants() {
  return (
    <section id="for-merchants" className="  bg-muted/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-end">
          {/* Left Content */}
          <div className="pb-16 lg:pb-24">
            {/* Eyebrow */}
            <span className="inline-block text-[13px] font-bold uppercase tracking-[0.2em] text-primary mb-4">
              FOR MERCHANTS
            </span>

            {/* Heading */}
            <h2 className="text-4xl lg:text-5xl font-extrabold text-primary leading-tight mb-4">
              Grow Your Business
              <br />
              With <span className="text-accent">Luckpati</span>
            </h2>

            {/* Subtext */}
            <p className="text-text-body text-lg mb-8 max-w-lg leading-relaxed">
              Join <strong className="text-primary">Luckpati Merchant</strong>{" "}
              network and increase footfall, build customer loyalty and boost
              sales.
            </p>

            {/* Checklist */}
            <ul className="space-y-4 mb-10">
              {checklist.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle
                    size={22}
                    className="text-primary shrink-0"
                    strokeWidth={2.5}
                  />
                  <span className="text-base font-medium text-gray-800">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button className="btn-primary">
              <Users size={18} />
              Partner With Us
            </button>
          </div>

          {/* Right Content - Merchant Image + Stats Card */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-[340px] lg:w-[420px]">
              {/* Merchant Image */}
              <div className="relative overflow-hidden pt-10">
                <img
                  src={merchantImg}
                  alt="Smiling merchant partner wearing green apron"
                  className="w-full h-auto object-cover object-bottom"
                />
              </div>

              {/* Floating Stats Card */}
              <div className="absolute top-[20%] -left-10 lg:-left-24 bg-white rounded-2xl shadow-xl p-5 w-[220px] z-10 overflow-hidden border border-gray-100">
                <h4 className="text-[15px] font-bold text-primary mb-4">
                  Today's Overview
                </h4>
                <div className="space-y-4 mb-8">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-md bg-muted flex items-center justify-center shrink-0">
                          <stat.icon size={14} className="text-primary" />
                        </div>
                        <span className="text-xs text-gray-600 font-medium">
                          {stat.label}
                        </span>
                      </div>
                      <span className="text-[15px] font-bold text-gray-900">
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Decorative Chart Graphic at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-12 w-full text-primary">
                  <svg
                    viewBox="0 0 220 50"
                    preserveAspectRatio="none"
                    className="w-full h-full opacity-80"
                  >
                    <path
                      d="M0,40 L30,30 L60,45 L100,20 L140,35 L180,10 L220,25 L220,50 L0,50 Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute top-4 -right-4 lg:-right-6 w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center animate-float">
                <TrendingUp size={22} className="text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
