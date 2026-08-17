import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is Luckpati?",
    answer:
      "Luckpati is a premium rewards and loyalty program that lets you earn Lucky Coins on every purchase at partner stores, which you can redeem for exclusive discounts and exciting offers.",
  },
  {
    question: "How do I earn Lucky Coins?",
    answer:
      "Simply scan the Luckpati QR code at any of our partner stores after making a purchase to instantly earn Lucky Coins directly in your wallet.",
  },
  {
    question: "Where can I use my Lucky Coins?",
    answer:
      "You can redeem your earned coins at any participating Luckpati merchant for instant discounts, free products, or special gift vouchers.",
  },
  {
    question: "Is the app free to use?",
    answer:
      "Yes! The Luckpati app is completely free to download and use for all customers. Start earning rewards without any subscription fees.",
  },
  {
    question: "How can I list my business on Luckpati?",
    answer:
      "You can become a partner by clicking the 'Partner With Us' button in the 'For Merchants' section or by downloading the Luckpati Merchant app.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-20 lg:py-28 bg-white relative overflow-hidden font-faq">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="section-heading text-3xl lg:text-[2.75rem] mb-4">
            Frequently Asked Questions
          </h2>
          <div className="section-underline">
            <span className="line-right"></span>
            <span className="dot"></span>
            <span className="line-right"></span>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? "bg-[#fafaf7] shadow-[0_10px_30px_rgba(0,0,0,0.03)]" : "bg-white hover:bg-gray-50"
                }`}
              >
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none cursor-pointer"
                  onClick={() => toggleFAQ(index)}
                >
                  <span className={`font-medium text-[16px] lg:text-[18px] transition-colors ${isOpen ? "text-accent" : "text-[#024420]"}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 bg-accent/10" : "bg-gray-100"}`}>
                    <ChevronDown size={18} className={isOpen ? "text-accent" : "text-gray-500"} />
                  </div>
                </button>
                
                {/* Answer with smooth height transition */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[300px] opacity-100 mb-5" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 text-gray-600 text-[15px] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
