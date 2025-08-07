
export default function PostCard({ title, text }) {
  return (
    <div className="p-4 shadow-md border border-gray-200 rounded-2xl bg-white hover:shadow-lg transition-shadow duration-300">
      <h4 className="font-bold text-lg text-gray-900 mb-2">{title}</h4>
      <p className="text-gray-700 text-sm">{text}</p>
    </div>
  );
}
