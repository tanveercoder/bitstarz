import {
  cardsSteps,
  pocketDiceContent,
  rouletteSteps,
  slotsSteps,
} from "../data/ProvabilityExplainedData";

const ProvabilityExplained = () => {
  return (
    <div className=" text-white min-h-screen pt-24 px-4 lg:px-10 ">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-8 text-start">
          Provability Explained
        </h1>

        {/* Provably Fair Roulette Section */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Provably Fair Roulette
          </h2>
          <p className="mb-6">
            Most BGaming games you can play here at Bitstarz are provably fair
            and verifiable immediately and independently by you!
          </p>
          <p className="mb-6">
            We use a cryptographic method that ensures that we (the casino) or
            you (the player) can't possibly know the outcome of the game until
            the moment it starts. We do this by letting you have a simple and
            visually verifiable input on the game and we show you a fingerprint
            of the spin we are going to use before the game starts so you can
            check after the game is over that we used the spin we said we would.
            Here's how it works:
          </p>
          <ol className="list-decimal list-outside pl-6 space-y-8">
            {rouletteSteps.map((step, index) => (
              <li key={index}>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <div className="space-y-4">
                  {step.description}
                  {step.image && (
                    <img
                      src={step.image.src}
                      alt={step.image.alt}
                      className="w-full rounded-lg shadow-lg mt-4"
                    />
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Provably Fair Pocket Dice Section */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Provably Fair Pocket Dice
          </h2>
          <div className="space-y-4">{pocketDiceContent.intro}</div>
          <h3 className="text-2xl font-bold text-white mt-8 mb-4">
            Technical Implementation
          </h3>
          <p className="mb-4">
            We generate 30 initial random numbers ranging from 1 to 6.
            <br />
            We generate random server seed.
            <br />
            The initial numbers are hashed using hash("sha256",
            json_encode($initial_numbers) . $server_seed). The resulting hash is
            made public.
            <br />
            When you start a game, we use javascript in your browser to create a
            client seed.
            <br />
            The initial numbers are shuffled calling Fisher-Yates shuffle with
            client seed.
          </p>
          <h3 className="text-2xl font-bold text-white mt-8 mb-4">
            Code used for hashing initial numbers:
          </h3>
          <pre className="bg-gray-800 text-green-300 p-4 rounded-lg overflow-x-auto text-sm">
            <code>{pocketDiceContent.hashingCode}</code>
          </pre>
          <h3 className="text-2xl font-bold text-white mt-8 mb-4">
            Code used for shuffling:
          </h3>
          <pre className="bg-gray-800 text-green-300 p-4 rounded-lg overflow-x-auto text-sm">
            <code>{pocketDiceContent.shufflingCode}</code>
          </pre>
        </div>

        {/* Provably Fair Cards Section */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Provably Fair Cards
          </h2>
          <ol className="list-decimal list-outside pl-6 space-y-8">
            {cardsSteps.map((step, index) => (
              <li key={index}>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <div className="space-y-4">
                  {step.description}
                  {step.image && (
                    <img
                      src={step.image.src}
                      alt={step.image.alt}
                      className="w-full rounded-lg shadow-lg mt-4"
                    />
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Provably Fair Slots Section */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Provably Fair Slots
          </h2>
          <ol className="list-decimal list-outside pl-6 space-y-8">
            {slotsSteps.map((step, index) => (
              <li key={index}>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <div className="space-y-4">
                  {step.description}
                  {step.image && (
                    <img
                      src={step.image.src}
                      alt={step.image.alt}
                      className="w-full rounded-lg shadow-lg mt-4"
                    />
                  )}
                </div>
                {step.codeExample && (
                  <div className="mt-4">
                    <p className="font-semibold text-white">
                      {step.codeExample.finalResult.title}
                    </p>
                    <pre className="bg-gray-800 text-green-300 p-4 rounded-lg overflow-x-auto text-sm">
                      <code>{step.codeExample.finalResult.code}</code>
                    </pre>
                    <div className="flex flex-wrap mt-4 space-x-2 text-white">
                      <mark className="bg-green-600 text-white px-2 py-1 rounded">
                        First Row – Green
                      </mark>
                      <mark className="bg-blue-600 text-white px-2 py-1 rounded">
                        Second Row – Blue
                      </mark>
                      <mark className="bg-red-600 text-white px-2 py-1 rounded">
                        Third Row - Red
                      </mark>
                    </div>
                    <img
                      src={step.image.src}
                      alt={step.image.alt}
                      className="w-full rounded-lg shadow-lg mt-4"
                    />
                    <p className="mt-4">Client Seed</p>
                    <pre className="bg-gray-800 text-white p-4 rounded-lg overflow-x-auto text-sm mt-2">
                      <code>{step.codeExample.clientSeed}</code>
                    </pre>
                    <p className="mt-4 font-semibold text-white">
                      {step.codeExample.resultSecret.title}
                    </p>
                    <pre className="bg-gray-800 text-green-300 p-4 rounded-lg overflow-x-auto text-sm mt-2">
                      <code>{step.codeExample.resultSecret.code}</code>
                    </pre>
                  </div>
                )}
                {step.manualVerification && (
                  <div className="mt-4">{step.manualVerification}</div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default ProvabilityExplained;
