import VIPContentCard from "../components/vip/ContentCard";
import { vipPageContentData } from "../data/vipCardData";

const VipPage = () => {
  return (
    <div className="relative pt-[280px]">
      <div>
        <img
          src="https://frontend-prod.b6zcdn.com/img/bg-desktop.302b433.png"
          alt="VIP Starz Club background"
          className=" h-auto left-1/2 max-w-full absolute top-0 -translate-x-1/2 w-[1650px]"
        />
      </div>
      <div className="mx-auto w-full relative z-[1] max-w-[1420px] px-[15px] ">
        <header className="pb-[4.6vw] items-center flex flex-col justify-center text-center">
          <h1
            className="
          bg-gradient-to-b from-[#e5b400] to-[#ffd22f] bg-clip-text text-transparent
           font-black leading-none mb-[10px] uppercase text-[64px]"
          >
            VIP STARZ CLUB
          </h1>
          <span className="capitalize text-white font-semibold leading-[42px] text-[24px]">
            The most exclusive VIP Program Ever
          </span>
        </header>
        <section className="grid grid-cols-12 pb-[40px] lg:gap-[50px] ">
          {vipPageContentData.map((card, index) => (
            <VIPContentCard
              key={index}
              card={card}
              className={`${
                index === 0
                  ? "col-span-4 "
                  : index === 1
                  ? "col-span-4 "
                  : index === 2
                  ? "col-span-4 "
                  : index === 3
                  ? "col-span-6 "
                  : index === 4
                  ? "col-span-6 "
                  : ""
              }`}
            />
          ))}
        </section>
        <div className="items-center flex gap-[15px] justify-center pb-[40px] ">
          <a
            href="/vip-terms"
            className="text-white text-[16px] leading-[1.5] underline"
          >
            VIP Terms & Conditions
          </a>
          <a
            href="/vip-faq"
            className="text-white text-[16px] leading-[1.5] underline"
          >
            VIP FAQ
          </a>
        </div>
      </div>
    </div>
  );
};

export default VipPage;
