import React, { useState, useEffect } from "react";
import ExchangeBanner from "../components/home/ExchangeBanner";
import GameSwiperSection from "../components/home/GameSwiperSection";
import TestimonialSlide from "../components/home/TestimonialSlide";
import {
  bitStarzOriginalgamesData,
  exclusiveGamesData,
  newGamesData,
  topGamesData,
  trendingGamesData,
} from "../data/gamesData";
import blitzstarzOriginalsIcon from "/blitzstarGamesHeaderIcon.svg";

import {
  jpmRaceAmount,
  megaJackpot,
  minorJackpot,
  piggymaniaHistoryData,
} from "../data/piggymaniaHistoryData";
import { formatJackpot } from "../lib/numberFormatter";
import GameStudioSwiper from "../components/home/GameStudioSwiper";
import { gameStudiosData } from "../data/gameStudioData";
import { liveCasinoGamesData } from "../data/liveCasinoData";
import LetsGetStarted from "../components/home/LetsGetStarted";
import Header from "../components/home/Header";
import Bonus from "../components/home/Bonus";
import Jackpot from "../components/home/Jackpot";
import TestimonialCarousel from "../components/home/TestimonialCarousel";

const Home = () => {
  // const changeCurrency = useSelectedCurrencyInDepositStore(
  //   (state) => state.setSelectedCurrency
  // );

   const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1000
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <div className="w-full ">
      <Header />
      {/* Add more content here as needed */}
      <ExchangeBanner />
      <GameSwiperSection
        gameSectionTitle="BlitStarz Originals"
        gameSectionIcon={blitzstarzOriginalsIcon}
        gameList={bitStarzOriginalgamesData}
        redirectionLink="/games/blitstarzoriginal"
      />
      <GameSwiperSection
        gameSectionTitle="👍 Top Games"
        gameSectionIcon=""
        gameList={topGamesData}
        redirectionLink="/games/topgames"
      />

      {/* {1st card} */}
     <section className="max-w-[1420px] grid grid-cols-1 lg:grid-cols-3 items-start gap-x-[15px] gap-y-[35px] mx-auto px-[15px] md:px-[45px] mt-[30px] mb-[50px]">


        <section className="items-center flex flex-col relative">
          <div className="top-[45px]  absolute z-[1] ">
            <img
              src="https://frontend-prod.b6zcdn.com/img/bonuz-mania-logo-large.5df103a.png"
              alt="Bonuz Mania Logo"
              className="cursor-pointer h-[96px] w-[152px] block left-[-1px]
               relative mx-auto mb-[-15px] max-w-full align-middle overflow-clip  "
            />
          </div>
          <div
            className="h-[90px] overflow-hidden absolute right-[-6px] top-[-6px] w-[90px] z-10
            before:content-[''] before:absolute before:top-0 before:left-0 before:w-[6px] before:h-[6px]
            before:bg-[#e3a52b] before:block before:z-[1]
            after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-[6px] after:h-[6px]
            after:bg-[#e3a52b] after:block after:z-[1]

          "
          >
            <span
              className="bg-gradient-to-tr from-[#ffc684] via-[#ffed8f] via-[30%] to-[#ffd584]
             text-[9px] font-bold h-[24px] left-[-10px] leading-[24px] absolute text-center uppercase 
             top-[24px] rotate-45 w-[127px]"
            >
              Original Feature
            </span>
          </div>
          <div
            className="
              bg-[url('https://frontend-prod.b6zcdn.com/img/bonuz-mania-card-rays.92d97b0.png'),linear-gradient(180deg,#0e1d6c,#0085ff)]
              bg-no-repeat
              bg-size-[315px,auto]
              rounded-[10px]
              flex
              flex-col
              h-full
              min-h-[375px]
              overflow-hidden
              
              relative
              w-full
              custom-bg-blend-overlay
              bg-position-[center_-63px,50%] pt-[152px]
            "
          >
            <div className="relative px-[15px]">
              <div className="h-auto w-full">
                <div
                  className="py-[20px] px-[10px] flex flex-col items-center justify-center gap-[4px]
                      h-full w-full bg-transparent "
                >
                  <p className="text-[16px] font-semibold text-white max-w-[320px] text-center leading-[1.4]">
                    Deposit $50+ and get{" "}
                    <strong className="font-[900]">3 spins </strong> on our{" "}
                    <strong className="font-[900]">Bonuz Mania™</strong> game to
                    win extra prizes!
                  </p>
                </div>
              </div>
            </div>
            <div className="p-[15px] mt-auto">
              <button
                className="min-h-[37px] w-full uppercase 
                bg-gradient-to-br from-[#ffe141] via-[#ffe927] to-[#f2b61b]
                border border-[#e5b400]]
                shadow-[0_0_6px_rgba(255,220,129,0.3),inset_0_-6px_10px_rgba(242,156,27,0.8),inset_0_6px_10px_hsla(0,0%,100%,0.45),inset_0_0_11px_rgba(255,92,0,0.25)]
              text-[#161421] rounded-[6px] cursor-pointer px-2 py-1 relative transition-all duration-250 ease-in-out
              before:absolute before:inset-0
            before:bg-gradient-to-br before:from-[#ffe454] before:via-[#fff597] before:to-[#ffd25e]
            before:rounded-[6px]
            before:h-full before:w-full
            before:opacity-0
            before:transition-opacity before:duration-250 before:ease-in-out
            hover:before:opacity-100 
              "
              >
                <span className="text-[14px] font-bold block relative leading-[17px] ">
                  Deposit Now and Win
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* 2nd Card  */}
        <section className="items-center flex flex-col relative">
          <div className="top-[-30px]  absolute z-[1] ">
            <img
              src="https://frontend-prod.b6zcdn.com/img/piggyz-mania-logo-large.0c5c638.png"
              alt="Piggyz Mania Logo"
              className="cursor-pointer h-[85px] w-[135px] block left-[-1px]
               relative mx-auto mb-[-15px] max-w-full align-middle overflow-clip  "
            />
          </div>
          <div
            className="h-[90px] overflow-hidden absolute right-[-6px] top-[-6px] w-[90px] z-10
            before:content-[''] before:absolute before:top-0 before:left-0 before:w-[6px] before:h-[6px]
            before:bg-[#e3a52b] before:block before:z-[1]
            after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-[6px] after:h-[6px]
            after:bg-[#e3a52b] after:block after:z-[1]

          "
          >
            <span
              className="bg-gradient-to-tr from-[#ffc684] via-[#ffed8f] via-[30%] to-[#ffd584]
             text-[9px] font-bold h-[24px] left-[-10px] leading-[24px] absolute text-center uppercase 
             top-[24px] rotate-45 w-[127px]"
            >
              Original Feature
            </span>
          </div>
          <div
            className="
              bg-[url('https://frontend-prod.b6zcdn.com/img/bonuz-mania-card-rays.92d97b0.png'),linear-gradient(180deg,#420e6c,#ce2fbe)]
              bg-position-[center_-140px,50%]
              bg-no-repeat
              bg-size-[315px,auto]
              rounded-[10px]
              flex
              flex-col
              h-full
              min-h-[365px]
              overflow-hidden
              pt-[60px]
              relative
              w-full
              custom-bg-blend-overlay
            "
          >
            <div className="relative px-[15px]">
              <div className="h-auto w-full">
                <ul className="flex flex-col  w-full h-full mt-[1em] mb-[1em] ">
                  {piggymaniaHistoryData.map((item, index) => (
                    <li
                      key={index}
                      className="border-b border-[hsla(0,0%,100%,0.1)]"
                    >
                      <div className="bg-transparent grid grid-cols-[1fr_1.2fr_0.6fr] py-[6px] px-0">
                        <span
                          title={item.name}
                          className="block max-w-full break-normal text-white overflow-hidden text-ellipsis whitespace-nowrap"
                        >
                          {item.name}
                        </span>
                        <span className="items-center flex font-extrabold justify-start">
                          <img
                            src="https://frontend-prod.b6zcdn.com/img/icon-gold-duotone-piggy-break.f4b5da6.svg"
                            alt="icon"
                            className="mr-[4px] h-[24px] max-w-full align-middle overflow-clip"
                          />
                          <span
                            className="bg-gradient-to-r from-[#ffc684] from-[0.96%] via-[#ffed8f] via-[32.42%] to-[#ffd584] to-[96.83%] 
                          bg-clip-text text-transparent mt-[2px] font-extrabold"
                          >
                            ${item.amount.toFixed(2)}
                          </span>
                        </span>
                        <span className="text-white text-right font-semibold">
                          {item.time}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="p-[15px] mt-auto">
              <button
                className="min-h-[37px] w-full uppercase 
                bg-gradient-to-br from-[#ffe141] via-[#ffe927] to-[#f2b61b]
                border border-[#e5b400]]
                shadow-[0_0_6px_rgba(255,220,129,0.3),inset_0_-6px_10px_rgba(242,156,27,0.8),inset_0_6px_10px_hsla(0,0%,100%,0.45),inset_0_0_11px_rgba(255,92,0,0.25)]
              text-[#161421] rounded-[6px] cursor-pointer px-2 py-1 relative transition-all duration-250 ease-in-out
                before:absolute before:inset-0
                before:bg-gradient-to-br before:from-[#ffe454] before:via-[#fff597] before:to-[#ffd25e]
                before:rounded-[6px]
                before:h-full before:w-full
                before:opacity-0
                before:transition-opacity before:duration-250 before:ease-in-out
                hover:before:opacity-100
              "
              >
                <span className="text-[14px] font-bold block relative leading-[17px]">
                  Deposit 50+ to activate piggyz
                </span>
              </button>
            </div>
          </div>
        </section>
        {/* 3rd Card  */}
        <section className="items-center flex flex-col relative">
          <div className="top-[-35px]  absolute z-[1] ">
            <img
              src="https://frontend-prod.b6zcdn.com/img/jackpotz-mania-logo.b75f270.png"
              alt="Bonuz Mania Logo"
              className="cursor-pointer h-[104px] w-[146px] block left-[-1px]
               relative mx-auto mb-[-15px] max-w-full align-middle overflow-clip  "
            />
          </div>
          <div
            className="h-[90px] overflow-hidden absolute right-[-6px] top-[-6px] w-[90px] z-10
            before:content-[''] before:absolute before:top-0 before:left-0 before:w-[6px] before:h-[6px]
            before:bg-[#e3a52b] before:block before:z-[1]
            after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-[6px] after:h-[6px]
            after:bg-[#e3a52b] after:block after:z-[1]

          "
          >
            <span
              className="bg-gradient-to-tr from-[#ffc684] via-[#ffed8f] via-[30%] to-[#ffd584]
             text-[9px] font-bold h-[24px] left-[-10px] leading-[24px] absolute text-center uppercase 
             top-[24px] rotate-45 w-[127px]"
            >
              Original Feature
            </span>
          </div>
          <div
            className="
              bg-[url('https://frontend-prod.b6zcdn.com/img/jackpotz-mania-homepage-bgd.94dd764.png'),linear-gradient(180deg,#36008e,#350275)]
              bg-position-[center_-255px,50%]
              bg-no-repeat
              bg-size-[543px,auto]
              rounded-[10px]
              flex
              flex-col
              h-full
              min-h-[375px]
              overflow-hidden
              pt-[80px]
              relative
              w-full
            "
          >
            <div className="grid grid-cols-1 gap-[10px] px-[15px] ">
              {/* Mega Jackpot */}
              <div className="flex flex-col justify-center overflow-hidden relative rounded-[10px] bg-gradient-to-r from-[#8000ff] to-[#5200ff]">
                <div className="items-center flex flex-col flex-1 gap-[8px] p-[15px] justify-center ">
                  <span className="text-white text-[14px] font-bold leading-[1.2]">
                    Mega Jackpot 🔥🔥🔥
                  </span>
                  <span className="text-[36px] bg-gradient-to-r from-[#ffc684] via-[#ffed8f] to-[#ffd584] bg-clip-text flex  font-black leading-[1.2] pl-[4px] text-transparent ">
                    <span className="">$ </span>
                    {/* Splitting the amount into individual spans for the digit effect */}
                    {formatJackpot(megaJackpot)
                      .split("")
                      .map((char, index) => (
                        <span
                          key={`mega-${index}`}
                          className={
                            isNaN(parseInt(char)) ? "is-not-a-number" : ""
                          }
                        >
                          {char}{" "}
                        </span>
                      ))}
                  </span>
                </div>
              </div>

              {/* Minor Jackpot */}
              <div className="flex flex-col justify-center overflow-hidden relative rounded-[10px] bg-gradient-to-r from-[#8000ff] to-[#5200ff]">
                <div className="items-center justify-between flex-1 flex gap-[8px] p-[15px]">
                  <span className="text-[14px] text-white font-semibold leading-[1.2]">
                    Minor Jackpot 🔥
                  </span>
                  <span className="text-[16px] bg-gradient-to-r from-[#ffc684] via-[#ffed8f] to-[#ffd584] bg-clip-text flex  font-black leading-[1.2] pl-[4px] text-transparent">
                    <span className="">$ </span>
                    {/* Splitting the amount into individual spans for the digit effect */}
                    {formatJackpot(minorJackpot)
                      .split("")
                      .map((char, index) => (
                        <span
                          key={`minor-${index}`}
                          className={
                            isNaN(parseInt(char)) ? "is-not-a-number" : ""
                          }
                        >
                          {char}{" "}
                        </span>
                      ))}
                  </span>
                </div>
              </div>

              {/* JPM Race */}
              <div className="flex flex-col justify-center overflow-hidden relative rounded-[10px] bg-gradient-to-r from-[#8000ff] to-[#5200ff]">
                <div className="items-center justify-between flex-1 flex gap-[8px] p-[15px]">
                  <span className="text-[14px] text-white font-semibold leading-[1.2]">
                    JPM Race 🔥🔥
                  </span>
                  <span className="text-[16px] bg-gradient-to-r from-[#ffc684] via-[#ffed8f] to-[#ffd584] bg-clip-text flex  font-black leading-[1.2] pl-[4px] text-transparent">
                    ${formatJackpot(jpmRaceAmount)}
                  </span>
                </div>
              </div>
            </div>
            <div className="p-[15px] mt-auto">
              <button
                className="min-h-[37px] w-full uppercase 
                bg-gradient-to-br from-[#ffe141] via-[#ffe927] to-[#f2b61b]
                border border-[#e5b400]]
                shadow-[0_0_6px_rgba(255,220,129,0.3),inset_0_-6px_10px_rgba(242,156,27,0.8),inset_0_6px_10px_hsla(0,0%,100%,0.45),inset_0_0_11px_rgba(255,92,0,0.25)]
              text-[#161421] rounded-[6px] cursor-pointer px-2 py-1 relative transition-all duration-250 ease-in-out
                before:absolute before:inset-0
                before:bg-gradient-to-br before:from-[#ffe454] before:via-[#fff597] before:to-[#ffd25e]
                before:rounded-[6px]
                before:h-full before:w-full
                before:opacity-0
                before:transition-opacity before:duration-250 before:ease-in-out
                hover:before:opacity-100
              "
              >
                <span className="text-[14px] font-bold block relative leading-[17px]">
                  How to win
                </span>
              </button>
            </div>
          </div>
        </section>
      </section>
      <GameSwiperSection
        gameSectionTitle="🚀 New Games"
        gameSectionIcon={""}
        gameList={newGamesData.map((game) => ({
          ...game,
          title: game.name,
          providerBadge: game.providerIcon,
          isExclusive: false,
        }))}
        redirectionLink="/games/newgames"
      />
      <GameSwiperSection
        gameSectionTitle="🥇 Exclusive Games"
        gameSectionIcon={""}
        gameList={exclusiveGamesData.map((game) => ({
          ...game,
          title: game.name,
          providerBadge: game.providerIcon,
          isExclusive: true,
        }))}
        redirectionLink="/games/exclusivegames"
      />
      <GameSwiperSection
        gameSectionTitle="🔥 Trending Games"
        gameSectionIcon={""}
        gameList={trendingGamesData.map((game) => ({
          ...game,
          title: game.name,
          providerBadge: game.providerIcon,
          isExclusive: false,
        }))}
        redirectionLink="/games/trendinggames"
      />
      <GameStudioSwiper
        title="👾 Game Studios"
        link="/game-providers"
        providers={gameStudiosData}
        sectionId="providers-swiper-section"
      />
      <GameSwiperSection
        gameSectionTitle="♦️ Live Casino"
        gameSectionIcon={""}
        gameList={liveCasinoGamesData.map((game) => ({
          ...game,
          isExclusive: false,
        }))}
        redirectionLink="/games/livecasino"
      />
      <Jackpot />
      <Bonus />
      {width > 850 ? <TestimonialSlide /> : <TestimonialCarousel />}
      <LetsGetStarted />
    </div>
  );
};

export default Home;