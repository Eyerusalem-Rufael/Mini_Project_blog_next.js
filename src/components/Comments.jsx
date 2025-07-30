export default function Comments({ comments }) {
  return (
    <section className="my-12 px-4 max-w-5xl mx-auto bg-white shadow p-6 rounded">
      <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
        <i className="fa-solid fa-comments"></i>
        Visitor Comments
      </h4>
      <div id="comments-list" className="flex flex-col gap-4">
        {comments.length === 0 ? (
          <p className="text-sm text-gray-600 italic">No comments yet.</p>
        ) : (
          comments.map((c, idx) => (
            <div
              key={idx}
              className="p-4 shadow-md border border-gray-200 rounded-2xl bg-white hover:shadow-lg transition-shadow duration-300"
            >
              <h5 className="font-bold text-lg text-blue-800">{c.name}</h5>
              <h6 className="text-sm text-gray-500 mb-2">{c.email}</h6>
              <p className="text-gray-700">{c.comment}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
