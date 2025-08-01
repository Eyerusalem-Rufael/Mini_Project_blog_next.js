"use client";
import Hero from "../components/Hero";
import Quote from "../components/Quote";
import FeedbackForm from "../components/FeedbackForm";
import Comments from "../components/Comments";
import { useState } from "react";
import Link from "next/link";
import { usePosts } from "../context/PostContext";
import PostCard from "../components/PostCard";

export default function Home() {
  const [comments, setComments] = useState([]);
  const { posts } = usePosts();
  const latestPosts = posts.slice(0, 3); 

  const handleAddComment = (comment) => {
    setComments((prev) => [comment, ...prev]);
  };

  return (
    <>
      <Hero />
      <main>
        <Quote />
        <section className="my-12 max-w-5xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-10">Latest Posts</h3>
          <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
            {latestPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`}>
                <PostCard
                  title={post.title}
                  text={post.text}
                  extra={post.extra}
                />
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              href="/blog"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg inline-block"
            >
              View All Blogs
            </Link>
          </div>
        </section>
        <FeedbackForm onAddComment={handleAddComment} />
        <Comments comments={comments} />
      </main>
    </>
  );
}
