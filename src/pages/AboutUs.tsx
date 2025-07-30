import React from "react";
import { aboutUsBadgesData, aboutUsColumnsData } from "../data/AboutUsData";
import type {
  AboutUsBadgeData,
  AboutUsColumnData,
} from "../types/AboutUsTypes";

interface AboutUsBadgeProps {
  badge: AboutUsBadgeData;
  className: string;
}

const AboutUsBadge: React.FC<AboutUsBadgeProps> = ({ badge, className }) => {
  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
    e.currentTarget.src = `https://placehold.co/100x100/374151/D1D5DB?text=Badge`; // Generic placeholder
  };

  return (
    <div
      className="
      relative w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] lg:w-[180px] lg:h-[180px]
      flex items-center justify-center
      mx-2 my-4
    "
    >
      <img
        src={badge.char_src}
        alt={badge.char_alt}
        className={`
            absolute h-auto max-h-full  object-contain ${className}
            `}
        onError={handleImageError}
      />
      <img
        src={badge.badge_src}
        alt={badge.badge_alt}
        className="
          relative z-10 w-[80%] h-[80%] object-contain
          transition-transform duration-300 
        "
        onError={handleImageError}
      />
    </div>
  );
};

// --- Helper Component: AboutUsColumn ---
interface AboutUsColumnProps {
  column: AboutUsColumnData;
}

const AboutUsColumn: React.FC<AboutUsColumnProps> = ({ column }) => {
  return (
    <div
      className="
       rounded-xl p-6 shadow-lg
      text-center md:text-left
      max-w-md mx-auto md:max-w-none
      flex flex-col
    "
    >
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
        {column.title}
      </h2>
      <div className="text-gray-300 text-base leading-relaxed space-y-4 flex-grow">
        {column.description.map((item, index) => (
          <React.Fragment key={index}>
            {item.type === "paragraph" ? (
              <p>{item.content}</p>
            ) : (
              <a
                href={item.href}
                className="text-blue-400 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.text}
              </a>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

// --- Main AboutUsPage Component ---
const AboutUsPage: React.FC = () => {
  return (
    <div
      role="main"
      className="
      bg-gray-900 text-white
      min-h-screen
      font-sans /* Assuming Inter font is applied globally or via Tailwind config */
    "
    >
      {/* Banner Section */}
      <div
        className="
        relative h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px]
        bg-cover bg-center
        flex items-center justify-center
        overflow-hidden
        p-4
      "
        style={{
          backgroundImage:
            "url(https://frontend-prod.b6zcdn.com/img/banner.b3b97a6.jpg)",
        }}
      >
        <div className=" flex flex-wrap justify-center items-center">
          {aboutUsBadgesData.map((badge, index) => (
            <AboutUsBadge
              key={index}
              badge={badge}
              className={`${
                index === 0
                  ? "left-[-31%]"
                  : index === 1
                  ? "left-[-7%] w-[63%] top-[-18%]"
                  : index === 2
                  ? " bottom-[-11%] right-[-6%] w-[74%]"
                  : index === 3
                  ? " right-[-39%] top-[-6%] max-h-[111%]"
                  : ""
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div
        className="
        container mx-auto px-4 py-12
        grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
      "
      >
        {aboutUsColumnsData.map((column, index) => (
          <AboutUsColumn key={index} column={column} />
        ))}
      </div>
    </div>
  );
};

export default AboutUsPage;
