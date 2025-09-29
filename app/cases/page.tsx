import { Case } from "../components/UI";

export default function Cases() {
  return (
    <main>
      <section className="container py-16 md:py-24">
        <h1 className="font-serif text-4xl md:text-5xl">Case Studies</h1>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <Case title="Family of 4 to Europe" body="Two open‑jaw itineraries; outbound cash fare, return on partner miles. 41% savings vs OTA." />
          <Case title="Founder to NYC, Business" body="Positioning flight + partner award via off‑peak band; S$1,900 cash‑equivalent saved." />
          <Case title="APAC Sales Shuttle" body="Quarterly multi‑city loop; upgrade instruments + corp program; risk cut 68%." />
        </div>
      </section>
    </main>
  );
}
