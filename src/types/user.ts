export type User = {
  id: string;
  username: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
  profilePicture?: string; // Optional field for user profile picture
};
