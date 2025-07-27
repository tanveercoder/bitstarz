import { cryptoCoins } from "../../data/cyptoCoins";

const ExchangeBanner = () => {
  return (
    <div className="items-center flex gap-[15px] mx-auto mt-[40px] max-w-[1420px] w-full px-[20px]">
      <div className="items-center bg-[#2b2740] rounded-[10px] flex gap-[20px] min-w-0 py-[18px] px-4 ">
        <strong className="text-white font-Montserrat text-[24px] font-[900]">
          Accepting 500+ cryptocurrencies 🚀{" "}
        </strong>
        <div className="flex gap-[15px] overflow-hidden relative">
          <div className="flex-shrink-0 flex gap-[15px] animate-crypto-icon-slide">
            {cryptoCoins.map((icon, index) => (
              <img
                key={index}
                src={icon.image}
                alt={icon.name}
                className="w-[30px] h-[30px] rounded-[50%] object-cover"
              />
            ))}
          </div>
        </div>
        <button
          className="text-[16px] leading-[22px] font-bold flex-shrink-0  uppercase text-[#161421] cursor-pointer font-Montserrat
          flex flex-col justify-center items-center  border border-[1px_solid_rgba(45,11,3,0.6)] rounded-[6px] px-[10px] py-[15px]
            bg-[linear-gradient(120deg,#ffe141,#ffe927,#f2b61b)]
            shadow-[0_0_6px_rgba(255,220,129,0.6),inset_0_-6px_10px_rgba(242,156,27,0.8),inset_0_6px_10px_hsla(0,0%,100%,0.45),inset_0_0_11px_rgba(255,92,0,0.25)]"
        >
          exchange
        </button>
      </div>
    </div>
  );
};

export default ExchangeBanner;
