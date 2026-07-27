import footerBanner from "../assets/footerBannerbg.png";
import qrCodeImg from "../assets/qr.png";

export default function DownloadCTA() {
  return (
    <section className="relative bg-primary overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center py-12 lg:py-16">
          {/* Left - Phone Mockup */}
          <div className="hidden lg:block lg:col-span-4 relative h-[300px]">
            <div className="absolute -top-20 -bottom-12 left-4 right-0 flex justify-center items-center">
              <img
                src={footerBanner}
                alt="Luckpati App"
                className="w-full max-w-[400px] h-auto object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Center - Text + Badges */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <h2 className="text-3xl lg:text-[2.25rem] font-bold text-white mb-4 leading-tight">
              Download Luckpati App Now
            </h2>
            <p className="text-white/90 text-[15px] mb-8 max-w-[380px] leading-relaxed mx-auto lg:mx-0">
              Start earning Lucky Coins and unlock amazing offers at your
              favorite stores.
            </p>

            {/* Store Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              {/* Google Play */}
              <a
                href="#"
                className="inline-flex items-center gap-2.5 bg-black text-white px-3.5 py-2 rounded-[8px] hover:bg-gray-900 transition-colors border border-gray-800 w-[140px]"
              >
                <svg
                  width="22"
                  height="24"
                  viewBox="0 0 20 22"
                  fill="none"
                  className="shrink-0"
                >
                  <path d="M1.5 1.5L11 11L1.5 20.5V1.5Z" fill="#4CAF50" />
                  <path d="M1.5 1.5L14 8L11 11L1.5 1.5Z" fill="#F44336" />
                  <path d="M1.5 20.5L11 11L14 14L1.5 20.5Z" fill="#FFC107" />
                  <path
                    d="M14 8L17 9.5L17 12.5L14 14L11 11L14 8Z"
                    fill="#03A9F4"
                  />
                </svg>
                <div className="text-left flex flex-col justify-center">
                  <p className="text-[7.5px] uppercase tracking-wide leading-none text-gray-200 mb-[2px]">
                    GET IT ON
                  </p>
                  <p className="text-[13px] text-nowrap font-medium leading-none">
                    Coming Soon
                  </p>
                </div>
              </a>

              {/* App Store */}
              <a
                href="#"
                className="inline-flex items-center gap-2.5 bg-black text-white px-3.5 py-2 rounded-[8px] hover:bg-gray-900 transition-colors border border-gray-800 w-[140px]"
              >
                <svg
                  width="20"
                  height="24"
                  viewBox="0 0 18 22"
                  fill="white"
                  className="shrink-0"
                >
                  <path d="M14.94 11.68a4.26 4.26 0 0 1 2.03-3.57 4.38 4.38 0 0 0-3.45-1.87c-1.45-.15-2.86.87-3.6.87-.75 0-1.88-.85-3.1-.83a4.57 4.57 0 0 0-3.84 2.35c-1.65 2.86-.42 7.08 1.17 9.4.8 1.14 1.73 2.42 2.96 2.37 1.2-.05 1.65-.76 3.09-.76 1.43 0 1.84.76 3.09.73 1.28-.02 2.09-1.14 2.86-2.3.57-.83 1-1.73 1.28-2.68a4.13 4.13 0 0 1-2.49-3.71ZM12.58 4.38A4.2 4.2 0 0 0 13.55.7a4.28 4.28 0 0 0-2.78 1.44A4.02 4.02 0 0 0 9.79 5.7a3.55 3.55 0 0 0 2.79-1.32Z" />
                </svg>
                <div className="text-left flex flex-col justify-center">
                  <p className="text-[7.5px] tracking-wide leading-none text-gray-200 mb-[2px]">
                    Download on the
                  </p>
                  <p className="text-[13px] text-nowrap font-medium leading-none">
                    Coming Soon
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right - QR Code */}
          <div className="lg:col-span-3 flex justify-center lg:justify-end mt-2 lg:mt-0">
            <div className="flex flex-col items-center">
              {/* QR Code Box */}
              <div className="bg-white rounded-[16px] p-2.5 shadow-lg mb-3">
                <div className="w-[100px] h-[100px] bg-white rounded-lg">
                  <img
                    src={qrCodeImg}
                    alt="QR Code"
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </div>
              </div>
              <p className="text-[15px] font-medium text-white/90">
                Scan to Download
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
