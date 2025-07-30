import type { PaymentMethodsData } from "../types/PaymentMethodTypes";

export const paymentMethodsData: PaymentMethodsData = {
  pageTitle: "Payment Methods",
  introText:
    "We are proud to be a safe multi-currency online casino. Currently, we accept the following currencies: Euro, US Dollars, Canadian Dollar, Australian Dollar, New Zealand Dollar, Japanese Yen, Polish Złoty, Russian Ruble, Norwegian Krone, Bitcoin, Litecoin, Bitcoin Cash, Ethereum, Ripple, Dogecoin, Cardano, Binance Coin, Tron, and Tether.",
  sections: [
    {
      title: "Deposit",
      methods: [
        {
          id: "coinspaid-BTC-deposit",
          image_src: "https://admin-prod.b6zcdn.com/payment-methods/btc.svg",
          image_alt: "coinspaid-icon",
          type_name: "Bitcoin",
          fee: "0%",
          processing_time: "Instantly",
          limit_per_transaction: "Min 0.0001 BTC ",
          has_signup_button: true,
        },
        // Add more deposit methods here if available in your full HTML
      ],
    },
    {
      title: "Withdraw",
      methods: [
        {
          id: "coinspaid-BTC-withdraw",
          image_src: "https://admin-prod.b6zcdn.com/payment-methods/btc.svg",
          image_alt: "coinspaid-icon",
          type_name: "Bitcoin",
          fee: "0%",
          processing_time: "Instantly",
          limit_per_transaction: "Min Max 10 BTC ",
          has_signup_button: false,
        },
        // Add more withdrawal methods here if available in your full HTML
      ],
    },
  ],
};
