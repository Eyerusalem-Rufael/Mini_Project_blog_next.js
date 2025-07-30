// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white text-center py-6">
      <div className="max-w-4xl mx-auto px-4">
        <h3 className="text-xl font-semibold mb-2">Author: Mr.X</h3>
        <p className="text-sm">Published on: 25/10/2025</p>
        <p className="text-sm">
          Contact:{" "}
          <a
            href="mailto:mr.x@gmail.com"
            className="text-blue-400 hover:underline"
          >
            mr.x@gmail.com
          </a>
        </p>
      </div>
    </footer>
  );
}
