import { Coins, Tag, Gift, ShieldCheck, Store } from "lucide-react";

const features = [
  {
    icon: Coins,
    title: "Earn Coins",
    description: "Earn Lucky Coins on every transaction",
  },
  {
    icon: Tag,
    title: "Exclusive Offers",
    description: "Get access to exclusive discounts & offers",
  },
  {
    icon: Gift,
    title: "Exciting Rewards",
    description: "Redeem coins for vouchers, products & more",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Easy",
    description: "100% secure transactions and easy to use",
  },
  {
    icon: Store,
    title: "Wide Network",
    description: "Accepted at 1000+ stores near you",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="benefits" className="py-12 lg:py-16 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10 lg:mb-12">
          <h2 className="section-heading text-2xl lg:text-[2.25rem]">
            Why Choose Luckpati?
          </h2>
          <div className="section-underline">
            <span className="line-right"></span>
            {/* <span className="line"></span> */}
            <span className="dot"></span>
            <span className="line-right"></span>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center p-5 rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group cursor-default"
            >
              {/* Icon Badge */}
              <div className="w-[68px] h-[68px] rounded-2xl bg-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon
                  size={30}
                  className="text-primary"
                  strokeWidth={1.5}
                />
              </div>

              {/* Title */}
              <h3 className="text-[15px] font-bold text-primary mb-1.5">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-[13px] text-text-body leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
