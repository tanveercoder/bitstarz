// Define the type for a single game badge (if you decide to use them in the future)
export interface GameBadge {
  type: string;
  text?: string;
  icon?: string;
}

// Define the main Game interface
export interface Game {
  id: string; // Add the id field
  title: string;
  image: string;
  providerBadge: string; // Renamed from providerIcon in previous examples to match your data
  providerAlt: string;
  link: string;
  isExclusive: boolean;
  // Optional properties, as they don't appear on all games
  latestWin?: string;
  isOriginal?: boolean;
  jackpotAmount?: string;
  badges?: GameBadge[]; // Optional, if games don't always have badges
}
