import React from "react";
import type { 
  FAQItem as FAQItemType, 
  CodeBlockProps, 
  InlineCodeProps, 
  FAQItemProps 
} from "./types";
import { FAQ_STYLES } from "./types";

// Shared helper components that can be reused across all FAQ components
export const CodeBlock = ({ code, title }: CodeBlockProps) => (
  <div className="mb-3">
    {title && <span className="font-semibold">{title}</span>}
    <pre className={FAQ_STYLES.codeBlock}>
      <code>{code}</code>
    </pre>
  </div>
);

export const InlineCode = ({ children }: InlineCodeProps) => (
  <code className={FAQ_STYLES.inlineCode}>{children}</code>
);

export const FAQItem = ({ faq }: FAQItemProps) => {
  const renderContent = () => {
    const { content } = faq;

    switch (content.type) {
      case "text":
        return (
          <>
            <p className={FAQ_STYLES.answer}>{content.text}</p>
            {content.list && (
              <ul className={content.listType === "ordered" ? FAQ_STYLES.orderedList : FAQ_STYLES.list}>
                {content.list.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            )}
            {content.subText && <p className="mt-2 font-semibold">{content.subText}</p>}
          </>
        );

      case "list":
        const ListComponent = content.listType === "ordered" ? "ol" : "ul";
        const listClass = content.listType === "ordered" ? FAQ_STYLES.orderedList : FAQ_STYLES.list;
        return (
          <ListComponent className={listClass}>
            {content.list.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ListComponent>
        );

      case "code":
        return (
          <>
            {content.text && <p className={FAQ_STYLES.answer}>{content.text}</p>}
            {content.code && <CodeBlock code={content.code} />}
            {content.codeBlocks && content.codeBlocks.map((block, index) => (
              <CodeBlock key={index} code={block.code} title={block.title} />
            ))}
            {content.note && <p className={FAQ_STYLES.note}>{content.note}</p>}
          </>
        );

      case "mixed":
        return (
          <>
            <ul className={content.listType === "ordered" ? FAQ_STYLES.orderedList : FAQ_STYLES.list}>
              {content.list.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            {content.code && <CodeBlock code={content.code.code} title={content.code.title} />}
          </>
        );

      case "table":
        return (
          <div className="overflow-x-auto">
            <table className={FAQ_STYLES.table}>
              <thead>
                <tr className={FAQ_STYLES.tableHeader}>
                  {content.tableData.headers.map((header, index) => (
                    <th key={index} className="px-4 py-2">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.tableData.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-4 py-2 border-t">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="mb-8">
      <h3 className={FAQ_STYLES.question}>
        {faq.id}. {faq.question}
      </h3>
      {renderContent()}
    </div>
  );
};

// Generic FAQ container component
export const FAQContainer = ({ 
  title, 
  faqData 
}: { 
  title: string; 
  faqData: FAQItemType[] 
}) => (
  <div className={FAQ_STYLES.container}>
    <div className={FAQ_STYLES.section}>
      <h2 className={FAQ_STYLES.title}>{title}</h2>
      
      {faqData.map((faq) => (
        <FAQItem key={faq.id} faq={faq} />
      ))}
    </div>
  </div>
); 