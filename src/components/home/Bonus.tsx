// src/components/Bonus.tsx
import React from "react";
import { bonusesData } from "../../data/bonusData";
import BonusCard from "./BonusCards";

const Bonus: React.FC = () => {
  return (
    <div
      className="
        mx-auto
        max-w-[1420px]
        px-[15px] sm:px-[25px]
        lg:px-[150px]
        pt-[40px] pb-[60px]
        flex flex-col
      "
    >
      <h2
        className="
          text-white font-Montserrat
          text-[24px] md:text-[32px] lg:text-[42px]
          font-extrabold leading-[1.5]
          mb-[30px] md:mb-[35px] lg:mb-[40px]
          text-left lg:text-left
        "
      >
        If you like bonuses, you’ll love BitStarz
      </h2>

      <ul
        className="
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-2
          mb-[50px]
        "
      >
        {bonusesData.map((bonus) => (
          <li key={bonus.id} className="w-full">
            <BonusCard bonus={bonus} />
          </li>
        ))}
      </ul>

      <a
        href="/bonuses"
        className="
          bg-white/10 rounded-[6px] text-white
          font-montserrat font-bold leading-[44px]
          text-[14px] md:text-[16px]
          uppercase
          mx-auto px-[30px]
          no-underline
        "
      >
        find out more
      </a>
    </div>
  );
};

export default Bonus;