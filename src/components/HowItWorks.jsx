import { Download, QrCode, Gift } from "lucide-react";
import logo from "../assets/L.png";

const steps = [
  {
    number: 1,
    icon: Download,
    title: "Download App",
    description: "Install the Luckpati app from Play Store or App Store",
    accent: false,
  },
  {
    number: 2,
    icon: QrCode,
    title: "Scan QR",
    description: "Scan QR code at any partner store",
    accent: false,
  },
  {
    number: 3,
    icon: null, // custom coin icon
    title: "Earn Coins",
    description: "Earn Lucky Coins on your every spend",
    accent: true,
  },
  {
    number: 4,
    icon: Gift,
    title: "Redeem & Save",
    description: "Redeem coins and get exciting rewards",
    accent: false,
  },
];

function CoinIcon() {
  return (
    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 via-accent to-yellow-600 flex items-center justify-center shadow-md">
      <span className="text-white font-extrabold text-lg">L</span>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-12 lg:py-16 bg-bg-alt">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10 lg:mb-12">
          <h2 className="section-heading text-2xl lg:text-[2.25rem]">
            How It Works
          </h2>
          <div className="section-underline">
            <span className="line-right"></span>
            {/* <span className="line"></span> */}
            <span className="dot"></span>
            <span className="line-right"></span>
          </div>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-2 lg:flex lg:flex-row items-start justify-center gap-y-10 gap-x-2 lg:gap-0">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="flex flex-col lg:flex-row items-center"
            >
              {/* Step Card */}
              <div className="flex flex-col items-center text-center max-w-[180px]">
                {/* Icon Circle */}
                <div className="relative mb-4">
                  <div
                    className={`w-[80px] h-[80px] rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-110 ${
                      step.accent
                        ? "bg-white border-2 border-gray-300 bg-white"
                        : "border-2 border-gray-300 bg-white"
                    }`}
                  >
                    {step.accent ? (
                      // <span className="text-white font-extrabold text-2xl bg-accent px-3 py-1 rounded-full italic font-sans">
                      //   L
                      // </span>
                      <img src={logo} alt="" />
                    ) : (
                      <step.icon
                        size={30}
                        className="text-primary"
                        strokeWidth={1.5}
                      />
                    )}
                  </div>
                  {/* Step Number Badge */}
                  <div
                    className={`absolute -bottom-2 -left-2.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      step.accent
                        ? "bg-primary text-white"
                        : "bg-primary text-white"
                    }`}
                  >
                    {step.number}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-primary mb-1.5">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-text-body leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Dashed Connector (not after last step) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block dashed-connector min-w-[60px]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
