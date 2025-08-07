"use client";

export default function ContactPage() {
  return (
    <section className="flex flex-col md:flex-row max-w-6xl mx-auto mt-20 my-12 px-6 gap-10">
      <div className="flex-1 space-y-6">
        <h2 className="text-4xl font-bold">{`Let's get in touch`}</h2>
        <p className="text-lg text-gray-600">
          {`Don’t be afraid to say hello with us!`}
        </p>
        <div>
          <p className="font-semibold">Phone</p>
          <p>+(251) 978-365-379</p>
        </div>
        <div>
          <p className="font-semibold">Email</p>
          <p>mr.x@gmail.com</p>
        </div>
        <div>
          <p className="font-semibold">Office</p>
          <a
            href="https://maps.google.com"
            target="_blank"
            className="text-blue-500 underline"
          >
            See on Google Map
          </a>
        </div>
      </div>

      <form className="flex-1 bg-black text-white p-8 rounded-lg shadow-lg space-y-4">
        <h3 className="text-2xl font-semibold">Contact</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Name"
            className="p-2 text-white rounded"
          />
          <input
            type="email"
            placeholder="Email"
            className="p-2 text-white rounded"
          />
          <input
            type="text"
            placeholder="Phone"
            className="p-2 text-white rounded md:col-span-2"
          />
          <input
            type="text"
            placeholder="Subject"
            className="p-2 text-white rounded md:col-span-2"
          />
          <textarea
            placeholder="Tell us about your interest"
            className="p-2 text-white rounded md:col-span-2"
          ></textarea>
        </div>
        <button className="bg-blue-500 text-white px-6 py-2 rounded font-bold hover:bg-blue-550 cursor-pointer">
          Send to us
        </button>
      </form>
    </section>
  );
}
