"use client";
import { usePosts } from "../../../context/PostContext";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function PostDetail() {
  const { posts } = usePosts();
  const { id } = useParams();
  const post = posts.find((p) => p.id.toString() === id);

  if (!post) return <p className="text-center text-3xl font-bold mt-20">Post not found.</p>;

  return (
    <section className="max-w-3xl mx-auto my-22 px-4 ">
      <h2 className="text-3xl font-bold mb-4">{post.title}</h2>
      <p className="text-lg leading-relaxed">{post.body}</p>
      
      <Link href="/blog" className="text-blue-600 mt-4 block">
        ← Back to Posts
      </Link>
    </section>
  );
}
