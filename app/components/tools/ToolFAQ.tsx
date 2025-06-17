import React from "react";

export default function ToolFAQ({ faqs }: { faqs: { question: string; answer: string }[] }) {
  if (!faqs?.length) return null;
  return (
    <section className="mt-8" aria-labelledby="tool-faq-heading">
      <h2 id="tool-faq-heading" className="text-xl font-bold mb-4">Frequently Asked Questions</h2>
      <dl className="space-y-6">
        {faqs.map((faq, idx) => (
          <div key={idx}>
            <dt className="font-semibold text-gray-900 dark:text-white text-base mb-1">
              <h3>{faq.question}</h3>
            </dt>
            <dd className="text-gray-700 dark:text-gray-300 text-sm">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
} 