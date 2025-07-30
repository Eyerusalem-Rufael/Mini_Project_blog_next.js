import { useEffect, useState } from "react";
import PostCard from "./PostCard";
import postData from "./postData";

const POSTS_LIMIT = 4;

export default function Posts() {
  const [visiblePosts, setVisiblePosts] = useState(postData);
  const [fetchedPosts, setFetchedPosts] = useState([]); // the whole fetched data
  const [loadedCount, setLoadedCount] = useState(0); // loaded data when we press the button
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();
        setFetchedPosts(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to load extra posts");
      }
    };

    fetchPosts();
  }, []);

  const handleLoadMore = () => {
    const nextBatch = fetchedPosts.slice(
      // start,end
      loadedCount,
      loadedCount + POSTS_LIMIT
    );

    // Add the new posts to the prev posts
    setVisiblePosts((prev) => [...prev, ...nextBatch]);
    setLoadedCount((prev) => prev + POSTS_LIMIT);
  };

  return (
    <section id="posts" className="my-12 max-w-5xl mx-auto px-4">
      <h3 className="text-2xl font-bold text-center mb-10">
        More Hacker Stories
      </h3>

      {error && <p className="text-red-600 text-center mb-4">{error}</p>}

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {visiblePosts.map((post, index) => (
          <PostCard
            key={`${post.id || "static"}-${index}`}
            title={post.title}
            text={post.body || post.text}
            extra={post.extra}
          />
        ))}
      </div>

      <div className="text-center mt-10">
        {loadedCount < fetchedPosts.length ? (
          <button
            onClick={handleLoadMore}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            Load More Posts
          </button>
        ) : fetchedPosts.length > 0 ? (
          <button
            className="bg-gray-400 text-white px-6 py-2 rounded cursor-not-allowed"
            disabled
          >
            No more posts
          </button>
        ) : null}
      </div>
    </section>
  );
}
