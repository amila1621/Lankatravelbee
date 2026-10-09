import React from 'react';

interface LegalLayoutProps {
  title: string;
  subtitle: string;
  /** Section list for the "On this page" menu, in display order. */
  sections: { id: string; title: string }[];
  /** Optional lead-in paragraph shown above the numbered sections. */
  intro?: React.ReactNode;
  children: React.ReactNode;
}

export function LegalLayout({ title, subtitle, sections, intro, children }: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
          <p className="mt-2 text-lg text-lime-100">{subtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[220px_1fr]">
          {/* Table of contents */}
          <aside className="hidden lg:block">
            <nav aria-label={`${title} sections`} className="sticky top-24">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">On this page</p>
              <ul className="space-y-1 border-l border-gray-200">
                {sections.map((section, i) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-gray-600 transition-colors hover:border-primary hover:text-primary"
                    >
                      {i + 1}. {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Content */}
          <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-100 md:p-10">
            {intro && <div className="mb-8 text-gray-600 leading-relaxed">{intro}</div>}
            <div className="divide-y divide-gray-100">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LegalSectionProps {
  number: number;
  id: string;
  title: string;
  children: React.ReactNode;
}

export function LegalSection({ number, id, title, children }: LegalSectionProps) {
  return (
    <section className="py-8 first:pt-0 last:pb-0">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-primary">
          {number}
        </span>
        <h2 id={id} className="scroll-mt-24 text-xl font-semibold text-accent">
          {title}
        </h2>
      </div>
      <div className="ml-11 space-y-3 leading-relaxed text-gray-600">{children}</div>
    </section>
  );
}

export function LegalList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-4 marker:text-primary">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
