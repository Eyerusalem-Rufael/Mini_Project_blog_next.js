import "./globals.css";
import Layout from "../components/Layout";
import { PostProvider } from "../context/PostContext";

export const metadata = {
  title: "Hacker Blog – Learn Ethical Hacking",
  description: "Stories and tips about ethical hacking and cybersecurity.",
  keywords: "hacking, ethical hacking, cybersecurity, tech blog",
  openGraph: {
    title: "Hacker Blog",
    description: "Stories and tips about ethical hacking",
    url: "https://your-vercel-app.vercel.app",
    siteName: "Hacker Blog",
    images: [
      {
        url: "/images/seo-image.jpg",
        width: 800,
        height: 600,
        alt: "Hacker Blog",
      },
    ],
    locale: "en_US",
    type: "website",
  },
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

