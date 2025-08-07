"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

const PostContext = createContext();

export function PostProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [allLoaded, setAllLoaded] = useState(false);
  const POSTS_LIMIT = 7;

  const normalizePost = (post) => ({
    id: post.id,
    title: post.title,
    body: post.body || post.text || "",
  });

  const loadMore = useCallback(async () => {
    if (loading || allLoaded) return;

    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/posts?_start=${posts.length}&_limit=${POSTS_LIMIT}`
      );
      const data = await res.json();

      if (data.length === 0) {
        setAllLoaded(true);
      } else {
        const normalized = data.map(normalizePost);

        
        setPosts((prev) => {
          const ids = new Set(prev.map((p) => p.id));
          const filtered = normalized.filter((post) => !ids.has(post.id));
          return [...prev, ...filtered];
        });
      }
    } catch (err) {
      console.error("Failed to load posts:", err);
    } finally {
      setLoading(false);
    }
  }, [loading, allLoaded, posts.length]);

  useEffect(() => {
    loadMore();
  }, [loadMore]);

  return (
    <PostContext.Provider value={{ posts, loadMore, loading, allLoaded }}>
      {children}
    </PostContext.Provider>
  );
}

export const usePosts = () => useContext(PostContext);
