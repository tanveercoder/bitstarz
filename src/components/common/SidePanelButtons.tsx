import { BsFillTrophyFill } from "react-icons/bs";
import useSidebarPanelStore from "../../stores/rightSidebarPanel";
import { languages } from "../../data/languages";
import { IoChatbubblesOutline, IoClose } from "react-icons/io5";
import { helpPanelItems } from "../../data/helpDataItems";
import { MdPayments } from "react-icons/md";
import { BiChevronRight } from "react-icons/bi";
import { FcFaq } from "react-icons/fc";
import { socialLinksData } from "../../data/socailLinksData";
import SocialIcon from "../SocialIcon";
const SidePanelButtons = () => {
  const isTournamentPanelOpen = useSidebarPanelStore(
    (state) => state.isTournamentOpen
  );
  const openTournament = useSidebarPanelStore((state) => state.openTournament);
  const closeTournament = useSidebarPanelStore(
    (state) => state.closeTournament
  );
  const isHelpPanelOpen = useSidebarPanelStore((state) => state.isHelpOpen);
  const openHelp = useSidebarPanelStore((state) => state.openHelp);
  const closeHelp = useSidebarPanelStore((state) => state.closeHelp);
  const expandLangSelector = useSidebarPanelStore(
    (state) => state.expandLangSelector
  );
  const toggleExpandLangSelector = useSidebarPanelStore(
    (state) => state.toggleExpandLangSelector
  );
  return (
    <div className="ml-auto relative transition-all duration-300 ease-in w-full">
      <aside>
        <div className="fixed right-0 top-[262px] transition-transform duration-500 ease-in z-[104] ">
          <div
            className="items-center bg-[#e5b400] rounded-l-[6px] cursor-pointer flex
           text-[18px] h-[40px] justify-center mb-[5px] text-center transition-all duration-300 ease-in-out w-[40px]"
            onClick={openTournament}
          >
            <BsFillTrophyFill className="text-white fill-[#fff]" />
          </div>
          <div
            className="items-center bg-[#00bd71] rounded-l-[6px] cursor-pointer flex
           text-[18px] h-[99px] justify-center mb-[5px] text-center transition-colors duration-300 
           ease-in-out w-[40px] whitespace-nowrap"
            onClick={openHelp}
          >
            <span
              className="text-white text-[22px] font-normal text-center
            rotate-90"
            >
              HELP
            </span>
          </div>
          <nav
            className={`
              hidden 
          items-stretch lg:flex flex-row flex-nowrap h-[44px] justify-start mb-[5px] absolute
           ${
             expandLangSelector ? "translate-x-[-132px]" : "translate-x-[-3px]"
           } transition-transform duration-500 ease-in-out whitespace-nowrap gap-0.5`}
            onClick={toggleExpandLangSelector}
          >
            {languages.map((lang) => (
              <a
                key={lang.id}
                href={`#${lang.href}`}
                className="inline-block h-[40px] ml-[3px] w-[40px]"
              >
                <img
                  src={lang.flagIcon}
                  alt={lang.name}
                  className="rounded-[6px] fill-[#fff] mr-[20px] h-[40px] w-[40px]"
                />
              </a>
            ))}
          </nav>
          {/* Help Panel  */}
          <div
            className={`bg-[#2b2740] box-border text-[#dfe4e8] flex flex-col h-full min-h-full 
            overflow-x-hidden overflow-y-auto fixed right-0 top-0 transition-all duration-300 ease-in-out 
            ${isHelpPanelOpen ? "w-[340px]  z-[104]" : "w-0"}`}
          >
            <div className="items-center bg-[#3c3955] justify-between flex py-[14px] pl-[10px] pr-[20px]">
              <span className="text-white font-normal uppercase text-[18px] leading-[21px]">
                HELP
              </span>
              <button
                className="
              bg-[var(--bg-color)]
              hover:bg-[var(--bg-color-hover)]
              active:bg-[var(--bg-color-click)]
              disabled:text-[var(--color-disabled)]
              disabled:bg-[var(--bg-color-disabled)]
              rounded-[6px] p-[10px]"
                onClick={closeHelp}
              >
                <IoClose className="text-white text-xl" />
              </button>
            </div>
            <div>
              <ul>
                {helpPanelItems.map((item) => (
                  <li className="border-b border-[#3c3955]" key={item.id}>
                    <a
                      href={item.href}
                      className="items-center  text-[#d3d7db] w-full
                     font-normal leading-[19px] text-[16px] transition-all duration-300 ease-in 
                     py-[18px]  "
                    >
                      <div className="flex items-center space-x-5  pl-[15px] pr-[21px] ">
                        {item.icon === "i-help-panel-faq-icon" ? (
                          <FcFaq className="" />
                        ) : item.icon === "i-help-panel-payment-icon" ? (
                          <MdPayments />
                        ) : (
                          ""
                        )}
                        <span>{item.text}</span>
                        <BiChevronRight className="ml-auto text-2xl" />
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <section>
              <div className="border-b border-[#3c3955] py-[18px] pr-[18px] pl-[21px]">
                <h4 className="items-center flex mb-[17px]">
                  <IoChatbubblesOutline className="fill-[#fff] text-xl" />
                  <span className="text-[#fff] text-[16px] font-normal leading-[18px] ml-[16px]">
                    Premium Support{" "}
                  </span>
                </h4>
                <span className="text-[#dfe4e8] text-[14px] font-normal leading-[21px] mb-[13px]">
                  For general questions and issues, please contact our premium
                  support via the email below or via live chat.
                </span>
                <div className="items-center flex gap-x-2 ">
                  <span
                    className="text-white cursor-pointer font-semibold 
                    leading-[18px] underline text-[12px]"
                  >
                    Live Chat
                  </span>
                  <a
                    href="mailto:support@bitstarz.com"
                    className="text-white cursor-pointer font-semibold 
                    leading-[18px] underline text-[12px]"
                  >
                    support@bitstarz.com
                  </a>
                </div>
              </div>
            </section>
            <div className="flex items-end flex-grow-[1] flex-shrink-[0] justify-center mb-[10px] ">
              <a href="https://quality.livechatinc.com/3736711/%202">
                <svg
                  width="240"
                  height="144"
                  viewBox="0 0 444 258"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <rect
                      id="quality-a"
                      width="436"
                      height="248"
                      rx="40"
                    ></rect>
                    <path
                      d="M0 0h435v8c0 22.09139-17.90861 40-40 40H40C17.90861 48 0 30.09139 0 8V0z"
                      id="b"
                    ></path>
                    <path
                      id="c"
                      d="M27.2 0l8.4 17 18.8 2.7L40.8 33 44 51.7 27.2 43l-16.8 8.7L13.6 33 0 19.7 18.8 17l8.4-17"
                    ></path>
                  </defs>
                  <g fill="none" fillRule="evenodd">
                    <g transform="translate(4 4)">
                      <use fill="transparent" xlinkHref="#quality-a"></use>
                      <rect
                        stroke="#3A3A3A"
                        strokeWidth="4"
                        width="438"
                        height="252"
                        rx="40"
                      ></rect>
                    </g>
                    <g fill="#D7D7D7" y="27">
                      <text
                        opacity=".8"
                        fontFamily="-apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif"
                        fontSize="24"
                        transform="translate(0 148)"
                        x="50%"
                        y="50%"
                      >
                        <tspan y="27" textAnchor="middle">
                          4.5/5.0 - 885 ratings
                        </tspan>
                      </text>
                    </g>
                    <g transform="translate(6 206)">
                      <path
                        fill="transparent"
                        d="M-1.5-1.5h437V8c0 22.9198171-18.580183 41.5-41.5 41.5H40C17.0801829 49.5-1.5 30.9198171-1.5 8v-9.5z"
                      ></path>
                    </g>
                    <text
                      opacity=".8"
                      fontFamily="-apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif"
                      fontSize="22"
                      letterSpacing=".191304"
                      fill="#D7D7D7"
                      transform="translate(4 204)"
                    >
                      <tspan x="181" y="34">
                        Verified by LiveChat
                      </tspan>
                    </text>
                    <text
                      opacity=".8"
                      fontFamily="-apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif"
                      fontSize="22"
                      fill="#D7D7D7"
                      transform="translate(4 204)"
                    >
                      <tspan x="47" y="34">
                        Jun. 2025
                      </tspan>
                    </text>
                    <text
                      fontFamily="-apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif"
                      fontSize="28"
                      fontWeight="500"
                      fill="#D7D7D7"
                      transform="translate(0 4)"
                      x="50%"
                      y="50%"
                    >
                      <tspan y="51" textAnchor="middle" letterSpacing="0">
                        EXCELLENT SERVICE
                      </tspan>
                    </text>
                    <g fillRule="nonzero" fill="#D46D39">
                      <path
                        d="M79.18 80l8.39 17.02 18.79 2.72-13.59 13.25 3.2 18.71-16.79-8.83-16.8 8.83 3.21-18.71L52 99.74l18.78-2.72L79.18 80"
                        fill="#D46D39"
                        fillRule="nonzero"
                      ></path>
                      <path
                        d="M150.18 80l8.39 17.02 18.79 2.72-13.59 13.25 3.2 18.71-16.79-8.83-16.8 8.83 3.21-18.71L123 99.74l18.78-2.72 8.4-17.02"
                        fill="#D46D39"
                        fillRule="nonzero"
                      ></path>
                      <path
                        d="M221.18 80l8.39 17.02 18.79 2.72-13.59 13.25 3.2 18.71-16.79-8.83-16.8 8.83 3.21-18.71L194 99.74l18.78-2.72 8.4-17.02"
                        fill="#D46D39"
                        fillRule="nonzero"
                      ></path>
                      <path
                        d="M292.18 80l8.39 17.02 18.79 2.72-13.59 13.25 3.2 18.71-16.79-8.83-16.8 8.83 3.21-18.71L265 99.74l18.78-2.72 8.4-17.02"
                        fill="#D46D39"
                        fillRule="nonzero"
                      ></path>
                      <g transform="translate(336 80)">
                        <mask id="d" fill="#fff">
                          <use xlinkHref="#c"></use>
                        </mask>
                        <use
                          fill="#D46D39"
                          fillRule="nonzero"
                          xlinkHref="#c"
                        ></use>
                        <path
                          fill="#ECEFF1"
                          d="M27 0h28v52H27z"
                          mask="url(#d)"
                        ></path>
                      </g>
                    </g>
                  </g>
                </svg>
              </a>
            </div>
            <div className=" flex items-center justify-center mx-auto ">
              <ul className="items-center flex gap-[4px] justify-center pointer-events-none">
                {socialLinksData.map((link) => (
                  <SocialIcon key={link.id} link={link} />
                ))}
              </ul>
            </div>
          </div>
          {/* Tournament Panel  */}
          <div
            className={`bg-[#2b2740] box-border text-[#dfe4e8] flex flex-col h-full min-h-full 
            overflow-x-hidden overflow-y-auto fixed right-0 top-0 transition-all duration-300 ease-in-out 
            ${isTournamentPanelOpen ? "w-[340px]  z-[104]" : "w-0"}`}
          >
            <div className="items-center bg-[#3c3955] justify-between flex py-[14px] pl-[10px] pr-[20px]">
              <span className="text-white font-normal uppercase text-[18px] leading-[21px]">
                TOURNAMENTS
              </span>
              <button
                className="
                bg-[var(--bg-color)]
                hover:bg-[var(--bg-color-hover)]
                active:bg-[var(--bg-color-click)]
                disabled:text-[var(--color-disabled)]
                disabled:bg-[var(--bg-color-disabled)]
                  rounded-[6px] p-[10px]"
                onClick={closeTournament}
              >
                <IoClose className="text-white text-xl" />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default SidePanelButtons;
