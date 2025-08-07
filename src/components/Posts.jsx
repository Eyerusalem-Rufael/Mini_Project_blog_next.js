"use client";
import { useEffect } from "react";
import { usePosts } from "../context/PostContext";
import PostCard from "./PostCard";

export default function Posts() {
  const { posts, loadMore, loading, allLoaded } = usePosts();

  useEffect(() => {
    if (posts.length === 0) {
      loadMore();
    }
  }, []);

  return (
    <section className="my-12 max-w-5xl mx-auto px-4">
      <h3 className="text-2xl font-bold text-center mb-10">
        More Hacker Stories
      </h3>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.id} title={post.title} text={post.body} />
        ))}
      </div>

      <div className="text-center mt-10">
        {!allLoaded ? (
          <button
            onClick={loadMore}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Loading..." : "Load More"}
          </button>
        ) : (
          <p className="text-gray-500 italic">No more posts to show.</p>
        )}
      </div>
    </section>
  );
}
