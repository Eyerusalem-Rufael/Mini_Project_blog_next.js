import postData from "../../../components/postData";
import { notFound } from "next/navigation";

export default function BlogDetail({ params }) {
  const post = postData[params.id];

  if (!post) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p>{post.text}</p>
      {post.extra}
    </div>
  );
}
