import { BiChevronDown, BiChevronUp } from "react-icons/bi";
import { bannerAwards } from "../../data/bannerAwards";
import { depositIcons } from "../../data/depositIcons";
import { useSelectedCurrencyInDepositStore } from "../../stores/selectedCurrencyInDepositStore";
import { currencies } from "../../data/currencyData";

const Header = () => {
  const depositAmount = useSelectedCurrencyInDepositStore(
    (state) => state.depositAmount
  );
  const setDepositAmount = useSelectedCurrencyInDepositStore(
    (state) => state.setDepositAmount
  );
  const currentCurrency = useSelectedCurrencyInDepositStore(
    (state) => state.selectedCurrency
  );
  const setSelectedCurrency = useSelectedCurrencyInDepositStore(
    (state) => state.setSelectedCurrency
  );
  const isDropDownOpen = useSelectedCurrencyInDepositStore(
    (state) => state.isDropDownOpen
  );
  const toggleDropDown = useSelectedCurrencyInDepositStore(
    (state) => state.toggleDropDown
  );
  return (
    <div className="flex flex-col items-center relative font-Montserrat overflow-hidden lg:py-[80px]">
      <img
        src="https://frontend-prod.b6zcdn.com/img/index-banner-bg.58138fb.jpg"
        alt="Banner Background"
        className="absolute left-0 top-0 object-bottom w-full h-full object-cover max-w-full"
      />
      <div
        className="bg-white rounded-[16px] shadow-[0_8px_24px_rgba(22,20,33,0.25)] flex mb-[40px]
        w-[700px] z-[1]"
      >
        <div className="flex flex-col pt-[30px] pb-[38px] px-[30px] w-full space-y-3">
          <h3
            className="text-center text-[18px] font-extrabold font-Montserrat leading-[1.4px]
            mb-[20px] text-[#161421]"
          >
            Quick Deposit & Play
          </h3>
          <div className="space-y-3">
            <div className="bg-[#f2f6f9] border border-[#dfe4e8] flex rounded-[6px] relative z-[3] ">
              <div className="border-r border-[#dfe4e8] px-[14px] items-center flex flex-basis-[50%]">
                <span className="text-[18px]">$</span>
                <input
                  type="text"
                  name=""
                  id="depositInputBox"
                  placeholder="Enter Deposit Amount"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(parseFloat(e.target.value))}
                  inputMode="decimal"
                  maxLength={13}
                  className="bg-transparent rounded-tr-[6px] rounded-bl-[6px]
                      text-[18px] font-bold leading-[1.15] text-[#161421] w-full focus:outline-0
                    "
                />
              </div>
              <div className="flex items-center flex-basis-[50%] min-w-[140px]">
                <div className="w-full relative font-Inter text-[#161421] ">
                  <div
                    className="items-center rounded-r-[6px] cursor-pointer flex h-[50px] p-[5px] px-[10px] relative w-[calc(100%+1px)]"
                    onClick={toggleDropDown}
                  >
                    <img
                      src={currentCurrency.icon}
                      alt={currentCurrency.symbol}
                      className="w-[24px] h-[24px] mr-[10px] max-w-full max-h-full overflow-hidden"
                    />
                    <div>
                      <span className="text-[18px] font-semibold leading-[22px] ">
                        {currentCurrency.symbol}
                      </span>
                    </div>
                    <span className="items-center bg-[#585d6d] text-white rounded-full flex h-[18px] justify-center ml-auto mr-[5px] w-[18px]">
                      {isDropDownOpen ? <BiChevronUp /> : <BiChevronDown />}
                    </span>
                    {isDropDownOpen && (
                      <div
                        className="bg-white border border-[#dfe4e8] rounded-b-[6px] left-[-1px] max-h-[215px] overflow-auto absolute top-full w-[calc(100%+2px)]"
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
                              <span className="text-[16px]">
                                {currency.symbol}
                              </span>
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
          <button
            className="uppercase bg-[#2b2740] hover:[#3c3955]
              text-black text-[14px] font-bold leading-[16px] rounded-md
                px-[14px] lg:px-[30px] py-[10px]
                border border-[rgba(45,11,3,0.6)] 
                cursor-pointer 
                bg-[linear-gradient(120deg,#ffe141,#ffe927,#f2b61b)]
                shadow-[0_0_6px_rgba(255,220,129,0.6),inset_0_-6px_10px_rgba(242,156,27,0.8),inset_0_6px_10px_hsla(0,0%,100%,0.45),inset_0_0_11px_rgba(255,92,0,0.25)]
                relative
                before:content-['']
                before:absolute
                before:top-1/2
                before:-translate-y-1/2
                before:h-0 before:w-0
                before:border-t-[13px] before:border-b-[13px] before:border-r-[13px]
                before:border-t-transparent before:border-b-transparent before:border-r-[#18b084]
                before:left-[calc(100%+18px)]
                "
          >
            start playing
          </button>
          <div className="flex items-center justify-evenly min-h-[14px] max-h-[14px] mt-4 ">
            {depositIcons.map((icon, index) => (
              <img
                key={index}
                src={icon.imageUrl}
                alt={icon.name}
                className="w-auto h-[14px] "
              />
            ))}
          </div>
          <div>
            <button className="bg-none  text-[#9ea4ae] cursor-pointer text-[12px] hover:underline">
              I have a bonus code
            </button>
          </div>
        </div>
        <div
          className="flex flex-col items-center justify-center text-center
          bg-[#18b084] bg-[url('https://frontend-prod.b6zcdn.com/img/cta-bg.6b3ea5a.jpg')] bg-center bg-cover bg-no-repeat
            rounded-tr-[16px] rounded-br-[16px]
          text-white
            p-[30px_20px]
            relative
            flex-shrink-0
            w-[345px]"
        >
          <h3 className="font-Montserrat text-[18px] font-extrabold leading-[1.4] text-center mb-[15px]">
            Welcome Bonus Offer
          </h3>
          <strong className="block text-[48px] font-extrabold leading-[1.2] whitespace-pre-line">
            Get 5 BTC
          </strong>
          <span className="block text-[26px] font-extrabold leading-[1] mt-[20px]">
            + 180 Free Spins
          </span>
        </div>
      </div>
      <div className="flex items-center justify-center gap-[11px] relative z-10 fill-white">
        {[...bannerAwards, ...bannerAwards].map((award, index) => (
          <img
            src={award}
            alt={`Award ${index + 1}`}
            key={index}
            className="w-[50px] h-[50px] rounded-[10px]"
          />
        ))}
      </div>
    </div>
  );
};

export default Header;
