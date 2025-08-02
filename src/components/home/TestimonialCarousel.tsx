import React from "react";
import { testimonials } from "../../data/testimonialsData";
import { casinoAwards } from "../../data/casinoAwards";

const TestimonialCarousel: React.FC = () => {
  return (
    <div className="bg-[#181828] pb-8">
      <h2 className="text-white mb-5 pt-6 px-4 font-Montserrat font-extrabold text-[20px] text-left">
        What our players say
      </h2>

      {/* Testimonials - Horizontally Scrollable */}
      <div
        className="flex overflow-x-auto gap-4 px-4 pb-6"
        style={{
          scrollbarWidth: "none", // Firefox
          msOverflowStyle: "none", // IE 10+
        }}
      >
        {/* Hide scrollbar for Chrome, Safari, Edge */}
        <style>
          {`
            div::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>

        {testimonials.map((testimonial, idx) => (
          <div
            key={idx}
            className="min-w-[240px] max-w-[240px] h-[240px] bg-[#232338] rounded-lg shadow-md px-4 py-5 flex flex-col justify-between"
          >
            {/* Stars */}
            <ul className="flex justify-start mb-2">
              {[...Array(testimonial.rating)].map((_, i) => (
                <li key={i} className="text-yellow-400 text-base">★</li>
              ))}
            </ul>

            {/* Text */}
            <p className="text-gray-300 text-[14px] leading-snug mb-4 flex-1">
              {testimonial.text}
            </p>

            {/* Footer */}
            <div className="flex items-center gap-2 border-t border-[#292940] pt-3">
              <img
                src={testimonial.flag}
                alt={testimonial.name}
                className="w-5 h-5 rounded-full"
              />
              <span className="text-gray-400 text-sm font-semibold">
                {testimonial.name}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Awards - Horizontally Scrollable */}
      <div
        className="flex overflow-x-auto gap-4 px-4"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <style>
          {`
            div::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>

        {casinoAwards.map((award, idx) => (
          <div
            key={idx}
            className="min-w-[170px] h-[82px] flex-shrink-0 bg-[#232338] rounded-md shadow-md flex items-center justify-center"
          >
            <img
              src={award.img}
              alt={award.name}
              className="max-h-[34px] object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialCarousel;