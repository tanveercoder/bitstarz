interface Game {
  id?: string;
  title: string;
  image: string;
  link: string;
  isExclusive?: boolean;
  providerBadge: string;
  providerAlt: string;
}
const GameCard: React.FC<{ game: Game }> = ({ game }) => {
  return (
    <div className="game">
      <a
        href={game.link}
        className="c-game-container block relative rounded-lg overflow-hidden group"
      >
        <div className="c-game-badges absolute top-2 left-2 right-2 flex justify-between z-10">
          <div className="c-game-badges-collection flex items-center">
            {game.isExclusive && (
              <span className="c-game-badge is-exclusive bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                <span className="c-game-badge__text">Exclusive</span>
              </span>
            )}
          </div>
          {/* Placeholder for separator if needed, based on original HTML */}
          {game.isExclusive && (
            <span className="game-badge-separator w-2"></span>
          )}
          <span className="game-badge-provider is-bagde-hover relative flex items-center justify-center">
            <span className="game-badge-provider__overlay absolute inset-0 bg-black opacity-30 rounded-full"></span>
            {/* Using the provided image URL for the provider badge */}
            <img
              src={game.providerBadge}
              alt={game.providerAlt}
              className="game-badge-provider__icon w-8 h-8 rounded-full"
            />
          </span>
        </div>
        <div className="c-game-box relative w-full pt-[133.33%]">
          {" "}
          {/* Aspect ratio 3:4 */}
          <img
            alt={game.title}
            className="c-game-box__image absolute inset-0 w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
            src={game.image}
          />
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent
         text-white text-sm font-semibold text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          {game.title}
        </div>
      </a>
    </div>
  );
};

export default GameCard;
