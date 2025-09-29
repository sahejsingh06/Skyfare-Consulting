export default function Contact() {
  return (
    <main>
      <section className="container py-16 md:py-24 max-w-2xl">
        <h1 className="font-serif text-4xl md:text-5xl">Contact</h1>
        <p className="mt-4 text-neutral-700">For general questions, use the form below. For trip work, go to <a href="/book" className="underline">Book</a>.</p>
        <form className="mt-8 grid gap-4" action="#" method="POST">
          <label className="grid gap-2 text-sm">
            <span>Name</span>
            <input name="name" className="rounded-xl border border-neutral-300 px-3 py-2" placeholder="Your name" required />
          </label>
          <label className="grid gap-2 text-sm">
            <span>Email</span>
            <input name="email" type="email" className="rounded-xl border border-neutral-300 px-3 py-2" placeholder="you@domain.com" required />
          </label>
          <label className="grid gap-2 text-sm">
            <span>Message</span>
            <textarea name="message" className="rounded-xl border border-neutral-300 px-3 py-2" rows={4} placeholder="How can we help?" required />
          </label>
          <button type="submit" className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white hover:opacity-90">Send</button>
          <p className="text-xs text-neutral-500 mt-2">Replace <code>action="#"</code> with your Formspree endpoint to receive emails.</p>
        </form>
      </section>
    </main>
  );
}
