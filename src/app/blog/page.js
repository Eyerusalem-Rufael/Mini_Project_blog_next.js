"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import PostCard from "../../components/PostCard";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    loadPosts(page);
  }, [page]);

  const loadPosts = async (pageNum) => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/posts?_limit=7&_page=${pageNum}`
    );
    const data = await res.json();

    // Deduplicate posts (avoid same id showing twice)
    setPosts((prev) => {
      const combined = [...prev, ...data];
      const unique = combined.filter(
        (post, index, self) => index === self.findIndex((p) => p.id === post.id)
      );
      return unique;
    });
  };

  const loadMore = () => setPage((prev) => prev + 1);

  return (
    <section className="my-12 max-w-5xl mx-auto mt-20 px-4" >
      <h2 className="text-2xl font-bold text-center mb-10">Blog Posts</h2>
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {posts.map((post, index) => (
          <Link
            key={`${post.id}-${index}`} 
            href={`/blog/${post.id}`}
          >
            <PostCard title={post.title} text={post.body} extra={post.extra} />
          </Link>
        ))}
      </div>
      <button
        onClick={loadMore}
        className="block mx-auto mt-6 px-4 py-2 bg-blue-500 text-white rounded-lg cursor-pointer"
      >
        Load More
      </button>
    </section>
  );
}
