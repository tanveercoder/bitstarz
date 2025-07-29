import { CgGoogle } from "react-icons/cg";
import useAuthStore from "../../stores/authStore";

const AuthModal = () => {
  const closeAuthModal = useAuthStore((state) => state.closeModal);
  const changeSection = useAuthStore((state) => state.setActiveSection);
  const activeSection = useAuthStore((state) => state.activeSection);
  return (
    <div className="fixed inset-0 backdrop-blur-xl bg-black/60 bg-opacity-50 flex items-center justify-center z-50">
      <div className="relative flex w-full max-w-5xl rounded-lg shadow-2xl overflow-hidden">
        <div className="hidden lg:flex lg:flex-col lg:w-1/2 lg:bg-[url('https://frontend-prod.b6zcdn.com/img/signup-background.454047e.png')] lg:bg-center lg:bg-no-repeat lg:bg-cover lg:rounded-l-[10px] lg:p-[15px] lg:relative lg:overflow-hidden">
          <div className="flex flex-1 flex-col items-center justify-end">
            <section className="flex flex-col items-center pb-8">
              <h2 className="text-white text-[16px] leading-[1.5] mb-[10px] font-Montserrat font-black text-center uppercase">
                🎁 Welcome Bonus Offer
              </h2>
              <h1 className="text-[54px] leading-[1] mb-[5px] bg-[linear-gradient(130deg,#ffc684_0%,#ffed8f_32.81%,#ffd584_100%)] bg-clip-text text-transparent font-black font-Montserrat text-center uppercase">
                <span>Get 5 BTC</span>
              </h1>
              <h2 className="text-[24px] leading-[1] mb-[5px] bg-[linear-gradient(130deg,#ffc684_0%,#ffed8f_32.81%,#ffd584_100%)] bg-clip-text text-transparent font-black font-Montserrat text-center uppercase">
                + 180 free spins
              </h2>
            </section>
            <div
              className="bg-[url('https://frontend-prod.b6zcdn.com/img/signup-foreground.577b443.png')] bg-center bg-no-repeat bg-[size:auto_100%] flex-[1.5] w-full"
              style={{ minHeight: "250px" }}
            ></div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 bg-white rounded-r-lg p-8 flex flex-col relative">
          <button
            className="absolute -top-0 -right-0 text-gray-600 hover:text-gray-700 text-2xl"
            onClick={closeAuthModal}
          >
            &times;
          </button>

          <div className="mb-6 flex justify-center space-x-4">
            <button
              className={`text-lg font-semibold  pb-2   ${
                activeSection === "logIn"
                  ? "border-blue-600 border-b-2 text-blue-600"
                  : "border-b-0 text-gray-700"
              } `}
              onClick={() => changeSection("logIn")}
            >
              Log In
            </button>
            <button
              className={`text-lg font-semibold  pb-2  ${
                activeSection === "signUp"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "border-b-0 text-gray-700"
              } `}
              onClick={() => changeSection("signUp")}
            >
              Sign Up
            </button>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full p-3 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                &#9993;
              </span>
            </div>
            <div className="relative">
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full p-3 pl-10 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                &#128274;
              </span>
              <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer">
                &#128065;
              </span>
            </div>

            <div>
              <label
                htmlFor="currency"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Set currency
              </label>
              <div className="relative">
                <select
                  id="currency"
                  className="w-full p-3 pl-10 pr-10 border border-gray-300 rounded-md appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>BTC</option>
                  <option>ETH</option>
                  <option>LTC</option>
                </select>
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  &#x20BF;
                </span>
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                  &#9660;{" "}
                </span>
              </div>
            </div>

            <div className="flex items-start text-sm mt-4">
              <input
                id="receive_bonuses"
                type="checkbox"
                className="h-4 w-4 text-blue-600 border-gray-300 rounded mt-1"
                readOnly
              />
              <label htmlFor="receive_bonuses" className="ml-2 text-gray-700">
                I want to receive free bonuses every week{" "}
                <span className="text-orange-500">🔥</span>
              </label>
            </div>

            <div className="flex items-start text-sm">
              <input
                id="terms_conditions"
                type="checkbox"
                className="h-4 w-4 text-blue-600 border-gray-300 rounded mt-1"
                checked
                readOnly
              />
              <label htmlFor="terms_conditions" className="ml-2 text-gray-700">
                I agree to the
                <a href="#" className="text-blue-600 hover:underline">
                  Terms & Conditions
                </a>{" "}
                and
                <a href="#" className="text-blue-600 hover:underline">
                  Privacy Policy
                </a>
              </label>
            </div>

            <button
              className="w-full py-3 mt-6 rounded-md text-white font-bold uppercase"
              style={{
                background:
                  "linear-gradient(130deg,#ffc684_0%,#ffed8f_32.81%,#ffd584_100%)",
              }}
            >
              Sign Up
            </button>

            <div className="text-center mt-4">
              <a href="#" className="text-blue-600 text-sm hover:underline">
                I have a bonus code
              </a>
            </div>

            <div className="flex items-center my-6">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="mx-4 text-gray-500 text-sm">
                OR SIGN UP WITH
              </span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>

            <div className="flex justify-center space-x-4 mt-6">
              <button className="flex items-center justify-center w-12 h-12 border border-gray-300 rounded-full text-gray-700 text-xl hover:bg-gray-50">
                <CgGoogle />
              </button>
              <button className="flex items-center justify-center w-12 h-12 border border-gray-300 rounded-full text-gray-700 text-xl hover:bg-gray-50">
                <img
                  src="https://images.ctfassets.net/clixtyxoaeas/4rnpEzy1ATWRKVBOLxZ1Fm/a74dc1eed36d23d7ea6030383a4d5163/MetaMask-icon-fox.svg"
                  alt="Wallet"
                  className="w-6 h-6"
                />{" "}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
