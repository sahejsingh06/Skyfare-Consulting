import { Service } from "../components/UI";

export default function Services() {
  return (
    <main>
      <section className="container py-16 md:py-24">
        <h1 className="font-serif text-4xl md:text-5xl">Services</h1>
        <p className="mt-4 text-neutral-700 max-w-2xl">Choose an engagement level that fits your trip complexity. Transparent and simple—no markups.</p>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <Service name="Assessment Call" price="S$99" cta="Schedule" href="/book" features={["30‑min call: route, dates, constraints","Quick feasibility & sweet‑spot scan","Action plan + next steps"]}/>
          <Service name="Itinerary Design" price="S$240+" cta="Start" href="/book" features={["2–3 optimized options (time vs value)","Cash vs miles comparisons","Booking instructions or concierge"]}/>
          <Service name="Miles Concierge" price="S$59/mo" cta="Join" href="/book" features={["Ongoing alerts + transfer timing","Account strategy & pooling","Upgrade paths + waitlist mgmt"]}/>
        </div>
        <p className="mt-6 text-xs text-neutral-500">*Savings vary by cabin, seasonality, and program availability. We do not issue tickets; we design strategy.</p>
      </section>
    </main>
  );
}
