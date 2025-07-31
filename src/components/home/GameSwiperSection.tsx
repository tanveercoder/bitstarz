import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper/types";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";

import GameCard from "./GameCard";

interface Game {
  id?: string;
  title: string;
  image: string;
  link: string;
  isExclusive?: boolean;
  isNew?: boolean;
  providerBadge: string;
  providerAlt: string;
}

interface GameSwiperSectionProps {
  gameSectionTitle: string;
  gameSectionIcon: string;
  gameList: Game[];
  redirectionLink: string;
}

const GameSwiperSection: React.FC<GameSwiperSectionProps> = ({
  gameSectionTitle,
  gameSectionIcon,
  gameList,
  redirectionLink,
}) => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [isCursor, setIsCursor] = useState(false);

  const SLIDES_TO_SKIP = 7;

  const handleNextClick = () => {
    if (swiperRef.current) {
      const nextIndex = Math.min(
        swiperRef.current.activeIndex + SLIDES_TO_SKIP,
        gameList.length - 1
      );
      swiperRef.current.slideTo(nextIndex);
    }
  };

  const handlePrevClick = () => {
    if (swiperRef.current) {
      const prevIndex = Math.max(swiperRef.current.activeIndex - SLIDES_TO_SKIP, 0);
      swiperRef.current.slideTo(prevIndex);
    }
  };

  return (
    <section className="w-full py-8 px-5 sm:px-8 lg:px-[40px] bg-[#1a1726]">
      {/* Header */}
      <div className="flex flex-wrap sm:flex-nowrap justify-between items-center gap-2 mb-4">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
          <a href={redirectionLink} className="flex items-center gap-1 sm:gap-2 min-w-0">
            {gameSectionIcon && (
              <img
                src={gameSectionIcon}
                alt="Section Icon"
                className="hidden sm:block w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0"
              />
            )}
            <span className="text-white font-bold text-base sm:text-xl truncate">
              {gameSectionTitle}
            </span>
          </a>
          <button
            ref={prevRef}
            disabled={isBeginning}
            aria-label="Prev"
            onClick={handlePrevClick}
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-[#3c3955] text-white flex items-center justify-center transition-opacity ${
              isBeginning ? "opacity-40 cursor-default" : "hover:bg-[#57546e]"
            }`}
          >
            <FaArrowLeft size={12} />
          </button>
          <button
            ref={nextRef}
            disabled={isEnd}
            aria-label="Next"
            onClick={handleNextClick}
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-[#3c3955] text-white flex items-center justify-center transition-opacity ${
              isEnd ? "opacity-40 cursor-default" : "hover:bg-[#57546e]"
            }`}
          >
            <FaArrowRight size={12} />
          </button>
        </div>
        <a
          href={redirectionLink}
          className="bg-[#3c3955] hover:bg-[#57546e] text-white text-xs sm:text-sm font-medium rounded px-3 py-1 whitespace-nowrap"
        >
          VIEW ALL
        </a>
      </div>

      {/* Carousel */}
      <div className="carousel-container mx-auto max-w-full overflow-hidden">
        <div
          className="relative"
          onMouseEnter={() => setIsCursor(true)}
          onMouseLeave={() => setIsCursor(false)}
        >
          <Swiper
            modules={[Navigation]}
            slidesPerView="auto"
            spaceBetween={10}
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
            }}
            onAfterInit={(swiper) => {
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
            }}
          >
            {gameList.map((game, idx) => (
              <SwiperSlide
                key={idx}
                className="!w-[calc(100vw/7.2)] max-w-[180px] sm:!w-[calc(100vw/7.2)]"
              >
                <GameCard game={game} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Floating arrows on hover */}
          {isCursor && (
            <div className="flex flex-col items-center absolute top-1/2 right-0 transform -translate-y-1/2 z-10 space-y-2 transition-opacity duration-300">
              <button
                disabled={isBeginning}
                aria-label="Prev"
                onClick={handlePrevClick}
                className={`w-8 h-8 rounded-md bg-white/10 backdrop-blur-md text-white flex items-center justify-center transition-opacity ${
                  isBeginning ? "opacity-40 cursor-default" : "hover:bg-white/20"
                }`}
              >
                <FaArrowLeft size={14} />
              </button>
              <button
                disabled={isEnd}
                aria-label="Next"
                onClick={handleNextClick}
                className={`w-8 h-8 rounded-md bg-white/10 backdrop-blur-md text-white flex items-center justify-center transition-opacity ${
                  isEnd ? "opacity-40 cursor-default" : "hover:bg-white/20"
                }`}
              >
                <FaArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GameSwiperSection;