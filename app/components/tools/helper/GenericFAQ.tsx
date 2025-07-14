interface FAQItem {
  question: string;
  answer: string;
}

interface GenericFAQProps {
  faqs: FAQItem[];
  title?: string;
  accordionName?: string;
}

export default function GenericFAQ({ 
  faqs, 
  title = "Frequently Asked Questions",
  accordionName = "faq-accordion"
}: GenericFAQProps) {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="collapse collapse-arrow bg-base-200">
              <input type="checkbox" name={`${accordionName}-${index}`} />
              <div className="collapse-title text-sm font-medium">
                {faq.question}
              </div>
              <div className="collapse-content">
                <div className="text-sm text-base-content/80 leading-relaxed whitespace-pre-line">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 