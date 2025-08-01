"use client";
import { createContext, useContext, useState } from "react";
import postData from "../components/postData";

const PostContext = createContext();

export function PostProvider({ children }) {
  const [posts, setPosts] = useState(postData.map((p, i) => ({ id: i, ...p })));

const loadMore = async () => {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?_start=${posts.length}&_limit=4`
  );
  const data = await res.json();

  // Find the current max ID in your posts
  const currentMaxId =
    posts.length > 0 ? Math.max(...posts.map((p) => p.id)) : 0;

  // Assign new unique IDs sequentially
  const newPosts = data.map((post, index) => ({
    id: currentMaxId + index + 1, 
    title: post.title,
    text: post.body,
  }));

  setPosts((prev) => [...prev, ...newPosts]);
};

  return (
    <PostContext.Provider value={{ posts, loadMore }}>
      {children}
    </PostContext.Provider>
  );
}

export const usePosts = () => useContext(PostContext);
