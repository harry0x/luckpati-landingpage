export default function DownloadCTA() {
  return (
    <section className="relative bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Left - Phone Mockup (partial) */}
          <div className="hidden md:flex justify-center relative">
            <div className="relative w-[200px]">
              {/* Partial phone */}
              <div className="w-[180px] h-[340px] rounded-[28px] border-4 border-gray-700 bg-white overflow-hidden shadow-2xl relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80px] h-[20px] bg-gray-700 rounded-b-lg" />
                <div className="pt-7 px-3">
                  {/* Mini app screen */}
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="text-[9px] font-semibold text-gray-800">Hello, Rahul</span>
                    <span className="text-[10px]">👋</span>
                  </div>
                  <div className="bg-primary rounded-lg p-2 mb-2">
                    <p className="text-[7px] text-white/80">Total Lucky Coins</p>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3.5 h-3.5 rounded-full bg-accent flex items-center justify-center">
                        <span className="text-white text-[6px] font-bold">L</span>
                      </div>
                      <span className="text-sm font-bold text-white">2,450</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center mb-2">
                    <p className="text-[8px] font-semibold text-gray-700">Scan & Earn Coins</p>
                    <button className="mt-1 bg-primary text-white text-[7px] px-2.5 py-1 rounded-md font-semibold">
                      Scan QR Code
                    </button>
                  </div>
                  <p className="text-[8px] font-semibold text-gray-700 mb-1">Top Offers</p>
                  <div className="flex gap-1.5">
                    <div className="flex-1 bg-amber-50 rounded p-1.5">
                      <p className="text-[7px] font-bold text-gray-700">Flat 20%</p>
                      <p className="text-[6px] text-gray-500">20% OFF</p>
                    </div>
                    <div className="flex-1 bg-green-50 rounded p-1.5">
                      <p className="text-[7px] font-bold text-gray-700">Buy 1</p>
                      <p className="text-[6px] text-gray-500">Get 1</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative coin */}
              <div className="absolute -bottom-4 -left-6 coin animate-float-delayed" style={{ width: '40px', height: '40px', fontSize: '0.875rem' }}>
                L
              </div>
            </div>
          </div>

          {/* Center - Text + Badges */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl lg:text-3xl font-extrabold text-white mb-3 leading-tight">
              Download Luckpati App Now
            </h2>
            <p className="text-white/80 text-sm lg:text-base mb-6 max-w-md">
              Start earning Lucky Coins and unlock amazing offers at your favorite stores.
            </p>

            {/* Store Badges */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              {/* Google Play */}
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-gray-900 border border-gray-600 text-white px-4 py-2.5 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <svg width="18" height="20" viewBox="0 0 20 22" fill="none">
                  <path d="M1.5 1.5L11 11L1.5 20.5V1.5Z" fill="#4CAF50"/>
                  <path d="M1.5 1.5L14 8L11 11L1.5 1.5Z" fill="#F44336"/>
                  <path d="M1.5 20.5L11 11L14 14L1.5 20.5Z" fill="#FFC107"/>
                  <path d="M14 8L17 9.5L17 12.5L14 14L11 11L14 8Z" fill="#03A9F4"/>
                </svg>
                <div className="text-left">
                  <p className="text-[7px] uppercase tracking-wider leading-none opacity-80">Get it on</p>
                  <p className="text-xs font-semibold leading-tight">Google Play</p>
                </div>
              </a>

              {/* App Store */}
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-gray-900 border border-gray-600 text-white px-4 py-2.5 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <svg width="16" height="20" viewBox="0 0 18 22" fill="white">
                  <path d="M14.94 11.68a4.26 4.26 0 0 1 2.03-3.57 4.38 4.38 0 0 0-3.45-1.87c-1.45-.15-2.86.87-3.6.87-.75 0-1.88-.85-3.1-.83a4.57 4.57 0 0 0-3.84 2.35c-1.65 2.86-.42 7.08 1.17 9.4.8 1.14 1.73 2.42 2.96 2.37 1.2-.05 1.65-.76 3.09-.76 1.43 0 1.84.76 3.09.73 1.28-.02 2.09-1.14 2.86-2.3.57-.83 1-1.73 1.28-2.68a4.13 4.13 0 0 1-2.49-3.71ZM12.58 4.38A4.2 4.2 0 0 0 13.55.7a4.28 4.28 0 0 0-2.78 1.44A4.02 4.02 0 0 0 9.79 5.7a3.55 3.55 0 0 0 2.79-1.32Z"/>
                </svg>
                <div className="text-left">
                  <p className="text-[7px] uppercase tracking-wider leading-none opacity-80">Download on the</p>
                  <p className="text-xs font-semibold leading-tight">App Store</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right - QR Code */}
          <div className="flex justify-center md:justify-end">
            <div className="bg-white rounded-2xl p-5 shadow-lg text-center">
              {/* QR Code */}
              <div className="w-[130px] h-[130px] bg-white border-2 border-gray-100 rounded-xl p-2 mx-auto mb-3">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  {/* QR Code pattern */}
                  <rect x="5" y="5" width="25" height="25" rx="3" fill="#1a1a1a" />
                  <rect x="10" y="10" width="15" height="15" rx="2" fill="white" />
                  <rect x="13" y="13" width="9" height="9" rx="1" fill="#1a1a1a" />
                  
                  <rect x="70" y="5" width="25" height="25" rx="3" fill="#1a1a1a" />
                  <rect x="75" y="10" width="15" height="15" rx="2" fill="white" />
                  <rect x="78" y="13" width="9" height="9" rx="1" fill="#1a1a1a" />
                  
                  <rect x="5" y="70" width="25" height="25" rx="3" fill="#1a1a1a" />
                  <rect x="10" y="75" width="15" height="15" rx="2" fill="white" />
                  <rect x="13" y="78" width="9" height="9" rx="1" fill="#1a1a1a" />
                  
                  {/* Data squares */}
                  <rect x="35" y="8" width="5" height="5" fill="#1a1a1a" />
                  <rect x="45" y="8" width="5" height="5" fill="#1a1a1a" />
                  <rect x="55" y="8" width="5" height="5" fill="#1a1a1a" />
                  <rect x="35" y="18" width="5" height="5" fill="#1a1a1a" />
                  <rect x="50" y="18" width="5" height="5" fill="#1a1a1a" />
                  <rect x="60" y="18" width="5" height="5" fill="#1a1a1a" />
                  
                  <rect x="8" y="35" width="5" height="5" fill="#1a1a1a" />
                  <rect x="18" y="35" width="5" height="5" fill="#1a1a1a" />
                  <rect x="28" y="40" width="5" height="5" fill="#1a1a1a" />
                  <rect x="8" y="50" width="5" height="5" fill="#1a1a1a" />
                  <rect x="18" y="55" width="5" height="5" fill="#1a1a1a" />
                  
                  <rect x="35" y="35" width="8" height="8" rx="1" fill="#024420" />
                  <rect x="50" y="35" width="5" height="5" fill="#1a1a1a" />
                  <rect x="60" y="40" width="5" height="5" fill="#1a1a1a" />
                  <rect x="40" y="48" width="5" height="5" fill="#1a1a1a" />
                  <rect x="55" y="50" width="5" height="5" fill="#1a1a1a" />
                  <rect x="35" y="58" width="5" height="5" fill="#1a1a1a" />
                  <rect x="48" y="60" width="5" height="5" fill="#1a1a1a" />
                  
                  <rect x="70" y="35" width="5" height="5" fill="#1a1a1a" />
                  <rect x="80" y="40" width="5" height="5" fill="#1a1a1a" />
                  <rect x="88" y="35" width="5" height="5" fill="#1a1a1a" />
                  <rect x="75" y="50" width="5" height="5" fill="#1a1a1a" />
                  <rect x="85" y="55" width="5" height="5" fill="#1a1a1a" />
                  
                  <rect x="35" y="72" width="5" height="5" fill="#1a1a1a" />
                  <rect x="45" y="75" width="5" height="5" fill="#1a1a1a" />
                  <rect x="55" y="72" width="5" height="5" fill="#1a1a1a" />
                  <rect x="40" y="85" width="5" height="5" fill="#1a1a1a" />
                  <rect x="52" y="88" width="5" height="5" fill="#1a1a1a" />
                  
                  <rect x="70" y="70" width="5" height="5" fill="#1a1a1a" />
                  <rect x="80" y="75" width="5" height="5" fill="#1a1a1a" />
                  <rect x="88" y="72" width="5" height="5" fill="#1a1a1a" />
                  <rect x="75" y="85" width="5" height="5" fill="#1a1a1a" />
                  <rect x="85" y="82" width="5" height="5" fill="#1a1a1a" />
                  <rect x="90" y="90" width="5" height="5" fill="#1a1a1a" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-gray-700">Scan to Download</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
