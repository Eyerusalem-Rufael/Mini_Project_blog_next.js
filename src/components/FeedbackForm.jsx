import { useState } from "react";

export default function FeedbackForm({ onAddComment }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    comment: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value, // showing it is a variable [name] = value => email = shh@gmail.com
    }));
  };

 const handleSubmit = async (e) => {
   e.preventDefault();
   if (!formData.name || !formData.email || !formData.comment) {
     alert("Please fill in all fields.");
     return;
   }

   await fetch("/api/comments", {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify(formData),
   });

   // Send comment to parent
   onAddComment(formData);

   setFormData({ name: "", email: "", comment: "" });
   
 };


  return (
    <section id="form" className="my-12 px-4 max-w-5xl mx-auto">
      <div className="bg-white shadow p-6 rounded">
        <form onSubmit={handleSubmit}>
          <fieldset>
            <legend className="text-xl font-semibold mb-4">
              Glad to hear your thoughts on ethical hacking!
            </legend>

            <div className="mb-4">
              <label htmlFor="name" className="block mb-1 font-medium">
                Name:
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2"
                placeholder="Abebe Tesfaye"
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="block mb-1 font-medium">
                Email:
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2 "
                placeholder="AbebeTesfaye@gmail.com"
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="comment" className="block mb-1 font-medium">
                Comment:
              </label>
              <textarea
                id="comment"
                name="comment"
                rows="5"
                value={formData.comment}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2"
                placeholder="Write your thoughts in here!"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition cursor-pointer"
            >
              Submit
            </button>
          </fieldset>
        </form>
      </div>
    </section>
  );
}
