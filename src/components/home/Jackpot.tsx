import { jackpotGamesData } from "../../data/jackpotGames";
import GameCard from "./GameCard";

const Jackpot = () => {
  return (
    <section
      className="items-center bg-[url('https://frontend-prod.b6zcdn.com/img/total-jackpot-bg.bbad243.jpg')]
     bg-center bg-cover bg-no-repeat flex flex-col overflow-hidden py-[35px] pb-[30px] relative text-center"
    >
      <img
        src="https://frontend-prod.b6zcdn.com/img/total-jackpot-shine.227b523.png"
        alt="Jackpot Shine"
        className="absolute top-0 left-1/2 max-w-full h-auto align-middle w-[786px] -translate-x-1/2"
      />

      <h2 className="text-[24px] font-bold text-white mb-[13px] font-Montserrat leading-[1.5] ">
        Hit the Jackpot!
      </h2>
      <div
        className="bg-gradient-to-b from-[#e5b400] to-[#ffd22f] bg-clip-text font-Montserrat
         text-[72px] font-extrabold leading-[1.2222] text-transparent flex mb-[30px] relative
          z-10 sm:text-[36px] sm:mb-[20px]"
      >
        <span className="text-transparent">€</span>
        <span className="text-transparent">1,314,789.44</span>
      </div>
      <button
        className="
      mx-auto mb-[50px] relative z-10
items-center bg-gradient-to-br from-[#ffe141] via-[#ffe927] to-[#f2b61b]
border-[1px] border-solid border-[rgba(45,11,3,0.6)] rounded-[6px]
shadow-[0_0_6px_rgba(255,220,129,0.6),inset_0_-6px_10px_rgba(242,156,27,0.8),inset_0_6px_10px_hsla(0,0%,100%,0.45),inset_0_0_11px_rgba(255,92,0,0.25)]
text-[#161421] cursor-pointer flex flex-col font-Montserrat text-[18px] justify-center leading-[1.2]
py-[10px] px-[25px]"
      >
        <strong className="uppercase ">Sign up now </strong>
      </button>
      <section className="mx-auto mb-[40px] max-w-[1420px] px-[35px] w-full ">
        <div className="flex flex-wrap relative">
          {jackpotGamesData.map((game) => (
            <div key={game.id}>
              <GameCard key={game.id} game={game} />
            </div>
          ))}
        </div>
      </section>
    </section>
  );
};

export default Jackpot;
