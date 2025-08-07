"use client";
import { useEffect } from "react";
import { usePosts } from "../../context/PostContext";
import Link from "next/link";
import PostCard from "../../components/PostCard";

export default function Blog() {
  const { posts, loadMore, loading, allLoaded } = usePosts();

  useEffect(() => {
    if (posts.length === 0) {
      loadMore();
    }
  }, []);

  return (
    <section className="my-12 max-w-5xl mx-auto mt-20 px-4">
      <h2 className="text-2xl font-bold text-center mb-10">Blog Posts</h2>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.id}`}>
            <PostCard title={post.title} text={post.body} />
          </Link>
        ))}
      </div>

      {!allLoaded && (
        <button
          onClick={loadMore}
          disabled={loading}
          className="block mx-auto mt-6 px-4 py-2 bg-blue-500 text-white rounded-lg cursor-pointer disabled:opacity-50"
        >
          {loading ? "Loading..." : "Load More"}
        </button>
      )}
    </section>
  );
}
