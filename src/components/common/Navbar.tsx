// import BitstarzLogo from "/bitstarz-logo.svg";
// import { BiSearch } from "react-icons/bi";
// import useSidebarStore from "../../stores/sidebarStore";
// import useAuthStore from "../../stores/authStore";
// const Navbar = () => {
//   const isOpen = useSidebarStore((state) => state.isOpen);
//   const toggleSidebar = useSidebarStore((state) => state.toggleSidebar);
//   const setAuthSection = useAuthStore((state) => state.setActiveSection);
//   const openAuthSection = useAuthStore((state) => state.openModal);
//   return (
//     <div className="fixed left-0 top-0 w-full z-50 ">
//       <div
//         className="flex bg-[#0d0d0d] shadow-[0_4px_12px_rgba(22,20,33,.2)] h-[56px]
//         items-center flex-nowrap relative space-x-5 lg:px-5"
//       >
//         <button
//           data-cy="cy-navbar__menu"
//           // Tailwind classes for the button container
//           className="flex items-center justify-center w-[50px] h-[50px] rounded-full cursor-pointer relative
//                  transition-colors duration-300 ease-in-out shadow-md focus:outline-none"
//           onClick={toggleSidebar}
//         >
//           {/* Container for the hamburger lines to manage spacing and rotation origin */}
//           <div className="relative flex flex-col justify-between w-[60%] h-[20px]">
//             {/* Top line */}
//             <span
//               className={`block w-[80%] h-[3px] bg-white rounded-sm transition-all duration-300 ease-in-out
//                       ${isOpen ? "rotate-45 translate-y-[8.5px]" : ""}`}
//             ></span>
//             {/* Middle line */}
//             <span
//               className={`block w-full h-[3px] bg-white rounded-sm transition-all duration-300 ease-in-out
//                       ${isOpen ? "opacity-0" : ""}`}
//             ></span>
//             {/* Bottom line */}
//             <span
//               className={`block w-[80%] h-[3px] bg-white rounded-sm transition-all duration-300 ease-in-out
//                       ${isOpen ? "-rotate-45 -translate-y-[8.5px]" : ""}`}
//             ></span>
//           </div>
//         </button>
//         <a href="/">
//           <img
//             src={BitstarzLogo}
//             alt="Logo"
//             className="w-[121px] aspect-auto"
//           />
//         </a>
//         <div
//           className="bg-[#1b1928] rounded-[6px] flex h-[36px]
//                     backdrop-blur-[24px] cursor-pointer items-center 
//                     space-x-2 p-[10px] z-10 w-2xl"
//         >
//           <BiSearch className="w-[17px] h-[17px] text-[#d3d7bd]" />
//           <input
//             type="text"
//             name=""
//             id=""
//             className="bg-[#1b1928] text-[#d3d7bd] w-full focus:outline-0"
//             placeholder="Find game or game studio (try roulette, books...)"
//           />
//         </div>
//         <button
//           className="uppercase bg-[#2b2740] hover:[#3c3955]
//          text-white text-[14px] font-bold leading-[16px] rounded-md
//           px-[14px] lg:px-[30px] py-[10px] ml-auto"
//           onClick={() => {
//             setAuthSection("logIn");
//             openAuthSection();
//           }}
//         >
//           Log in
//         </button>
//         <button
//           className="uppercase bg-[#2b2740] hover:[#3c3955]
//         text-black text-[14px] font-bold leading-[16px] rounded-md
//         px-[14px] lg:px-[30px] py-[10px]
//         border border-[rgba(45,11,3,0.6)] 
//         cursor-pointer  relative transition-all duration-250 ease-in-out
//         bg-[linear-gradient(120deg,#ffe141,#ffe927,#f2b61b)]
//         shadow-[0_0_6px_rgba(255,220,129,0.6),inset_0_-6px_10px_rgba(242,156,27,0.8),inset_0_6px_10px_hsla(0,0%,100%,0.45),inset_0_0_11px_rgba(255,92,0,0.25)]
//         before:bg-gradient-to-br before:from-[#ffe454] before:via-[#fff597] before:to-[#ffd25e]
//         before:rounded-[6px]
//         before:h-full before:w-full
//         before:opacity-0
//         before:transition-opacity before:duration-250 before:ease-in-out
//         hover:before:opacity-100"
//           onClick={() => {
//             setAuthSection("signUp");
//             openAuthSection();
//           }}
//         >
//           sign up
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Navbar;
//RAHIL CODE START
import BitstarzLogo from "/bitstarz-logo.svg";
import { BiSearch } from "react-icons/bi";
import useSidebarStore from "../../stores/sidebarStore";
import useAuthStore from "../../stores/authStore";

