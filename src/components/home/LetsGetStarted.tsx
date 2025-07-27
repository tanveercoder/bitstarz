const LetsGetStarted = () => {
  return (
    <div
      className="
        bg-[url('https://frontend-prod.b6zcdn.com/img/lets-start-bg.fc28bae.png'),linear-gradient(105.97deg,#ff00a8_-0.8%,#5200ff)]
        bg-center bg-cover bg-no-repeat text-white
        text-[12px]
        font-medium
        mb-[50px]
        py-[80px]
        w-full
    "
    >
      <div className="flex items-center justify-center h-full flex-col ">
        <strong
          className="text-white font-Montserrat text-[42px] 
                font-extrabold leading-[1.5] mb-[20px]"
        >
          Let's get started
        </strong>
        <button
          className="
            items-center bg-gradient-to-br from-[#ffe141] via-[#ffe927] to-[#f2b61b]
            border-[1px] border-solid border-[rgba(45,11,3,0.6)] rounded-[6px] px-[60px] py-[10px]
            shadow-[0_0_6px_rgba(255,220,129,0.6),inset_0_-6px_10px_rgba(242,156,27,0.8),inset_0_6px_10px_hsla(0,0%,100%,0.45),inset_0_0_11px_rgba(255,92,0,0.25)]
          text-[#161421] cursor-pointer flex flex-col font-Montserrat text-[18px] justify-center leading-[1.2] relative transition-all duration-250 ease-in-out
            before:bg-gradient-to-br before:from-[#ffe454] before:via-[#fff597] before:to-[#ffd25e]
            before:rounded-[6px]
            before:h-full before:w-full
            before:opacity-0
            before:transition-opacity before:duration-250 before:ease-in-out
            hover:before:opacity-100
          "
        >
          <strong className="uppercase font-bold  ">Sign Up Now</strong>
          <span className="">It only takes 1 minute</span>
        </button>
      </div>
    </div>
  );
};

export default LetsGetStarted;
