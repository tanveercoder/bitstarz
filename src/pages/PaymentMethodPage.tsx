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
        relative rounded-xl shadow-lg p-4 flex flex-col items-center text-center
        border 
        hover:shadow-xl transition-shadow duration-300 ease-in-out
        w-full max-w-[280px] mx-auto
      "
    >
      <ul className="w-full">
        <li className="mb-4">
          <img
            alt={method.image_alt}
            src={method.image_src}
            className="w-16 h-16 object-contain mx-auto"
            onError={handleImageError}
          />
        </li>
        <li className="mb-2">
          <span className="block text-sm text-gray-400">Type</span>
          <span className="block text-base font-semibold text-white">
            {method.type_name}
          </span>
        </li>
        <li className="mb-2">
          <span className="block text-sm text-gray-400">Fee</span>
          <span className="block text-base font-semibold text-green-400">
            {method.fee}
          </span>
        </li>
        <li className="mb-2">
          <span className="block text-sm text-gray-400">Processing time</span>
          <span className="block text-base font-semibold text-white">
            {method.processing_time}
          </span>
        </li>
        <li className="mb-4">
          <span className="block text-sm text-gray-400">
            Limit per transaction
          </span>
          <div
            className="text-base font-semibold text-white"
            dangerouslySetInnerHTML={{ __html: method.limit_per_transaction }}
          ></div>
        </li>
        {method.has_signup_button && (
          <li className="mt-auto pt-4">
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
      font-sans
    "
    >
      <div className="container mx-auto max-w-5xl">
        <h1 className="text-4xl font-extrabold text-center text-white mb-6">
          {paymentMethodsData.pageTitle}
        </h1>
        <p className="text-center text-lg text-gray-300 mb-12">
          {paymentMethodsData.introText}
        </p>

        {paymentMethodsData.sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-12">
            <h2 className="text-3xl font-bold text-center text-white mb-8">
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
