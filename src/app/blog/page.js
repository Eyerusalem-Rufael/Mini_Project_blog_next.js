"use client";
import Link from "next/link";
import { usePosts } from "../../context/PostContext";
import PostCard from "../../components/PostCard";

export default function Blog() {
  const { posts, loadMore } = usePosts();

  return (
    <section className="my-12 max-w-5xl mx-auto px-4">
      <h2 className="text-2xl font-bold text-center mb-10">Blog Posts</h2>
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.id}`}>
            <PostCard title={post.title} text={post.text} extra={post.extra} />
          </Link>
        ))}
      </div>
      <button
        onClick={loadMore}
        className="block mx-auto mt-6 px-4 py-2 bg-blue-500 text-white rounded-lg"
      >
        Load More
      </button>
    </section>
  );
}
