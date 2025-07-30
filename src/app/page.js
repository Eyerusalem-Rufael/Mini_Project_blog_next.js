"use client";
import Hero from "../components/Hero";
import Quote from "../components/Quote";
import Posts from "../components/Posts";
import FeedbackForm from "../components/FeedbackForm";
import Comments from "../components/Comments";
import { useState } from "react";

export default function Home() {
  const [comments, setComments] = useState([]);

  const handleAddComment = (comment) => {
    setComments((prev) => [comment, ...prev]);
  };

  return (
    <>
     
      <Hero />
      <main>
        <Quote />
        <Posts />
        <FeedbackForm onAddComment={handleAddComment} />
        <Comments comments={comments} />
      </main>
      
    </>
  );
}
