export default function ContactPage() {
  return (
    <section className="p-8 max-w-xl mx-auto">
      <h1>Contact Us</h1>
      <form className="flex flex-col gap-4">
        <input type="text" placeholder="Your Name" className="border p-2" />
        <input type="email" placeholder="Your Email" className="border p-2" />
        <textarea placeholder="Message" className="border p-2"></textarea>
        <button type="submit" className="bg-blue-600 text-white p-2">
          Send
        </button>
      </form>
    </section>
  );
}
