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

function PhoneMockup() {
  return (
    <div className="phone-mockup" style={{ width: "300px", height: "600px" }}>
      <div className="phone-notch" />

      {/* Status bar area */}
      <div className="h-10" />

      {/* App Content */}
      <div className="px-4 pt-2 pb-3 h-full flex flex-col">
        {/* Greeting */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[13px] font-semibold text-gray-800">
            Hello, Rahul
          </span>
          <span className="text-base">👋</span>
        </div>
        <p className="text-[10px] text-gray-500 -mt-2 mb-3">
          Welcome to Luckpati
        </p>

        {/* Lucky Coins Card */}
        <div className="bg-primary rounded-xl p-3 mb-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 rounded-full bg-white/5 -translate-y-4 translate-x-4" />
          <p className="text-[10px] text-white/80 mb-1">Total Lucky Coins</p>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center">
              <span className="text-white text-[8px] font-bold">L</span>
            </div>
            <span className="text-xl font-bold text-white">2,450</span>
          </div>
        </div>

        {/* Scan & Earn */}
        <div className="bg-white border border-gray-100 rounded-xl p-3 mb-3 text-center shadow-sm">
          <div className="flex items-center justify-center gap-1 mb-1">
            <span className="text-[10px] text-gray-400">✦</span>
            <p className="text-xs font-semibold text-gray-800">
              Scan & Earn Coins
            </p>
          </div>
          <p className="text-[9px] text-gray-500 mb-2">Scan QR at any store</p>
          <button className="bg-primary text-white text-[10px] font-semibold py-1.5 px-4 rounded-lg inline-flex items-center gap-1.5">
            <QrCode size={12} />
            Scan QR Code
          </button>
        </div>

        {/* Top Offers */}
        <div className="mb-3">
          <div className="flex justify-between items-center mb-2">
            <p className="text-xs font-semibold text-gray-800">Top Offers</p>
            <span className="text-[9px] text-accent font-medium">
              View All &gt;
            </span>
          </div>
          <div className="flex gap-2">
            {/* Offer Card 1 */}
            <div className="flex-1 bg-amber-50 border border-amber-100 rounded-lg p-2">
              <p className="text-[10px] font-bold text-gray-800">
                Flat 20%
                <br />
                20% OFF
              </p>
              <p className="text-[8px] text-gray-500 mt-0.5">
                on your next purchase
              </p>
              <div className="flex items-center gap-1 mt-1">
                <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                <span className="text-[8px] text-gray-500">100 Coins</span>
              </div>
            </div>
            {/* Offer Card 2 */}
            <div className="flex-1 bg-green-50 border border-green-100 rounded-lg p-2">
              <p className="text-[10px] font-bold text-gray-800">
                Buy 1<br />
                Get 1
              </p>
              <p className="text-[8px] text-gray-500 mt-0.5">
                on selected items
              </p>
              <div className="flex items-center gap-1 mt-1">
                <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                <span className="text-[8px] text-gray-500">150 Coins</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tab Bar */}
        <div className="mt-auto border-t border-gray-100 pt-2 pb-1 flex justify-around items-center">
          {[
            { icon: Home, label: "Home", active: true },
            { icon: Tag, label: "Offers", active: false },
            { icon: QrCode, label: "Scan", active: false, special: true },
            { icon: Wallet, label: "Wallet", active: false },
            { icon: User, label: "Profile", active: false },
          ].map((tab) => (
            <div key={tab.label} className="flex flex-col items-center gap-0.5">
              {tab.special ? (
                <div className="w-8 h-8 -mt-4 rounded-full bg-primary flex items-center justify-center shadow-md">
                  <tab.icon size={14} className="text-white" />
                </div>
              ) : (
                <tab.icon
                  size={16}
                  className={tab.active ? "text-primary" : "text-gray-400"}
                  strokeWidth={tab.active ? 2 : 1.5}
                />
              )}
              <span
                className={`text-[8px] ${
                  tab.active ? "text-primary font-semibold" : "text-gray-400"
                }`}
              >
                {tab.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CoinStack() {
  return (
    <div className="relative w-[120px] h-[100px]">
      {/* Stacked coins */}
      <div className="absolute bottom-0 left-0 coin coin-large">L</div>
      <div
        className="absolute bottom-3 left-5 coin"
        style={{ width: "56px", height: "56px", fontSize: "1.25rem" }}
      >
        L
      </div>
      <div
        className="absolute bottom-6 left-10 coin"
        style={{ width: "44px", height: "44px", fontSize: "1rem" }}
      >
        L
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-bg-alt">
      {/* Background decorative blobs */}
      <div className="absolute top-10 right-[20%] w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-[10%] w-[300px] h-[300px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column - Text */}
          <div className="order-2 lg:order-1">
            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold leading-[1.1] mb-6">
              <span className="text-primary">Spend. Earn.</span>
              <br />
              <span className="text-accent">Get Rewarded.</span>
            </h1>

            {/* Subtext */}
            <p className="text-lg lg:text-xl font-medium text-text-body mb-10 max-w-md leading-relaxed">
              Shop at your favorite stores, earn Lucky Coins and unlock exciting
              offers.
            </p>

            {/* Mini Feature Bullets */}
            <div className="flex flex-wrap sm:flex-nowrap gap-6 lg:gap-8 mb-10">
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
                <div key={f.title} className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <f.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-[15px] font-bold text-primary">
                      {f.title}
                    </p>
                    <p className="text-[13px] text-text-body leading-snug max-w-[140px]">
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <button className="btn-primary">
                <Download size={18} />
                Download App
              </button>
              <button className="btn-outline">
                <MapPin size={18} />
                Find Merchants
              </button>
            </div>

            {/* Available On */}
            <div>
              <p className="text-xs text-gray-500 font-medium mb-3 uppercase tracking-wider">
                Available On
              </p>
              <div className="flex items-center gap-3">
                {/* Google Play Badge */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 bg-black text-white px-4 py-2.5 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
                    <path d="M1.5 1.5L11 11L1.5 20.5V1.5Z" fill="#4CAF50" />
                    <path d="M1.5 1.5L14 8L11 11L1.5 1.5Z" fill="#F44336" />
                    <path d="M1.5 20.5L11 11L14 14L1.5 20.5Z" fill="#FFC107" />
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
                      Google Play
                    </p>
                  </div>
                </a>

                {/* App Store Badge */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 bg-black text-white px-4 py-2.5 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <svg width="18" height="22" viewBox="0 0 18 22" fill="white">
                    <path d="M14.94 11.68a4.26 4.26 0 0 1 2.03-3.57 4.38 4.38 0 0 0-3.45-1.87c-1.45-.15-2.86.87-3.6.87-.75 0-1.88-.85-3.1-.83a4.57 4.57 0 0 0-3.84 2.35c-1.65 2.86-.42 7.08 1.17 9.4.8 1.14 1.73 2.42 2.96 2.37 1.2-.05 1.65-.76 3.09-.76 1.43 0 1.84.76 3.09.73 1.28-.02 2.09-1.14 2.86-2.3.57-.83 1-1.73 1.28-2.68a4.13 4.13 0 0 1-2.49-3.71ZM12.58 4.38A4.2 4.2 0 0 0 13.55.7a4.28 4.28 0 0 0-2.78 1.44A4.02 4.02 0 0 0 9.79 5.7a3.55 3.55 0 0 0 2.79-1.32Z" />
                  </svg>
                  <div className="text-left">
                    <p className="text-[8px] uppercase tracking-wider leading-none">
                      Download on the
                    </p>
                    <p className="text-sm font-semibold leading-tight">
                      App Store
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Phone + Coins */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-center relative">
            {/* Green blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] lg:w-[460px] lg:h-[460px] rounded-full bg-primary/8 pointer-events-none" />

            <div className="relative flex justify-center">
              <div className="animate-float">
                <PhoneMockup />
              </div>

              {/* Coin Stack - bottom right */}
              <div className="absolute -bottom-2 -right-12 lg:-right-20 animate-float-delayed">
                <CoinStack />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
