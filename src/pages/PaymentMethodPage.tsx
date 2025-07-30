import React from "react";
import type { PaymentMethod } from "../types/PaymentMethodTypes";
import { paymentMethodsData } from "../data/PaymentMethodData";

interface PaymentMethodCardProps {
  method: PaymentMethod;
}

const PaymentMethodCard: React.FC<PaymentMethodCardProps> = ({ method }) => {
  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
    e.currentTarget.src = `https://placehold.co/60x60/374151/D1D5DB?text=Icon`; // Generic placeholder
  };

  return (
    <div
      className="
        relative rounded-[10px]  bg-white pb-2  shadow-lg flex flex-col items-center text-center
        hover:shadow-xl transition-shadow duration-300 ease-in-out
        w-full max-w-[380px] mx-auto
      "
    >
      <ul className="w-full">
        <li className="mb-4 bg-[#f2f6f9] flex items-center justify-center h-[80px] rounded-t-[10px] ">
          <img
            alt={method.image_alt}
            src={method.image_src}
            className="w-16 h-16 object-contain mx-auto"
            onError={handleImageError}
          />
        </li>
        <li className="mb-2 flex items-center justify-between px-2">
          <span className="block text-sm text-[#585d6d]">Type</span>
          <span className="block text-sm font-semibold text-[#585d6d]">
            {method.type_name}
          </span>
        </li>
        <li className="mb-2 bg-[#f2f6f9] flex items-center justify-between px-2">
          <span className="block text-sm text-[#585d6d]">Fee</span>
          <span className="block text-sm font-semibold text-[#585d6d] ">
            {method.fee}
          </span>
        </li>
        <li className="mb-2 flex items-center justify-between px-2">
          <span className="block text-sm text-[#585d6d]">Processing time</span>
          <span className="block text-sm font-semibold text-[#585d6d]">
            {method.processing_time}
          </span>
        </li>
        <li className="mb-4 bg-[#f2f6f9] flex items-center justify-between px-1">
          <span className="block text-sm text-[#585d6d]">
            Limit per transaction
          </span>
          <span className="text-sm font-semibold text-[#585d6d]">
            {method.limit_per_transaction}
          </span>
        </li>
        {method.has_signup_button && (
          <li className="mt-auto pt-4 px-4">
            {" "}
            {/* mt-auto pushes button to bottom if content varies */}
            <button
              className="
              w-full py-3 px-4 rounded-md font-bold uppercase text-white
              bg-green-600 hover:bg-green-700 transition-colors duration-200
              focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75
            "
            >
              Sign Up
            </button>
          </li>
        )}
      </ul>
    </div>
  );
};

// --- Main PaymentMethodsPage Component ---
const PaymentMethodsPage: React.FC = () => {
  return (
    <div
      role="main"
      className="
      basic-page payments-page
      text-white
      min-h-screen py-12 px-4
      font-sans pt-30
    "
    >
      <div className="container mx-auto max-w-5xl">
        <h1 className="text-4xl font-extrabold text-start text-white mb-6">
          {paymentMethodsData.pageTitle}
        </h1>
        <p className="text-start text-lg  mb-12">
          {paymentMethodsData.introText}
        </p>

        {paymentMethodsData.sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-12">
            <h2 className="text-3xl font-bold text-start text-white mb-8">
              {section.title}
            </h2>
            <div
              className="
              grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6
              justify-items-center
            "
            >
              {section.methods.map((method) => (
                <PaymentMethodCard key={method.id} method={method} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethodsPage;
