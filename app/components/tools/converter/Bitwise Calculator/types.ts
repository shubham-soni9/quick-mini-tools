export interface FAQItem {
  id: number;
  question: string;
  content: {
    type: 'text' | 'code' | 'list';
    text?: string;
    code?: string | string[];
    listType?: 'ordered' | 'unordered';
    list?: string[];
  };
} 