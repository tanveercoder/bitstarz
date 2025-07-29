import { IoClose } from "react-icons/io5";
import useSidebarStore from "../../stores/sidebarStore";

const Sidebar = () => {
  const isSidebarOpen = useSidebarStore((state) => state.isOpen);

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
      <div className="h-full w-full relative overflow-y-auto bg-[#161421] px-[10px] pt-[10px] pb-[180px]"></div>
    </div>
  );
};

export default Sidebar;
