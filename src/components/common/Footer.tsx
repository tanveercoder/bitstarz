// src/components/Footer.tsx
import React, { useRef, useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa"; // Assuming these icons are used
import { providerImagesData } from "../../data/providerImageData";
import { socialLinksData } from "../../data/socailLinksData";
import SocialIcon from "../SocialIcon";
// import ProviderImage from "../ProviderImage";
import { copyrightNavLinksData } from "../../data/copyrightNavLinkData";
import { copyrightIconsData } from "../../data/copyrightIconsData";
import ProviderImageSection from "../ProviderImage";

const Footer: React.FC = () => {
  const swiperInnerRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const AVERAGE_ITEM_WIDTH = 90; // This needs to be calibrated to your actual CSS for .bs-c-footer-swiper__item

  const totalPages = Math.ceil(providerImagesData.length / 5); // Assuming 5 items visible at once, adjust as needed

  const handleProviderSwipeLeft = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleProviderSwipeRight = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  useEffect(() => {
    if (swiperInnerRef.current) {
      const offset = currentPage * (AVERAGE_ITEM_WIDTH * 5); // Slide by 5 items worth of width
      swiperInnerRef.current.style.transition = "transform 0.3s ease-in-out";
      swiperInnerRef.current.style.transform = `translateX(-${offset}px)`;
    }
  }, [currentPage, providerImagesData]);

  return (
    <footer
      id="index-footer"
      className="bg-[#1b1928] py-[40px] pb-[35px] relative z-10"
    >
      <div className="flex flex-col mx-auto max-w-[1420px] px-[45px] w-full">
        {/* Placeholder for other footer sections like links/columns */}
        {/* You'd place content for footer__inner sections here */}

        <div className=" flex items-center justify-center ">
          <ul className="items-center flex gap-[8px] lg:gap-[20px] justify-center pointer-events-none">
            {socialLinksData.map((link) => (
              <SocialIcon key={link.id} link={link} />
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-[#2b2740] ">
        <div className="mt-[40px] mx-auto max-w-[1330px] px-[40px] py-[32px] relative text-center w-full">
          <div id="footer-providers-slider">
            <div className="px-[40px]">
              <button
                disabled={currentPage === 0}
                onClick={handleProviderSwipeLeft}
                className="bg-[3c3955] text-white left-0 m-0 opacity-0 absolute top-1/2 transform -translate-y-1/2 
                transition-opacity duration-300 ease-in-out hover:bg-[57546e] disabled:bg-[#838199] disabled:cursor-not-allowed "
                aria-label="Swipe left"
              >
                <FaArrowLeft />
              </button>
              <div
                ref={swiperInnerRef}
                className="bs-c-swiper bs-c-footer-swiper flex overflow-hidden relative"
              >
                {" "}
                {/* Dynamic width for slider */}
                {providerImagesData.map((image) => (
                  <ProviderImageSection key={image.id} image={image} />
                ))}
              </div>
              <button
                disabled={currentPage === totalPages - 1}
                onClick={handleProviderSwipeRight}
                className="bg-[3c3955] text-[#838199] left-0 m-0 opacity-0 absolute top-1/2 transform -translate-y-1/2 
                transition-opacity duration-300 ease-in-out hover:bg-[57546e] disabled:bg-[#838199] disabled:cursor-not-allowed "
                aria-label="Swipe right"
              >
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="text-[#9ea4ae] flex flex-col leading-[1.5] mx-auto max-w-[1420px] pt-[15px] px-[45px] pb-[50px] w-full">
        <div className=" flex flex-col lg:flex-row lg:items-center gap-[20px] ">
          <p className="mr-auto">
            Copyright &copy; 2014-2025 BitStarz. All Rights Reserved.
          </p>
          <ul className="flex gap-[10px] lg:gap-[30px]">
            {copyrightNavLinksData.map((link) => (
              <li key={link.id}>
                <a href={link.href} className="text-[10px] lg:text-xl">
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex items-center gap-[18px]">
            {copyrightIconsData.map((icon) => (
              <li key={icon.id}>
                {icon.isSeal ? (
                  <a
                    href={icon.href}
                    target="_blank"
                    rel="nofollow"
                    className="seal-container"
                  >
                    <img src={icon.src} alt={icon.alt} className="seal-logo" />
                  </a>
                ) : (
                  <img
                    src={icon.src}
                    alt={icon.alt}
                    className="max-w-full h-[32px]"
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
        <p className=" block my-[1em] mx-0">
          BitStarz was the first multi-currency online casino to offer play in
          major international currencies such as Dollars and Euros as well as
          Bitcoin and other Cryptocurrencies. www.bitstarz.com is operated by
          Gareton B.V. registered under No. 160656 at Scharlooweg&nbsp;
          39,&nbsp; Willemstad,&nbsp; Curaçao. This&nbsp; website&nbsp; is&nbsp;
          licensed&nbsp; and&nbsp; authorized&nbsp; by&nbsp; the Curaçao Gaming
          Control Board (license no.OGL/2024/165/0185).
          <br />
          <br />
          Contact:{" "}
          <a href="mailto:support@bitstarz.com">support@bitstarz.com.</a>
        </p>
        {/* Placeholder for other footer content like payment options / licenses at the bottom */}
      </div>
    </footer>
  );
};

export default Footer;
