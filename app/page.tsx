import Link from "next/link";
import { Card, Service, Step, Case, Stat } from "./components/UI";

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(1000px_500px_at_70%_-30%,#111_0%,transparent_60%)]" />
        <div className="container py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="font-serif text-4xl md:text-6xl leading-tight">Flight Strategy for People Who Value <span className="whitespace-nowrap">Time & Money.</span></h1>
            <p className="mt-6 text-base md:text-lg text-neutral-700 max-w-xl">Cabin Studios designs smarter routes, unlocks premium cabin value, and maximizes your miles. Not a travel agency—your private flight strategist.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book" className="inline-flex items-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white hover:opacity-90">Book a 30‑min Assessment</Link>
              <Link href="/services" className="inline-flex items-center rounded-2xl border border-neutral-300 px-5 py-3 text-sm font-medium hover:bg-white">Explore Services</Link>
            </div>
            <div className="mt-6 flex items-center gap-6 text-xs text-neutral-600">
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-green-600"/>Avg savings up to 25–60%*</div>
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-green-600"/>Biz/First via miles sweet spots</div>
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-green-600"/>Complex multi‑city mastered</div>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl bg-white shadow-xl ring-1 ring-black/5 p-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <Stat label="Client NPS" value="92" suffix="/100" />
                <Stat label="Avg Fare Reduction" value="38%" />
                <Stat label="Premium Redemptions" value="1.2k" suffix="+" />
                <Stat label="Cities Optimized" value="180" suffix="+" />
              </div>
              <div className="mt-6 rounded-2xl bg-neutral-900 text-white p-5">
                <p className="text-xs uppercase tracking-widest text-white/70">Sample Win</p>
                <p className="mt-2 text-sm leading-relaxed">SIN→JFK round‑trip in Business for 98k miles + S$186 taxes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <h2 className="font-serif text-3xl md:text-4xl">Why Cabin Studios</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <Card title="Strategy, not Search">We architect routes, time zones, and fare rules—beyond what commodity search engines surface.</Card>
          <Card title="Miles Maximized">We exploit alliance charts, transfer bonuses, stopovers, and sweet spots for premium cabins.</Card>
          <Card title="Complex, Made Simple">Multi‑city, open‑jaw, family bookings, corporate shuttles—we design itineraries that hold up.</Card>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <h2 className="font-serif text-3xl md:text-4xl">Start with a quick assessment</h2>
        <p className="mt-4 text-neutral-700">Tell us your dates, routes, and miles. We’ll propose 1–2 high‑value options in 24–48 hours.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/book" className="inline-flex items-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white hover:opacity-90">Book a Call</Link>
          <Link href="/services" className="inline-flex items-center rounded-2xl border border-neutral-300 px-5 py-3 text-sm font-medium hover:bg-white">See Services</Link>
        </div>
      </section>
    </main>
  );
}
