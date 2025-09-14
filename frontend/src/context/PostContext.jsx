import { createContext, useState } from "react";
import api from "../utils/api";

export const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async (page = 1, limit = 10) => {
    const { data } = await api.get(`/posts?page=${page}&limit=${limit}`);
    setPosts(data.posts || data); // Handle both paginated and non-paginated responses
    return data;
  };

  const createPost = async (title, content) => {
    const { data } = await api.post("/posts", { title, content });
    setPosts([data, ...posts]);
    return data;
  };

  const updatePost = async (id, title, content) => {
    const { data } = await api.put(`/posts/${id}`, { title, content });
    setPosts(posts.map((post) => (post._id === id ? data : post)));
    return data;
  };

  const deletePost = async (id) => {
    await api.delete(`/posts/${id}`);
    setPosts(posts.filter((post) => post._id !== id));
  };

  return (
    <PostContext.Provider
      value={{ posts, fetchPosts, createPost, updatePost, deletePost }}
    >
      {children}
    </PostContext.Provider>
  );
};
