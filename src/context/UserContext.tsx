import { createContext, useContext } from "react";

// Example user data structure
export type UserProfile = {
  firstName: string;
  lastName: string;
  email: string;
  profilePhotoUrl?: string;
};

// Default user (can be replaced with real data from API/auth)
const defaultUser: UserProfile = {
  firstName: "Arpit",
  lastName: "Patel",
  email: "AquariusInfluence@gmail.com",
  profilePhotoUrl: "/images/user/owner.png",
};

export const UserContext = createContext<UserProfile>(defaultUser);
export const useUser = () => useContext(UserContext); 