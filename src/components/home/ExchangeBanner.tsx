import { cryptoCoins } from "../../data/cyptoCoins";

const ExchangeBanner = () => {
  return (
    <div className="mt-10 w-full px-0 md:px-4">

      {/* ====== Desktop Layout ====== */}
      <div className="hidden md:flex items-center gap-5 bg-[#2b2740] rounded-[10px] w-full max-w-[1420px] py-4 px-4 mx-auto">
        <strong className="text-white font-Montserrat text-xl md:text-2xl font-extrabold">
          Accepting 500+ cryptocurrencies 🚀
        </strong>
        <div className="relative overflow-hidden flex-1">
          <div className="flex gap-4 animate-crypto-icon-slide">
            {cryptoCoins.map((icon, index) => (
              <img
                key={index}
                src={icon.image}
                alt={icon.name}
                className="w-[30px] h-[30px] rounded-full object-cover"
              />
            ))}
          </div>
        </div>
        <button
          className="text-sm md:text-base leading-[22px] font-bold uppercase font-Montserrat px-4 py-3 rounded-[6px] bg-gradient-to-br from-[#ffe141] via-[#ffe927] to-[#f2b61b] text-[#161421] shadow-[0_0_6px_rgba(255,220,129,0.6),inset_0_-6px_10px_rgba(242,156,27,0.8),inset_0_6px_10px_rgba(255,255,255,0.45),inset_0_0_11px_rgba(255,92,0,0.25)]"
        >
          exchange
        </button>
      </div>

      {/* ====== Mobile Layout ====== */}
      <div className="flex flex-col md:hidden bg-[#2b2740] rounded-[10px] w-full max-w-[90vw] py-4 px-4 mx-auto">
        {/* Top row: Two-line text + button */}
        <div className="flex justify-between items-start mb-4">
          <div className="text-white font-Montserrat text-lg font-extrabold leading-tight">
            <span className="block">Accepting 500+</span>
            <span className="block">cryptocurrencies 🚀</span>
          </div>
          <button
            className="text-sm leading-[22px] font-bold uppercase font-Montserrat px-4 py-2 rounded-[6px] bg-gradient-to-br from-[#ffe141] via-[#ffe927] to-[#f2b61b] text-[#161421] shadow-[0_0_6px_rgba(255,220,129,0.6),inset_0_-6px_10px_rgba(242,156,27,0.8),inset_0_6px_10px_rgba(255,255,255,0.45),inset_0_0_11px_rgba(255,92,0,0.25)]"
          >
            EXCHANGE
          </button>
        </div>

        {/* Icons row */}
        <div className="relative overflow-hidden">
          <div className="flex gap-4 animate-crypto-icon-slide">
            {cryptoCoins.map((icon, index) => (
              <img
                key={index}
                src={icon.image}
                alt={icon.name}
                className="w-[30px] h-[30px] rounded-full object-cover"
              />
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default ExchangeBanner;