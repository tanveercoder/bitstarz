import React from "react";
import type { ProviderImage } from "../types/footerDataTypes";
interface ProviderImageProps {
  image: ProviderImage;
  // This is crucial for the swiper logic in the parent component
  // to correctly calculate slide width based on the inline style.
  // It's applied directly here as it comes from the HTML.
  extraStyle?: React.CSSProperties;
}

const ProviderImageSection: React.FC<ProviderImageProps> = ({
  image,
  extraStyle,
}) => {
  const imgElement = <img src={image.src || undefined} alt={image.alt} />;

  return (
    <span
      className="bs-c-footer-swiper__item mr-[41px] max-w-[140px] w-full "
      style={{ minWidth: `${image.minWidth}px`, ...extraStyle }}
    >
      {image.href ? (
        <a href={image.href} rel="nofollow" target="_blank">
          {imgElement}
        </a>
      ) : (
        imgElement
      )}
    </span>
  );
};

export default ProviderImageSection;