const Navbar = () => {
  const isOpen = useSidebarStore((state) => state.isOpen);
  const toggleSidebar = useSidebarStore((state) => state.toggleSidebar);
  const setAuthSection = useAuthStore((state) => state.setActiveSection);
  const openAuthSection = useAuthStore((state) => state.openModal);

  return (
    <div className="fixed left-0 top-0 w-full z-50 bg-[#0d0d0d] shadow-md px-2 sm:px-4 h-[56px] flex items-center justify-between">
      {/* Left: Hamburger + Logo */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        <button
          onClick={toggleSidebar}
          className="relative w-[32px] h-[32px] sm:w-[36px] sm:h-[36px] flex items-center justify-center"
        >
          <div className="relative flex flex-col justify-between w-[60%] h-[20px]">
            <span
              className={`block w-[80%] h-[3px] bg-white rounded-sm transition-all duration-300 ease-in-out
                      ${isOpen ? "rotate-45 translate-y-[8.5px]" : ""}`}
            />
            <span
              className={`block w-full h-[3px] bg-white rounded-sm transition-all duration-300 ease-in-out
                      ${isOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-[80%] h-[3px] bg-white rounded-sm transition-all duration-300 ease-in-out
                      ${isOpen ? "-rotate-45 -translate-y-[8.5px]" : ""}`}
            />
          </div>
        </button>

        <a href="/">
          <img
            src={BitstarzLogo}
            alt="Logo"
            className="w-[80px] sm:w-[110px] h-auto"
          />
        </a>
      </div>

      {/* Right section for mobile/tablet */}
      <div className="flex items-center space-x-1 sm:space-x-2 lg:hidden">
        <button
          className="bg-[#2b2740] text-white text-xs sm:text-sm font-bold px-2 sm:px-4 py-1 sm:py-2 rounded-md"
          onClick={() => {
            setAuthSection("logIn");
            openAuthSection();
          }}
        >
          LOG IN
        </button>
        <button
          className="text-black text-xs sm:text-sm font-bold px-2 sm:px-4 py-1 sm:py-2 rounded-md 
            bg-gradient-to-br from-[#ffe141] via-[#ffe927] to-[#f2b61b]
            shadow-[0_0_6px_rgba(255,220,129,0.6),inset_0_-4px_8px_rgba(242,156,27,0.8),inset_0_4px_8px_hsla(0,0%,100%,0.45),inset_0_0_8px_rgba(255,92,0,0.25)]"
          onClick={() => {
            setAuthSection("signUp");
            openAuthSection();
          }}
        >
          SIGN UP
        </button>
        <button className="w-8 h-8 sm:w-9 sm:h-9 bg-[#2b2740] rounded-md flex items-center justify-center">
          <BiSearch className="text-white w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" />
        </button>
      </div>

      {/* Desktop Search Bar */}
      <div className="hidden lg:flex items-center bg-[#1b1928] rounded-md px-3 py-2 ml-5 w-[300px] md:w-[400px] lg:w-[450px]">
        <BiSearch className="text-[#d3d7bd] w-4 h-4" />
        <input
          type="text"
          placeholder="Find game or game studio (try roulette, books...)"
          className="bg-transparent text-[#d3d7bd] ml-2 w-full text-sm md:text-base focus:outline-none"
        />
      </div>

      {/* Desktop Auth Buttons */}
      <div className="hidden lg:flex items-center space-x-2 ml-auto">
        <button
          className="bg-[#2b2740] text-white text-sm font-bold px-4 py-2 rounded-md"
          onClick={() => {
            setAuthSection("logIn");
            openAuthSection();
          }}
        >
          LOG IN
        </button>
        <button
          className="text-black text-sm font-bold px-4 py-2 rounded-md 
            bg-gradient-to-br from-[#ffe141] via-[#ffe927] to-[#f2b61b]
            shadow-[0_0_6px_rgba(255,220,129,0.6),inset_0_-4px_8px_rgba(242,156,27,0.8),inset_0_4px_8px_hsla(0,0%,100%,0.45),inset_0_0_8px_rgba(255,92,0,0.25)]"
          onClick={() => {
            setAuthSection("signUp");
            openAuthSection();
          }}
        >
          SIGN UP
        </button>
      </div>
    </div>
  );
};

export default Navbar;
//RAHIL CODE end