import {
  Download,
  MapPin,
  Coins,
  Tag,
  Gift,
  Home,
  QrCode,
  Wallet,
  User,
} from "lucide-react";
import heroBanner from "../assets/heroimg.png";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-bg-alt">
      {/* Background decorative blobs */}
      <div className="absolute top-10 right-[20%] w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-[10%] w-[300px] h-[300px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column - Text */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold leading-[1.1] mb-6">
              <span className="text-primary">Spend. Earn.</span>
              <br />
              <span className="text-accent">Get Rewarded.</span>
            </h1>

            {/* Subtext */}
            <p className="text-lg lg:text-xl font-medium text-text-body mb-10 max-w-md leading-relaxed mx-auto lg:mx-0">
              Shop at your favorite stores, earn Lucky Coins and unlock exciting
              offers.
            </p>

            {/* Content Container (Centered block on mobile, left on desktop) */}
            <div className="flex flex-col items-center lg:items-start w-full">
              {/* Mini Feature Bullets */}
              <div className="flex flex-col lg:flex-row gap-5 lg:gap-4 xl:gap-6 mb-10 text-left w-full lg:w-full justify-between items-start">
                {[
                  {
                    icon: Coins,
                    title: "Earn",
                    desc: "Lucky Coins on every spend",
                  },
                  {
                    icon: Tag,
                    title: "Unlock",
                    desc: "exclusive offers & discounts",
                  },
                  {
                    icon: Gift,
                    title: "Redeem",
                    desc: "coins for amazing rewards",
                  },
                ].map((f) => (
                  <div
                    key={f.title}
                    className="flex items-center lg:items-start gap-3"
                  >
                    <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-muted flex items-center justify-center shrink-0 border border-green-100">
                      <f.icon size={20} className="text-[#024420]" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="text-[15px] lg:text-[16px] font-bold text-[#024420] mb-0.5">
                        {f.title}
                      </p>
                      <p className="text-[12px] lg:text-[13px] text-gray-500 leading-snug max-w-[130px] lg:max-w-[110px] xl:max-w-[140px]">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-10 w-full max-w-[340px] sm:max-w-none justify-center lg:justify-start">
                <button className="cursor-pointer bg-[#024420] text-white text-[14px] font-bold px-8 py-3.5 rounded-lg flex items-center justify-center gap-2 hover:bg-[#035a2b] transition-colors shadow-lg sm:w-auto w-full">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      x="5"
                      y="2"
                      width="14"
                      height="20"
                      rx="2"
                      ry="2"
                    ></rect>
                    <line x1="12" y1="18" x2="12.01" y2="18"></line>
                  </svg>
                  Download App
                </button>
                <button className="cursor-pointer bg-transparent text-[#024420] text-[14px] font-bold px-8 py-3.5 rounded-lg flex items-center justify-center gap-2 border-2 border-[#024420] hover:bg-[#024420]/5 transition-colors sm:w-auto w-full">
                  <MapPin size={18} />
                  Find Merchants
                </button>
              </div>

              {/* Available On */}
              <div className="flex flex-col items-center lg:items-start w-full">
                <p className="text-xs text-gray-500 font-medium mb-3 uppercase tracking-wider">
                  Available On
                </p>
                <div className="flex items-center justify-center lg:justify-start gap-3 w-full">
                  {/* Google Play Badge */}
                  <a
                    href="#"
                    className="inline-flex items-center justify-center gap-2 bg-black text-white px-4 py-2.5 rounded-lg hover:bg-gray-800 transition-colors flex-1 sm:flex-none"
                  >
                    <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
                      <path d="M1.5 1.5L11 11L1.5 20.5V1.5Z" fill="#4CAF50" />
                      <path d="M1.5 1.5L14 8L11 11L1.5 1.5Z" fill="#F44336" />
                      <path
                        d="M1.5 20.5L11 11L14 14L1.5 20.5Z"
                        fill="#FFC107"
                      />
                      <path
                        d="M14 8L17 9.5L17 12.5L14 14L11 11L14 8Z"
                        fill="#03A9F4"
                      />
                    </svg>
                    <div className="text-left">
                      <p className="text-[8px] uppercase tracking-wider leading-none">
                        Get it on
                      </p>
                      <p className="text-sm font-semibold leading-tight">
                        Coming soon
                      </p>
                    </div>
                  </a>

                  {/* App Store Badge */}
                  <a
                    href="#"
                    className="inline-flex items-center justify-center gap-2 bg-black text-white px-4 py-2.5 rounded-lg hover:bg-gray-800 transition-colors flex-1 sm:flex-none"
                  >
                    <svg
                      width="18"
                      height="22"
                      viewBox="0 0 18 22"
                      fill="white"
                    >
                      <path d="M14.94 11.68a4.26 4.26 0 0 1 2.03-3.57 4.38 4.38 0 0 0-3.45-1.87c-1.45-.15-2.86.87-3.6.87-.75 0-1.88-.85-3.1-.83a4.57 4.57 0 0 0-3.84 2.35c-1.65 2.86-.42 7.08 1.17 9.4.8 1.14 1.73 2.42 2.96 2.37 1.2-.05 1.65-.76 3.09-.76 1.43 0 1.84.76 3.09.73 1.28-.02 2.09-1.14 2.86-2.3.57-.83 1-1.73 1.28-2.68a4.13 4.13 0 0 1-2.49-3.71ZM12.58 4.38A4.2 4.2 0 0 0 13.55.7a4.28 4.28 0 0 0-2.78 1.44A4.02 4.02 0 0 0 9.79 5.7a3.55 3.55 0 0 0 2.79-1.32Z" />
                    </svg>
                    <div className="text-left">
                      <p className="text-[8px] uppercase tracking-wider leading-none">
                        Download on the
                      </p>
                      <p className="text-sm font-semibold leading-tight">
                        Coming Soon
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Phone + Coins */}
          <div className="flex justify-center lg:justify-end relative lg:scale-[1.15] origin-right mt-10 lg:mt-0">
            <div className="relative w-full max-w-[600px] flex justify-center items-center">
              <img
                src={heroBanner}
                alt="Luckpati Merchant App"
                className="w-full h-auto object-contain max-h-[750px] drop-shadow-2xl animate-float"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
