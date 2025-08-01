import "./globals.css";
import Layout from "../components/Layout";
import { PostProvider } from "../context/PostContext";

export const metadata = {
  title: "Blog Website",
  description: "A blog built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <PostProvider>
          <Layout>{children}</Layout>
        </PostProvider>
      </body>
    </html>
  );
}

