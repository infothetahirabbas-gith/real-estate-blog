import { jsonLd } from "@/lib/seo";

export interface HubFaqItem { question: string; answer: string }

export default function HubFaq({ title, faqs }: { title: string; faqs: HubFaqItem[] }) {
  if (!faqs.length) return null;
  return (
    <section className="mt-14">
      <h2 className="font-display mb-6 text-3xl font-bold">{title}</h2>
      <div className="space-y-3">
        {faqs.map((f) => (
          <details key={f.question} className="faq-item rounded-2xl border border-[#e5ddcb] bg-white p-5">
            <summary className="font-display flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
              <span>{f.question}</span>
              <span className="faq-icon" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 leading-relaxed text-[#24344a]">{f.answer}</p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        })}
      />
    </section>
  );
}
