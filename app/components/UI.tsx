import React from "react";

export function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
      <h3 className="font-medium">{title}</h3>
      <p className="mt-2 text-sm text-neutral-700">{children}</p>
    </div>
  );
}

export function Service({ name, price, features, cta, href }: { name: string; price: string; features: string[]; cta: string; href: string }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6">
      <div className="flex items-baseline justify-between">
        <h3 className="font-medium">{name}</h3>
        <div className="text-right">
          <div className="text-2xl font-serif">{price}</div>
          <div className="text-xs text-neutral-500">transparent, one‑time</div>
        </div>
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-neutral-900" />
            <span className="text-neutral-700">{f}</span>
          </li>
        ))}
      </ul>
      <a href={href} className="mt-6 inline-flex items-center rounded-2xl border border-neutral-900 px-4 py-2 text-sm font-medium hover:bg-neutral-900 hover:text-white transition">{cta}</a>
    </div>
  );
}

export function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <li className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
      <div className="text-xs text-neutral-500">{n}</div>
      <h3 className="mt-1 font-medium">{title}</h3>
      <p className="mt-2 text-sm text-neutral-700">{children}</p>
    </li>
  );
}

export function Case({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
      <h3 className="font-medium">{title}</h3>
      <p className="mt-2 text-sm text-neutral-700">{body}</p>
    </div>
  );
}

export function Stat({ label, value, suffix }: { label: string; value: string; suffix?: string }) {
  return (
    <div className="rounded-2xl border border-neutral-200 p-4">
      <div className="text-xs text-neutral-500">{label}</div>
      <div className="mt-1 text-2xl font-serif">{value}{suffix ? <span className="text-base align-top">{suffix}</span> : null}</div>
    </div>
  );
}

export function Faq({ q, a }: { q: string; a: string }) {
  return (
    <details className="group py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between">
        <span className="font-medium text-neutral-900">{q}</span>
        <span className="ml-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 text-sm transition group-open:rotate-45">+</span>
      </summary>
      <p className="mt-3 text-sm text-neutral-700">{a}</p>
    </details>
  );
}
