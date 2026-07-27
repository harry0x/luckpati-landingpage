import { CheckCircle, Users } from "lucide-react";
import gybr from "../assets/gybr.png";

const checklist = [
  "Easy onboarding",
  "Attract more customers",
  "Increase repeat business",
  "Real-time analytics & reports",
];

export default function ForMerchants() {
  return (
    <section
      id="for-merchants"
      className="pt-16 lg:pt-20 bg-[#F3F3EE] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-end">
          {/* Left Content */}
          <div className="pb-16 lg:pb-28 lg:pr-10">
            {/* Eyebrow */}
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.15em] text-[#024420] mb-3">
              FOR MERCHANTS
            </span>

            {/* Heading */}
            <h2 className="text-4xl lg:text-5xl xl:text-[3.25rem] font-extrabold text-[#024420] leading-[1.1] mb-5 lg:whitespace-nowrap">
              Grow Your Business With <br />{" "}
              <span className="text-accent">Luckpati</span>
            </h2>

            {/* Subtext */}
            <p className="text-gray-600 text-[15px] mb-8 max-w-[420px] leading-relaxed font-medium">
              Join <strong className="text-[#024420]">Luckpati Merchant</strong>{" "}
              network and increase footfall, build customer loyalty and boost
              sales.
            </p>

            {/* Checklist */}
            <ul className="space-y-4 mb-10">
              {checklist.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-[#024420] flex items-center justify-center shrink-0">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#024420"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span className="text-[14px] font-bold text-gray-800">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button className="cursor-pointer bg-[#024420] text-white text-[13px] font-bold px-6 py-3.5 rounded-xl flex items-center gap-2 hover:bg-[#035a2b] transition-colors shadow-lg">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <line x1="19" y1="8" x2="19" y2="14"></line>
                <line x1="22" y1="11" x2="16" y2="11"></line>
              </svg>
              Partner With Us
            </button>
          </div>

          {/* Right Content - Image */}
          <div className="relative flex justify-center lg:justify-end items-end h-full">
            <div className="relative w-full max-w-[650px] lg:scale-[1.15] origin-bottom lg:-mr-12">
              <img
                src={gybr}
                alt="Grow Your Business with Luckpati"
                className="w-full h-auto object-contain drop-shadow-2xl mix-blend-multiply  rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
