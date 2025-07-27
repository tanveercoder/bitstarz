// src/components/SocialIcon.tsx
import React from "react";
import type { SocialLink } from "../types/footerDataTypes";

interface SocialIconProps {
  link: SocialLink;
}

const SocialIcon: React.FC<SocialIconProps> = ({ link }) => (
  <li className="w-[50px] h-[50px]  list-item">
    <a
      href={link.href}
      rel="nofollow"
      target="_blank"
      aria-label={link.ariaLabel}
      className={`social-icons__icon ${link.iconClass} 
      items-center bg-[#2b2740] rounded-full flex  justify-center no-underline -empty-content social-icon-${link.iconClass.replace(
        "is-",
        ""
      )} block 
    bg-no-repeat
    bg-cover 
    h-[24px]
    w-[24px]`}
    ></a>
  </li>
);

export default SocialIcon;
