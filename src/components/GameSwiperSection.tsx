import type React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import GameCard from "./GameCard";

interface GameSwiperSectionProps {
  gameSectionTitle: string;
  gameSectionIcon: string;
  gameList: {
    title: string;
    image: string;
    link: string;
    isExclusive?: boolean;
    providerBadge: string;
    providerAlt: string;
  }[];
  redirectionLink: string;
}

const GameSwiperSection: React.FC<GameSwiperSectionProps> = ({
  gameSectionTitle,
  gameSectionIcon,
  gameList,
  redirectionLink,
}) => {
  return (
    <section className="mt-0 mx-auto mb-[30px] max-w-[1420px] w-full py-[45px]">
      <div className="flex items-center justify-between relative z-2 mb-[8px]">
        <div className="flex items-center">
          <a href={redirectionLink} className="flex items-center">
            {gameSectionIcon && (
              <img
                src={gameSectionIcon}
                alt="Game Section Icon"
                className="w-[24px] h-[24px] mr-2"
              />
            )}
            <span className="text-white font-Montserrat font-extrabold text-[24px] capitalize">
              {gameSectionTitle}
            </span>
          </a>
          {/* Swiper Navigation Button  */}
          <div className="flex items-center ml-4 space-x-3">
            <button
              className="bg-[#3c3955] hover:bg-[#57546e] text-[14px] leading-[16px] uppercase 
            w-auto px-[10px] py-[14px] rounded-[6px] text-white"
            >
              <FaArrowLeft />
            </button>
            <button
              className="bg-[#3c3955] hover:bg-[#57546e] text-[14px] leading-[16px] uppercase 
            w-auto px-[10px] py-[14px] rounded-[6px] text-white"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
        <div className="flex items-center">
          <a
            href={`${redirectionLink}`}
            className="relative w-auto uppercase px-[14px] py-[10px] 
             rounded-[6px] flex items-center flex-col justify-center overflow-hidden 
             font-bold text-[14px] leading-[16px] text-white bg-[#3c3955] hover:bg-[#57546e]"
          >
            <span className="m-auto whitespace-nowrap uppercase">view all</span>
          </a>
        </div>
      </div>
      <div className="overflow-hidden relative pt-[40px] mt-[-40px] ">
        <div
          className="bottom-[10px] h-[calc(100%-60px] top-auto left-0 opacity-0 w-[0.5%] 
            transition-opacity duration-300 ease-in z-[4]"
        ></div>
        <div className="flex ml-[-10px] overflow-hidden w-[calc(100% + 20px)]">
          {gameList.map((game, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[250px] mx-[10px] mb-[20px] relative"
            >
              <GameCard game={game} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GameSwiperSection;
