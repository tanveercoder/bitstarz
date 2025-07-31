import React from "react";

interface Game {
  id?: string;
  title: string;
  image: string;
  link: string;
  isExclusive?: boolean;
  isNew?: boolean;
  providerBadge: string;
  providerAlt: string;
}

const GameCard: React.FC<{ game: Game }> = ({ game }) => {
  return (
    <div className="game">
      <a
        href={game.link}
        className="c-game-container block relative rounded-xl overflow-hidden group"
      >
        {/* Badges */}
        <div className="absolute top-2 left-2 right-2 flex justify-between items-start z-10">
          <div className="flex space-x-1">
            {game.isNew && (
              <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                New
              </span>
            )}
            {game.isExclusive && (
              <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                Exclusive
              </span>
            )}
          </div>

          {/* Provider badge (star logo) - only on hover in desktop */}
          <span className="relative flex items-center justify-center w-8 h-8 hidden sm:flex opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="absolute inset-0 bg-black opacity-30 rounded-full"></span>
            <img
              src={game.providerBadge}
              alt={game.providerAlt}
              className="w-8 h-8 rounded-full z-10"
            />
          </span>
        </div>

        {/* Game Image */}
        <div className="relative w-full pt-[133.33%]">
          <img
            alt={game.title}
            className="absolute inset-0 w-full h-full object-cover rounded-xl shadow-md transition-transform duration-300 group-hover:scale-105"
            src={game.image}
          />
        </div>

        {/* Hover Title */}
        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent text-white text-sm font-bold text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {game.title}
        </div>
      </a>
    </div>
  );
};

export default GameCard;