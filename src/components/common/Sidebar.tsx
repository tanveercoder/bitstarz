import { IoClose } from "react-icons/io5";
import useSidebarStore from "../../stores/sidebarStore";
import { sidebarItems } from "../../data/sidebarItemsData";
import Icon from "./Icon";
import { BiChevronDown } from "react-icons/bi";

const Sidebar = () => {
  const isSidebarOpen = useSidebarStore((state) => state.isOpen);
  const isSubMenuOpen = useSidebarStore((state) => state.isSubMenuOpen);
  const toggleSubMenu = useSidebarStore((state) => state.toggleSubMenu);

  return (
    <div
      className={`fixed top-[56px] bottom-0 left-0  ${
        isSidebarOpen ? "w-full lg:w-[240px]" : "w-0 lg:w-0"
      } z-[103] overflow-hidden  `}
    >
      <div className="lg:hidden bg-[#161421] border-b border-[#2b2740] h-[56px] px-[15px] relative w-full z-[3]">
        <img
          src="https://frontend-prod.b6zcdn.com/img/bitstarz-logo.848832b.svg"
          alt="Bitstarz logo"
          className="mx-auto max-w-full h-auto align-middle overflow-clip"
        />
        <button className="bg-[#2b2740] hover:bg-[#3c3955] disabled:text-[#57546e]">
          <IoClose className="text-xl text-white" />
        </button>
      </div>
      <div className="h-full w-full relative overflow-y-auto bg-[#161421]  px-[10px] pt-[10px] pb-[180px]">
        <ul>
          {sidebarItems.map((data) => {
            const hasSubItems = data.sub_items && data.sub_items.length > 0;
            const isCurrentSubMenuOpen = useSidebarStore((state) =>
              state.isSubMenuOpen(data.text)
            );

            return (
              <li key={data.icon_id} className="mb-1">
                {" "}
                {/* Added mb-1 for spacing */}
                <a
                  href={data.href}
                  onClick={(e) => {
                    if (hasSubItems) {
                      e.preventDefault(); // Prevent navigation if it has sub-items
                      console.log("Toggle Sub Menu Triggered");
                      console.log(
                        `${data.text} submenu Open ${isSubMenuOpen(data.text)}`
                      );
                      toggleSubMenu(data.text); // Toggle submenu state
                    }
                  }}
                  className={`
                    items-center rounded-md cursor-pointer flex h-full min-h-[40px] py-0 pl-[13px]
                    pr-[5px] relative w-full no-underline transition-colors duration-200
                    ${
                      isCurrentSubMenuOpen
                        ? "bg-[#2b2740]"
                        : "hover:bg-[#2b2740]/60"
                    }
                    ${
                      data.href === window.location.pathname
                        ? "bg-[#2b2740]"
                        : ""
                    } 
                  `}
                >
                  <Icon
                    iconName={data.icon_id}
                    className="text-xl text-white mr-[20px] fill-[#9ea4ae] w-[18px] h-[18px]"
                  />
                  <span className="text-[#9ea4ae] font-normal capitalize text-[14px] ">
                    {data.text}
                  </span>
                  {hasSubItems && (
                    <span
                      className={`
                        items-center bg-[#2b2740] rounded-full flex h-[20px] justify-center ml-auto w-[20px]
                        transform transition-transform duration-200
                        ${isCurrentSubMenuOpen ? "rotate-180" : ""}
                      `}
                    >
                      <BiChevronDown className="text-white" />
                    </span>
                  )}
                </a>
                {/* Conditionally render sub-items based on submenu state */}
                {hasSubItems && (
                  <ul
                    className="
                     rounded-md mt-1 mb-2
                     overflow-hidden transition-all duration-300 ease-in-out 
                    "
                  >
                    {data.sub_items?.map((subItem: any, subIndex: number) => (
                      <li className="py-2" key={subIndex}>
                        <a
                          href={subItem.href}
                          className={`
                                  flex items-center text-white text-sm no-underline
                                hover:bg-[#2b2740] transition-colors duration-200
                                ${
                                  subItem.is_active
                                    ? "bg-[#2b2740] font-semibold"
                                    : ""
                                }
                                px-4 py-2
                                    `}
                        >
                          {subItem.icon_id && (
                            <Icon
                              iconName={subItem.icon_id}
                              className="w-4 h-4  text-white mr-[20px]"
                            />
                          )}
                          <span
                            className={`${
                              subItem.has_badge ? "relative pr-10 " : ""
                            }`}
                          >
                            {subItem.text}
                            {subItem.has_badge && (
                              <span
                                className="
                                  absolute right-0 top-1/2 -translate-y-1/2
                                 text-white text-xs font-bold
                                  px-2 py-0.5 rounded-md bg-[#e31351]
                                  "
                              >
                                {subItem.badge_text}
                              </span>
                            )}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
