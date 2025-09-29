import { Faq } from "../components/UI";

export default function FAQ() {
  return (
    <main>
      <section className="container py-16 md:py-24 max-w-3xl">
        <h1 className="font-serif text-4xl md:text-5xl">FAQ</h1>
        <div className="mt-8 divide-y divide-neutral-200">
          <Faq q="Are you a travel agency?" a="No. We are a flight strategy consultancy. We don’t issue tickets. We design your itinerary and provide booking guidance (and optional concierge through partners)." />
          <Faq q="Can you guarantee availability?" a="We can’t guarantee award or fare availability, but we time searches, leverage partners, and advise on transfer and waitlist strategies to maximize success." />
          <Faq q="Do you work with corporate clients?" a="Yes. We design route playbooks, handle complex team travel windows, and align with corporate policies and reward programs." />
        </div>
      </section>
    </main>
  );
}
