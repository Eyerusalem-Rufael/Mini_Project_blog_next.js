// utils/fetchPosts.js
export async function fetchPosts({ limit = 7, page = 1 }) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  const res = await fetch(`${baseUrl}/posts?_limit=${limit}&_page=${page}`);

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  const data = await res.json();
  return data;
}
