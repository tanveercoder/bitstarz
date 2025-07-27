import React, { useState, useRef, useEffect } from "react";
import type { Provider } from "../../types/providerType";
import GameStudioCard from "./GameStudioCard";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";

const PROVIDERS_PER_SLIDE = 5; // As observed in your HTML for provider cards

// Define the props interface for ProviderSwiper
interface ProviderSwiperProps {
  title: string;
  link: string;
  providers: Provider[]; // Expects an array of Provider objects
  sectionId: string;
}

const GameStudioSwiper: React.FC<ProviderSwiperProps> = ({
  title,
  link,
  providers,
  sectionId,
}) => {
  const [currentPage, setCurrentPage] = useState<number>(0);
  // Type for useRef: HTMLDivElement for a div element
  const swiperInnerRef = useRef<HTMLDivElement>(null);

  const totalPages: number = Math.ceil(providers.length / PROVIDERS_PER_SLIDE);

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
      // Calculate the width of one item + its margin/gap.
      // This is crucial and depends on your CSS.
      // You might need to dynamically calculate this if your item sizes are responsive.
      // For this example, let's assume a fixed value for demonstration.
      // If you have consistent item widths and gaps, measure one item's total space.
      // e.g., if each card is 180px wide and there's a 20px right margin/gap.
      const itemWidthWithGap: number = 200; // Example: (approx. 180px card width + 20px gap)

      swiperInnerRef.current.style.transition = "transform 0.3s ease-in-out";
      swiperInnerRef.current.style.transform = `translateX(-${
        currentPage * (itemWidthWithGap * PROVIDERS_PER_SLIDE)
      }px)`;
    }
  }, [currentPage, providers]); // 'providers' added as dependency in case the list changes

  return (
    <section className="mx-auto mb-[30px] max-w-[1420px] w-full">
      <div className="flex items-center justify-between relative z-2 mb-[8px]">
        <div className="flex items-center">
          <a
            href={link}
            className="font-montserrat font-extrabold capitalize cursor-pointer text-white text-[24px] 
             leading-[1.5] mr-[15px] no-underline"
          >
            <span>{title}</span>
          </a>
          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 0}
              onClick={handleSwipeLeft}
              className="flex flex-col uppercase w-auto px-[10px] py-[10px] font-bold rounded-[6px]
               bg-[#3c3955] hover:bg-[#57546e]  text-[14px] leading-[16px]"
              aria-label="Swipe left"
            >
              <FaArrowLeftLong className="text-white" />
            </button>
            <button
              disabled={currentPage === totalPages - 1}
              onClick={handleSwipeRight}
              className="flex flex-col uppercase w-auto px-[10px] py-[10px] font-bold rounded-[6px]
               bg-[#3c3955] hover:bg-[#57546e]  text-[14px] leading-[16px]"
              aria-label="Swipe right"
            >
              <FaArrowRightLong className="text-white" />
            </button>
          </div>
        </div>
        <div className="flex items-center justify-end mt-2">
          <a
            href={link}
            className="relative w-auto uppercase px-[14px] py-[10px] 
             rounded-[6px] flex items-center flex-col justify-center overflow-hidden 
             font-bold text-[14px] leading-[16px] text-white bg-[#3c3955] hover:bg-[#57546e]"
          >
            <span className="m-auto whitespace-nowrap uppercase">View all</span>
          </a>
        </div>
      </div>

      <div className="overflow-hidden relative pt-[40px] mt-[-40px]">
        <div
          className="bottom-[10px] h-[calc(100%-60px] top-auto left-0 opacity-0 w-[0.5%] 
            transition-opacity duration-300 ease-in z-[4]"
        ></div>
        <div
          id={sectionId}
          className="flex ml-[-10px] overflow-hidden w-[calc(100% + 20px)]"
        >
          <div
            id={`swiper-item-${currentPage + 1}`}
            className="c-swiper-item"
            style={{
              display: "flex",
              width: `${totalPages * 100}%`,
            }} // Makes it a single row, total width of all pages
          >
            <div
              className="c-providers-swiper__items-wrapper"
              ref={swiperInnerRef}
              style={{
                display: "flex",
                width: `${providers.length * 60}px`, // Using the example itemWidthWithGap of 200
                flexShrink: 0,
              }}
            >
              {providers.map((provider) => (
                <GameStudioCard key={provider.id} provider={provider} />
              ))}
            </div>
          </div>
        </div>
        <div className="c-swiper-side-gradient c-swiper-side-navigation">
          <div className="c-swiper-navigation">
            <button
              disabled={currentPage === 0}
              onClick={handleSwipeLeft}
              className="c-button c-swiper-navigation__arrow has-icon color-transparent size-m"
              aria-label="Swipe left"
            >
              <FaArrowLeftLong />
            </button>
            <button
              disabled={currentPage === totalPages - 1}
              onClick={handleSwipeRight}
              className="c-button c-swiper-navigation__arrow has-icon color-transparent size-m"
              aria-label="Swipe right"
            >
              <FaArrowRightLong />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GameStudioSwiper;
