// Common types for FAQ components and other reusable content

// Simple FAQ type for basic question/answer format
export type FAQ = {
  question: string;
  answer: string;
};

// FAQ Content Types
export type TextContent = {
  type: "text";
  text: string;
  list?: string[];
  listType?: "ordered" | "unordered";
  subText?: string;
};

export type ListContent = {
  type: "list";
  list: string[];
  listType?: "ordered" | "unordered";
};

export type CodeContent = {
  type: "code";
  text?: string;
  code?: string;
  note?: string;
  codeBlocks?: Array<{
    title: string;
    code: string;
  }>;
};

export type MixedContent = {
  type: "mixed";
  list: string[];
  listType?: "ordered" | "unordered";
  code?: {
    title: string;
    code: string;
  };
};

export type TableContent = {
  type: "table";
  tableData: {
    headers: string[];
    rows: string[][];
  };
};

export type FAQContent = TextContent | ListContent | CodeContent | MixedContent | TableContent;

export type FAQItem = {
  id: number;
  question: string;
  content: FAQContent;
};

// Common styling constants
export const FAQ_STYLES = {
  container: "card bg-base-100 shadow-lg p-6 mb-6",
  title: "text-2xl font-bold mb-6 text-primary",
  question: "font-semibold text-lg mb-2 text-base-content",
  answer: "mb-3 text-base-content/80",
  list: "list-disc list-inside ml-4 space-y-1 text-base-content/80",
  orderedList: "list-decimal list-inside ml-4 space-y-1 text-base-content/80",
  codeBlock: "bg-base-200 p-3 rounded-lg text-sm overflow-x-auto font-mono",
  inlineCode: "bg-base-200 px-1 py-0.5 rounded text-xs font-mono",
  table: "table table-zebra w-full text-sm",
  tableHeader: "bg-base-200",
  note: "text-xs text-base-content/60 italic",
  section: "space-y-6",
  divider: "divider"
} as const;

// Helper component props types
export type CodeBlockProps = {
  code: string;
  title?: string;
};

export type InlineCodeProps = {
  children: React.ReactNode;
};

export type FAQItemProps = {
  faq: FAQItem;
};

// Generic content types for other use cases
export type ContentBlock = {
  type: "text" | "list" | "code" | "table" | "image";
  content: any;
  className?: string;
};

export type SectionContent = {
  title?: string;
  subtitle?: string;
  blocks: ContentBlock[];
  className?: string;
};

interface PerformanceTooltipProps {
  active?: boolean;
  payload?: Array<{value: number, name: string}>;
  label?: string;
}