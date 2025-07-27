import { bonusesData } from "../../data/bonusData";
import BonusCards from "./BonusCards";

const Bonus = () => {
  return (
    <div className="flex flex-col mx-auto w-full max-w-[1420px] pt-[40px] px-[45px] pb-[60px] ">
      <h2 className="text-white font-Montserrat text-[42px] font-extrabold leading-[1.5] mb-[40px]">
        If you like bonuses, you’ll love BitStarz
      </h2>
      <ul className="grid grid-cols-4 gap-[40px] mb-[50px]">
        {bonusesData.map((bonus) => (
          <li key={bonus.id}>
            <BonusCards bonus={bonus} />
          </li>
        ))}
      </ul>
      <a
        href="/bonuses"
        className="bg-white/10 rounded-[6px] text-white cursor-pointer font-montserrat text-[16px] font-bold leading-[44px] mx-auto px-[30px] no-underline uppercase"
      >
        find out more
      </a>
    </div>
  );
};

export default Bonus;
