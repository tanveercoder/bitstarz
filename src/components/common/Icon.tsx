import { BiChevronRight, BiHome } from "react-icons/bi";
import { FaGift } from "react-icons/fa";
import { TbCherryFilled } from "react-icons/tb";
import { RiVipFill } from "react-icons/ri";
import { IoMdHelpCircle } from "react-icons/io";
import { CgMoreO } from "react-icons/cg";
import { LuNewspaper } from "react-icons/lu";

interface IconProps {
  iconName: string | null;
  className: string;
}
const Icon: React.FC<IconProps> = ({ iconName, className = "" }) => {
  let pathD = "";
  // Define SVG paths for various icons
  // You can add more cases here for other icons you need.
  switch (iconName) {
    case "home":
    case "i-icon-home":
      return <BiHome className={className} />;

    case "games":
    case "i-icon-games":
      return <TbCherryFilled className={className} />;

    case "promotions":
    case "i-icon-promotions":
      return <FaGift className={className} />;

    case "vip":
    case "i-icon-vip":
      return <RiVipFill className={className} />;

    case "help-center":
    case "i-icon-help-center":
      return <IoMdHelpCircle className={className} />;

    case "more":
    case "i-icon-more":
      return <CgMoreO className={className} />;

    case "news":
    case "i-icon-news":
      return <LuNewspaper className={className} />;
      break;
    case "right-arrow":
    case "i-icon-right":
      return <BiChevronRight className={className} />;

    case "checkmark":
    case "i-icon-checkmark":
      pathD = "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"; // Generic checkmark
      break;
    case "bonus":
    case "i-icon-bonus":
      pathD = "M12 2L6 12h12L12 2zM12 15l-4 6h8l-4-6z"; // Generic bonus/triangle icon
      break;
    case "tournament":
    case "i-icon-tournament":
      pathD =
        "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"; // Generic tournament/trophy icon
      break;
    case "jpm":
    case "i-icon-jpm":
      pathD =
        "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"; // Generic Jackpot/money icon (using star as placeholder)
      break;
    case "level-up":
    case "i-icon-level-up":
      pathD = "M12 2L4 15.5h5v6h6v-6h5L12 2z"; // Generic level-up/arrow icon
      break;
    // Add more cases for other specific icons from your sidebar_data
    case "slots":
    case "table-games":
    case "bitstarz-originals":
    case "jackpots":
    case "live-casino":
    case "bitcoin-games":
    case "top-games":
    case "exclusive-games":
    case "trending-games":
    case "game-shows":
    case "new-games":
    case "hold-and-win-games":
    case "megaways-games":
    case "classic-slots-games":
    case "book-of-games":
    case "provably-fair-games":
    case "livespin":
      pathD =
        "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.5v-11l6 5.5-6 5.5z"; // Placeholder for game-related icons
      break;
    default:
      // Fallback for unknown icons or if no path is provided
      pathD = "M0 0h24v24H0z"; // An empty path or a placeholder icon
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`w-5 h-5 ${className}`}
    >
      <path d={pathD} /> {/* Empty path or a simple placeholder */}
    </svg>
  );
};

export default Icon;
