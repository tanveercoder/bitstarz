import { BiChevronDown, BiChevronUp } from "react-icons/bi";
import { bannerAwards } from "../../data/bannerAwards";
import { depositIcons } from "../../data/depositIcons";
import { useSelectedCurrencyInDepositStore } from "../../stores/selectedCurrencyInDepositStore";
import { currencies } from "../../data/currencyData";

const Header = () => {
  const depositAmount = useSelectedCurrencyInDepositStore((s) => s.depositAmount);
  const setDepositAmount = useSelectedCurrencyInDepositStore((s) => s.setDepositAmount);
  const currentCurrency = useSelectedCurrencyInDepositStore((s) => s.selectedCurrency);
  const setSelectedCurrency = useSelectedCurrencyInDepositStore((s) => s.setSelectedCurrency);
  const isDropDownOpen = useSelectedCurrencyInDepositStore((s) => s.isDropDownOpen);
  const toggleDropDown = useSelectedCurrencyInDepositStore((s) => s.toggleDropDown);

  return (
    <div className="relative w-full overflow-hidden font-Montserrat py-[40px] lg:py-[80px]">
      {/* Responsive Background Images */}
      {/* Desktop BG */}
      <img
        src="https://frontend-prod.b6zcdn.com/img/index-banner-bg.58138fb.jpg"
        alt="Banner Background"
        className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 w-full h-full object-cover z-0"
      />
      {/* Mobile BG */}
      <img
        src="/index-banner-bg-mobile.jpg"
        alt="Mobile Background"
        className="block lg:hidden absolute top-0 left-1/2 -translate-x-1/2 w-full h-full object-cover z-0"
      />

      {/* Main content wrapper */}
      <div className="relative z-10 px-4 lg:px-0 max-w-[1420px] mx-auto flex flex-col items-center">
        {/* Deposit box and banner */}
        <div
          className="
            bg-white
            rounded-[16px]
            shadow-[0_8px_24px_rgba(22,20,33,0.25)]
            flex flex-col-reverse lg:flex-row
            mb-[40px]
            w-full
            max-w-[700px]
          "
        >
          {/* Left side: Deposit Box */}
          <div className="flex flex-col pt-[30px] pb-[38px] px-[20px] sm:px-[30px] w-full space-y-3">
            <h3 className="text-center text-[18px] font-extrabold mb-[20px] text-[#161421]">
              Quick Deposit & Play
            </h3>
            <div className="space-y-3">
              <div className="bg-[#f2f6f9] border border-[#dfe4e8] flex rounded-[6px] relative z-[3]">
                <div className="border-r border-[#dfe4e8] px-[14px] items-center flex w-1/2">
                  <span className="text-[18px]">$</span>
                  <input
                    type="text"
                    id="depositInputBox"
                    placeholder="Enter Deposit Amount"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(parseFloat(e.target.value))}
                    inputMode="decimal"
                    maxLength={13}
                    className="bg-transparent text-[18px] font-bold text-[#161421] w-full focus:outline-0 ml-2"
                  />
                </div>
                <div className="flex items-center w-1/2 min-w-[140px]">
                  <div className="w-full relative text-[#161421]">
                    <div
                      className="items-center rounded-r-[6px] cursor-pointer flex h-[50px] px-[10px] relative w-[calc(100%+1px)]"
                      onClick={toggleDropDown}
                    >
                      <img
                        src={currentCurrency.icon}
                        alt={currentCurrency.symbol}
                        className="w-[24px] h-[24px] mr-[10px]"
                      />
                      <span className="text-[18px] font-semibold leading-[22px]">
                        {currentCurrency.symbol}
                      </span>
                      <span className="items-center bg-[#585d6d] text-white rounded-full flex h-[18px] justify-center ml-auto mr-[5px] w-[18px]">
                        {isDropDownOpen ? <BiChevronUp /> : <BiChevronDown />}
                      </span>
                      {isDropDownOpen && (
                        <div
                          className="bg-white border border-[#dfe4e8] rounded-b-[6px] left-[-1px] max-h-[215px] overflow-auto absolute top-full w-[calc(100%+2px)] z-10"
                          onClick={toggleDropDown}
                        >
                          <ul>
                            {currencies.map((currency) => (
                              <li
                                key={currency.symbol}
                                className="flex items-center p-[10px] hover:bg-[#f2f6f9] cursor-pointer border-b border-[#dfe4e8]"
                                onClick={() => {
                                  setSelectedCurrency(currency);
                                  toggleDropDown();
                                }}
                              >
                                <img
                                  src={currency.icon}
                                  alt={currency.symbol}
                                  className="w-[24px] h-[24px] mr-[10px]"
                                />
                                <span className="text-[16px]">{currency.symbol}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              className="
                uppercase
                text-black
                text-[14px] font-bold leading-[16px]
                rounded-md
                px-[14px] lg:px-[30px] py-[10px]
                border border-[rgba(45,11,3,0.6)]
                cursor-pointer
                bg-[linear-gradient(120deg,#ffe141,#ffe927,#f2b61b)]
                shadow-[0_0_6px_rgba(255,220,129,0.6),inset_0_-6px_10px_rgba(242,156,27,0.8),inset_0_6px_10px_hsla(0,0%,100%,0.45),inset_0_0_11px_rgba(255,92,0,0.25)]
                relative
                lg:before:content-['']
                lg:before:absolute
                lg:before:top-1/2
                lg:before:-translate-y-1/2
                lg:before:h-0 lg:before:w-0
                lg:before:border-t-[13px] lg:before:border-b-[13px] lg:before:border-r-[13px]
                lg:before:border-t-transparent lg:before:border-b-transparent lg:before:border-r-[#18b084]
                lg:before:left-[calc(100%+18px)]
              "
            >
              start playing
            </button>

            <div className="flex items-center justify-evenly min-h-[14px] max-h-[14px] mt-4">
              {depositIcons.map((icon, idx) => (
                <img key={idx} src={icon.imageUrl} alt={icon.name} className="h-[14px]" />
              ))}
            </div>

            <button className="text-[#9ea4ae] cursor-pointer text-[12px] hover:underline">
              I have a bonus code
            </button>
          </div>

          {/* Right side: Banner */}
          <div
            className="
              flex flex-col items-center justify-center text-center
              bg-[#18b084] bg-[url('https://frontend-prod.b6zcdn.com/img/cta-bg.6b3ea5a.jpg')]
              bg-center bg-cover bg-no-repeat
              text-white
              p-[30px_20px]
              flex-shrink-0
              w-full lg:w-[345px]
              rounded-t-[16px] lg:rounded-tr-[16px] lg:rounded-br-[16px] lg:rounded-tl-none
            "
          >
            <h3 className="text-[18px] font-extrabold mb-[15px]">Welcome Bonus Offer</h3>
            <strong className="block text-[48px] font-extrabold leading-[1.2] whitespace-pre-line">
              Get 5 BTC
            </strong>
            <span className="block text-[26px] font-extrabold mt-[20px]">
              + 180 Free Spins
            </span>
          </div>
        </div>

        {/* Awards Section */}
        <div className="flex flex-wrap justify-center gap-[11px] fill-white">
          {[...bannerAwards, ...bannerAwards].map((award, idx) => (
            <img
              key={idx}
              src={award}
              alt={`Award ${idx + 1}`}
              className="w-[50px] h-[50px] rounded-[10px]"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Header;