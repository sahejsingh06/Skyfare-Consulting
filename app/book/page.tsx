export default function Book() {
  return (
    <main>
      <section className="container py-16 md:py-24 max-w-3xl">
        <h1 className="font-serif text-4xl md:text-5xl">Book a Strategy Call</h1>
        <p className="mt-4 text-neutral-700">Choose a 15–30 min slot that works for you. We’ll review your routes, dates, and miles and outline the best approach.</p>
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <a href="https://calendly.com/" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white hover:opacity-90">Open Calendly</a>
          <p className="mt-3 text-xs text-neutral-500">Replace the link above with your actual Calendly URL.</p>
        </div>
      </section>
    </main>
  );
}
