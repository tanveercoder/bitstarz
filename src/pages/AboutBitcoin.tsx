import { getStartedData, whyUseBitcoinData } from "../data/AboutBitcoinData";

const AboutBitcoinPage = () => {
  return (
    <div className=" text-white min-h-screen w-full ">
      {/* Video Banner Section */}
      <div className="w-full h-80 sm:h-96 md:h-[500px] lg:h-[600px] relative overflow-hidden">
        <iframe
          title="About bitcoin video"
          src="https://www.youtube.com/embed/Gc2en3nHxA4?controls=1&autoplay=0&rel=0"
          allowFullScreen
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full"
        ></iframe>
      </div>

      <div className="w-full max-w-full  ">
        {/* Why use Bitcoin Section */}
        <section className="px-4 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="text-start">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Why use bitcoin?
            </h1>
            <div className="max-w-2xl  text-white mb-8 sm:mb-12">
              <p className="mb-2">
                We know it can be a little tricky to wrap your head around the
                virtual currency of Bitcoin.
              </p>
              <p>
                We think it’s the way forward in online payments and we want you
                to know why, so let’s break it down.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyUseBitcoinData.map((card, index) => (
              <div
                key={index}
                className="bg-[#2b2740] p-6 rounded-xl shadow-lg  transition-colors duration-300"
              >
                <card.icon className="w-12 h-12 text-white mb-4" />
                <h4 className="text-xl font-semibold mb-2">{card.title}</h4>
                <p className="text-white">{card.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Get Started Section */}
        <section className="bg-[#2b2740] w-full px-4 lg:px-8  py-12 sm:py-16 lg:py-24">
          <div className="text-start">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Get started with bitcoins:
            </h1>
            <div className="max-w-2xl  text-white mb-8 sm:mb-12">
              <p className="mb-2">
                So now you know more about Bitcoins, we’re sure you’re wondering
                how to get started with them.
              </p>
              <p>
                Just follow these simple steps and get playing in no time.
                Here’s what you have to do.
              </p>
            </div>
          </div>
          <div className=" grid grid-cols-1 md:grid-cols-3 gap-8">
            {getStartedData.map((card, index) => (
              <div
                key={index}
                className="bg-[#3c3955] p-6 rounded-xl shadow-lg  transition-colors duration-300"
              >
                <card.icon className="w-12 h-12 text-white mb-4" />
                <h4 className="text-xl font-semibold mb-2">{card.title}</h4>
                <div className="text-white mb-4">{card.description}</div>
                {card.logos && (
                  <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
                    {card.logos.map((logo, logoIndex) => (
                      <a
                        key={logoIndex}
                        href={logo.href}
                        rel="nofollow"
                        className="opacity-75 hover:opacity-100 transition-opacity"
                      >
                        <img
                          src={logo.src}
                          alt={logo.alt}
                          onError={(e) => {
                            e.currentTarget.src =
                              "https://via.placeholder.com/80"; // Fallback image
                          }}
                          className="max-w-[80px] h-auto"
                        />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutBitcoinPage;
