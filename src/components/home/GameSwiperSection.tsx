import type React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import GameCard from "./GameCard";
import { useEffect, useRef, useState } from "react";

const GAMES_PER_SLIDE = 7; // As observed in the original HTML for game cards

interface GameSwiperSectionProps {
  gameSectionTitle: string;
  gameSectionIcon: string;
  gameList: {
    id?: string;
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
  const [currentPage, setCurrentPage] = useState<number>(0);
  const swiperInnerRef = useRef<HTMLDivElement>(null); // Refers to the inner div that actually moves

  const totalPages: number = Math.ceil(gameList.length / GAMES_PER_SLIDE);

  const handleSwipeRight = (): void => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((prevPage) => prevPage + 1);
    }
  };

  const handleSwipeLeft = (): void => {
    if (currentPage > 0) {
      setCurrentPage((prevPage) => prevPage - 1);
    }
  };

  useEffect(() => {
    if (swiperInnerRef.current) {
      // This is CRUCIAL. You need to accurately measure the total width of one GameCard
      // plus any margin/gap between them based on your CSS.
      // Example: if a card is 150px wide and has 16px right margin.
      const itemWidthWithGap: number = 166; // Example: 150px (card width) + 16px (gap)

      swiperInnerRef.current.style.transition = "transform 0.3s ease-in-out";
      swiperInnerRef.current.style.transform = `translateX(-${
        currentPage * (itemWidthWithGap * GAMES_PER_SLIDE)
      }px)`;
    }
  }, [currentPage, gameList]);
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
              disabled={currentPage === 0}
              onClick={handleSwipeLeft}
              className="bg-[#3c3955] hover:bg-[#57546e] text-[14px] leading-[16px] uppercase 
            w-auto px-[10px] py-[14px] rounded-[6px] text-white"
            >
              <FaArrowLeft />
            </button>
            <button
              disabled={currentPage === totalPages - 1}
              onClick={handleSwipeRight}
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
        <div
          style={{
            display: "flex",
            width: `${totalPages * 100}%`,
          }}
        >
          <div
            className={`flex ml-[-10px] overflow-hidden w-[${
              gameList.length * 166
            }px]`}
            ref={swiperInnerRef}
          >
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
      </div>
    </section>
  );
};

export default GameSwiperSection;
