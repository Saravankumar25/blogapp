import { createContext } from "react";
import api from "../utils/api";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const fetchProfile = async (userId) => {
    const { data } = await api.get(`/users/${userId}`);
    return data;
  };

  const fetchUserPosts = async (userId) => {
    const { data } = await api.get(`/users/${userId}/posts`);
    return data;
  };

  return (
    <UserContext.Provider value={{ fetchProfile, fetchUserPosts }}>
      {children}
    </UserContext.Provider>
  );
};
