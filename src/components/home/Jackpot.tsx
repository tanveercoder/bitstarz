import { jackpotGamesData } from "../../data/jackpotGames";
import GameCard from "./GameCard";

const Jackpot = () => {
  return (
    <section
      className="relative flex flex-col items-center overflow-hidden bg-[url('https://frontend-prod.b6zcdn.com/img/total-jackpot-bg.bbad243.jpg')] bg-center bg-cover bg-no-repeat py-[35px] pb-[30px] text-center"
    >
      {/* Shine Image */}
      <img
        src="https://frontend-prod.b6zcdn.com/img/total-jackpot-shine.227b523.png"
        alt="Jackpot Shine"
        className="absolute top-0 left-1/2 w-[786px] max-w-full -translate-x-1/2"
      />

      {/* Title */}
     {/* Title */}
<h2 className="
  mb-3
  text-2xl        /* mobile */
  sm:text-3xl     /* ≥640px */
  md:text-4xl     /* ≥768px */
  font-bold
  leading-snug
  text-white
  font-Montserrat
">
  Hit the Jackpot!
</h2>

{/* Jackpot Amount */}
<div
  className={`
    relative z-10 mb-6
    flex items-baseline
    bg-gradient-to-b from-[#e5b400] to-[#ffd22f]
    bg-clip-text text-transparent
    text-4xl        /* mobile */
    sm:text-5xl     /* ≥640px */
    md:text-7xl     /* ≥768px */
    font-extrabold
    leading-tight
    font-Montserrat
  `}
>
  <span className="mr-1 text-2xl sm:text-3xl md:text-4xl">€</span>
  <span>1,314,789.44</span>
</div>

{/* CTA Button */}
<button
  className="
    relative z-10 mb-8
    inline-flex items-center justify-center
    rounded-lg
    border border-[rgba(45,11,3,0.6)]
    bg-gradient-to-br from-[#ffe141] via-[#ffe927] to-[#f2b61b]
    px-4 py-2
    text-base        /* mobile */
    sm:text-lg      /* ≥640px */
    md:text-xl      /* ≥768px */
    font-Montserrat
    leading-snug
    text-[#161421]
    shadow-[0_0_6px_rgba(255,220,129,0.6),inset_0_-6px_10px_rgba(242,156,27,0.8),inset_0_6px_10px_hsla(0,0%,100%,0.45),inset_0_0_11px_rgba(255,92,0,0.25)]
    cursor-pointer
  "
>
  <strong className="uppercase">Sign up now</strong>
</button>


      {/* Game Cards */}
      {/* <section className="mx-auto mb-[40px] w-full max-w-[1420px] px-[35px]">
        <div className="flex flex-wrap gap-4 justify-center">
          {jackpotGamesData.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section> */}
    </section>
  );
};

export default Jackpot;