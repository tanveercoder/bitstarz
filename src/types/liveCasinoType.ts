// src/types/liveCasinoTypes.ts (you can put this in a dedicated types file)

export interface LiveCasinoGame {
  id: string; // Unique identifier for the game
  title: string; // "Super Speed Baccarat", "Live Roulette European", etc. (from alt attribute of image)
  image: string; // URL for the game's portrait image
  link: string; // URL to the game's page (e.g., "/live-casino/super-speed-baccarat")
  providerBadge: string; // URL for the provider's SVG badge
  providerAlt: string; // Alt text for the provider badge (e.g., "Evolution", "Platipuslive")
}
