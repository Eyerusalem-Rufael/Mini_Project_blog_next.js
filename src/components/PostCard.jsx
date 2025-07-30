export default function PostCard({ title, text, extra }) {
  return (
    <div className="bg-white shadow-xl rounded-lg p-5 hover:shadow-2xl transition-all duration-300 h-full">
      <h5 className="text-lg font-semibold mb-2">{title}</h5>
      <p className="text-gray-800 leading-relaxed">{text}</p>
      {extra && <div className="mt-3">{extra}</div>}
    </div>
  );
}
