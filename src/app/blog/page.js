"use client";
import PostCard from "../../components/PostCard";
import postData from "../../components/postData";
import Link from "next/link";

export default function Blog() {
  return (
    <section className="my-12 max-w-5xl mx-auto px-4">
      <h3 className="text-2xl font-bold text-center mb-10">Blog Posts</h3>
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {postData.map((post, index) => (
          <Link key={index} href={`/blog/${index}`}>
            <PostCard title={post.title} text={post.text} extra={post.extra} />
          </Link>
        ))}
      </div>
    </section>
  );
}
