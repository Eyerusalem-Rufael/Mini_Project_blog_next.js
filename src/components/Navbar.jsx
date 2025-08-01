import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full text-white px-6 py-4 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight">
          <Link href="/">Blog</Link>
        </h1>
        <ul className="flex space-x-6 text-sm font-medium">
          <li>
            <Link href="/" className="hover:text-cyan-400">Home</Link>
          </li>
          <li>
            <Link href="/blog" className="hover:text-cyan-400">Posts</Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-cyan-400">Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
