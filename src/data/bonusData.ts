import type { Bonus } from "../types/bonusTypes";

export const bonusesData: Bonus[] = [
  {
    id: "level-up-rewards",
    src: "https://frontend-prod.b6zcdn.com/img/level-up.eee4620.png",
    width: 198,
    height: 278,
    alt: "Level Up Rewards",
    text: "Level Up Rewards",
    className: `
     relative bg-gradient-to-tr from-[#08dc90] to-[#00c5f0]
     before-empty-content
     before:absolute
     before:left-1/2
     before:top-[calc(50%-20px)] 
     before:h-[150px]
     before:w-[150px]
     before:rounded-full 
     before:bg-[rgba(70,255,200,0.9)] 
     before:blur-[47px]
     before:translate-x-[-50%] before:translate-y-[-50%]
     before:z-0
    `,
  },
  {
    id: "tournaments",
    src: "https://frontend-prod.b6zcdn.com/img/tournaments.d9504bc.png",
    width: 292,
    height: 282,
    alt: "Tournaments",
    text: "Tournaments",
    className: `
    relative 
    bg-gradient-to-tr from-[#3624ff] to-[#34ceff] 
    before-empty-content 
    before:absolute
    before:left-1/2
    before:top-[calc(50%-20px)]
    before:h-[150px]
    before:w-[150px]
    before:rounded-full
    before:transform before:-translate-x-1/2 before:-translate-y-1/2 
    before:bg-[#00f0ff] 
    before:blur-[42px] `,
  },
  {
    id: "mystery-prizes",
    src: "https://frontend-prod.b6zcdn.com/img/mystery-prizes.e94cd78.png",
    width: 288,
    height: 306,
    alt: "Mystery Prizes",
    text: "Mystery Prizes",
    className: `
     relative
    bg-gradient-to-tr from-[#5200ff] to-[#9e00ff]
    before-empty-content
    before:absolute
    before:left-1/2
    before:top-[calc(50%-20px)]
    before:h-[150px]
    before:w-[150px]
    before:rounded-full
    before:transform before:-translate-x-1/2 before:-translate-y-1/2
    before:z-0
    before:bg-[rgba(255,184,0,0.9)]
    before:blur-[52px]
`,
  },
  {
    id: "vip-club",
    src: "https://frontend-prod.b6zcdn.com/img/vip-club.395aa01.png",
    width: 288,
    height: 308,
    alt: "VIP Club",
    text: "VIP Club",
    className: `
    relative
    bg-gradient-to-tr from-[#ff347d] to-[#ffc224]
    before-empty-content
    before:absolute
    before:left-1/2
    before:top-[calc(50%-20px)]
    before:h-[150px]
    before:w-[150px]
    before:rounded-full
    before:transform before:-translate-x-1/2 before:-translate-y-1/2
    before:z-0
    before:blur-[47px]
    `,
  },
];
