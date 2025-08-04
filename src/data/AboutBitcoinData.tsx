import {
  LuShieldCheck,
  LuGlobe,
  LuTag,
  LuBitcoin,
  LuUser,
  LuWallet,
  LuCoins,
  LuShoppingCart,
} from "react-icons/lu";

export const whyUseBitcoinData = [
  {
    icon: LuShieldCheck,
    title: "SECURITY AND CONTROL OVER YOUR MONEY",
    description:
      "The state-of-the-art encryption that secures your Bitcoin transactions is used in government and military transactions, so you know it’s the safest around. As long as you take the required steps to ensure your wallet is protected, no one can ever get their hands on your money.",
  },
  {
    icon: LuGlobe,
    title: "FAST INTERNATIONAL PAYMENTS",
    description:
      "The Bitcoin network is working tirelessly to make sure you’re never waiting on a transfer. You can pay someone on the other side of the world as quickly as you can pay your neighbour, with transfers from Africa to Canada only taking around 10 minutes. There’s no bank, with their snails-pace processes, to slow the whole procedure down.",
  },
  {
    icon: LuTag,
    title: "ZERO OR LOW FEES",
    description:
      "Having to pay high transaction fees can be a real pain. The Bitcoin network is completely free, with an option to speed up transaction processes by paying a voluntary fee.",
  },
  {
    icon: LuBitcoin,
    title: "OPEN AND FULLY DECENTRALIZED",
    description:
      "Unlike your bank and credit card accounts, Bitcoin isn’t owned by anyone. It’s open-source, with a community of developers maintaining the most popular clients. You’re free to spend and play without worrying about some shady banker dipping his fingers into your winnings.",
  },
  {
    icon: LuUser,
    title: "IDENTITY PROTECTION",
    description:
      "Criminals are clever and once they have your credit card information they can steal your identity and your money. That’s a thing of the past with Bitcoin. No case sensitive information is required and you can even send a payment without revealing your identity at all.",
  },
];

export const getStartedData = [
  {
    icon: LuWallet,
    title: "1. PICK YOUR WALLET",
    description: (
      <>
        Firstly, you'll need to choose which wallet you want to use for your
        Bitcoin transactions. Just like real money, you'll need somewhere to
        keep them. Web wallets are the easiest most convenient to use. There are
        plenty of online wallet options out there, including{" "}
        <a
          href="https://blockchain.info/wallet/#/"
          rel="nofollow"
          className="text-white hover:underline"
        >
          Blockchain
        </a>
        , Sparecoins or{" "}
        <a
          href="https://www.coinjar.com/"
          rel="nofollow"
          className="text-white hover:underline"
        >
          Coinjar
        </a>
        .
      </>
    ),
    logos: null,
  },
  {
    icon: LuCoins,
    title: "2. GET YOUR BITCOINS",
    description: (
      <>
        Once you’ve chosen your wallet, it’s time to actually purchase some
        Bitcoins. This process is getting easier and easier all the time, with
        lots of websites helping you to get your hands on the virtual currency.
        <br />
        <br />
        Many sites let you exchange multiple currencies for Bitcoins. These
        include{" "}
        <a
          href="https://www.coinbase.com/"
          rel="nofollow"
          className="text-white hover:underline"
        >
          Coinbase
        </a>
        ,{" "}
        <a
          href="https://www.bitstamp.net"
          rel="nofollow"
          className="text-white hover:underline"
        >
          Bitstamp
        </a>{" "}
        and{" "}
        <a
          href="https://www.bitpanda.com/"
          rel="nofollow"
          className="text-white hover:underline"
        >
          Bitpanda
        </a>
        . You can even buy Bitcoins directly from other members in your
        community by finding them on sites like{" "}
        <a
          href="https://localbitcoins.com/"
          rel="nofollow"
          className="text-white hover:underline"
        >
          LocalBitcoins.com
        </a>
        .
      </>
    ),
    logos: null,
  },
  {
    icon: LuShoppingCart,
    title: "3. GET SPENDING",
    description: (
      <>
        Once you have your Bitcoins it's time to get spending. You can use them
        to purchase just about anything, from homes to holidays, cars to coats
        and of course, our fantastic casino games too.
      </>
    ),
    logos: [
      {
        src: "https://frontend-prod.b6zcdn.com/img/logo-overstock.28408e3.svg",
        alt: "overstock",
        href: "https://www.overstock.com/",
      },
      {
        src: "https://frontend-prod.b6zcdn.com/img/logo-namecheap.5eca1bf.svg",
        alt: "namecheap",
        href: "https://www.namecheap.com/",
      },
      {
        src: "https://frontend-prod.b6zcdn.com/img/logo-bitcoinstore.71eff15.svg",
        alt: "bitcoin store",
        href: "https://www.bitcoinstore.com/",
      },
      {
        src: "https://frontend-prod.b6zcdn.com/img/logo-virgin.99ed1dd.svg",
        alt: "virgin galactic",
        href: "https://www.virgingalactic.com/",
      },
      {
        src: "https://frontend-prod.b6zcdn.com/img/logo-bitcointravel.4b1d568.svg",
        alt: "bitcoin.travel",
        href: "https://bitcoin.travel/",
      },
      {
        src: "https://frontend-prod.b6zcdn.com/img/logo-gyft.b26e1c5.svg",
        alt: "gyft",
        href: "https://www.gyft.com/",
      },
    ],
  },
];
