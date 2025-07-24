export interface Bonus {
  id: string; // Unique identifier for the bonus
  src: string; // URL of the image
  width: number; // Original width of the image
  height: number; // Original height of the image
  alt: string; // Alt text for the image
  text: string; // Text displayed below the image (e.g., "Level Up Rewards")
  className: string; // individual styles
}
