import React from "react";
import type { VIPCardData } from "../../types/vipSectionTypes";

interface VIPContentCardProps {
  card: VIPCardData;
  className: string;
}

const VIPContentCard: React.FC<VIPContentCardProps> = ({ card, className }) => {
  return (
    <div
      className={`
      relative  rounded-[16px] bg-[#2b2740] shadow-lg p-6 flex flex-col items-center text-center
      hover:shadow-xl transition-shadow duration-300 ease-in-out
      w-full max-w-sm mx-auto ${className}
    `}
    >
      {/* Background span - for visual effect from original HTML */}
      <span
        className="
        bg-[rgba(255,0,92,0.1)] rounded-full blur-[80px] h-[65%] left-0 absolute
        top-[-10%] w-full
      "
      ></span>

      <img
        src={card.image_src}
        alt={card.image_alt}
        className="w-24 h-24 object-contain mb-4 relative z-10"
      />
      <h3 className="text-xl font-bold text-white  mb-2 relative z-10">
        {card.title}
      </h3>
      <p className="text-white font-semibold text-sm leading-relaxed relative z-10">
        {card.description.map((item, index) => (
          <React.Fragment key={index}>
            {item.type === "text" ? (
              item.content
            ) : (
              <a
                href={item.href}
                className="text-blue-400 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.text}
              </a>
            )}
          </React.Fragment>
        ))}
      </p>
    </div>
  );
};

export default VIPContentCard;
