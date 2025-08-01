// src/components/BonusCard.tsx
import React from "react";
import type { Bonus } from "../../types/bonusTypes";

// Define the props interface for BonusCard
interface BonusCardsProps {
  bonus: Bonus;
}

const BonusCards: React.FC<BonusCardsProps> = ({ bonus }) => {
  return (
    <div
      className={
        bonus.className +
        "items-center rounded-[10px] text-white flex flex-col text-[18px] w-full" +
        "font-semibold justify-center leading-[1.5] py-[70px] pb-[70px] relative text-center aspect-[198/220]"
      }
    >
      <img
        src={bonus.src}
        width={bonus.width}
        height={bonus.height}
        alt={bonus.alt}
        className="max-w-[32%] mb-[20px] max-h-[154px] 
        w-auto relative h-auto align-middle aspect-[198/240] overflow-clip"
      />
      <span
        className="relative shadow-text-[0_4px_8px_rgba(22,20,33,0.15)]
         text-white text-[18px] font-semibold text-center leading-[1.5]"
      >
        {bonus.text}
      </span>
    </div>
  );
};

export default BonusCards;