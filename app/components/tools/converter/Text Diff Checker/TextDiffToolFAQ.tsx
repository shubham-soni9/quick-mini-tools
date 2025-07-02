import React from "react";
import type { FAQItem } from "./types";
import { FAQContainer } from "@/app/components/tools/helper/shared-components";

const TEXT_DIFF_FAQ_DATA: FAQItem[] = [
  {
    id: 1,
    question: "What is a text diff checker?",
    content: {
      type: "text",
      text: "A text diff checker is a tool that compares two pieces of text and highlights the differences between them. It's commonly used in software development for code reviews, version control, and document comparison to identify changes, additions, and deletions between different versions of text."
    }
  },
  {
    id: 2,
    question: "What are the different diff modes available?",
    content: {
      type: "text",
      text: "The tool offers three diff modes:",
      list: [
        "Line by Line (compares each line separately)",
        "Word by Word (compares individual words)",
        "Character by Character (compares each character)"
      ]
    }
  },
  {
    id: 3,
    question: "How do I use the ignore options?",
    content: {
      type: "text",
      text: "The tool provides two ignore options:",
      list: [
        "'Ignore Whitespace' removes extra spaces, tabs, and line breaks before comparison",
        "'Ignore Case' converts all text to lowercase before comparing"
      ]
    }
  },
  {
    id: 4,
    question: "What do the colors in the diff result mean?",
    content: {
      type: "text",
      text: "In the diff result:",
      list: [
        "Green text with '+' indicates added content",
        "Red text with '-' indicates removed content",
        "White/gray text indicates unchanged content"
      ]
    }
  },
  {
    id: 5,
    question: "Can I compare large files?",
    content: {
      type: "text",
      text: "The tool works best with text files up to several thousand lines. For very large files, consider breaking them into smaller sections or using specialized diff tools. The tool processes text in real-time, so performance may vary with very large inputs."
    }
  },
  {
    id: 6,
    question: "How accurate is the diff algorithm?",
    content: {
      type: "text",
      text: "The tool uses a simple but effective diff algorithm that compares text elements (lines, words, or characters) sequentially. While it handles most common scenarios well, complex changes like reordering or moving blocks of text may show as separate additions and deletions rather than moves."
    }
  },
  {
    id: 7,
    question: "Can I export the diff results?",
    content: {
      type: "text",
      text: "Yes, you can copy the diff result to clipboard or download it as a text file. The exported format uses standard diff notation with '+' for additions, '-' for deletions, and ' ' (space) for unchanged lines, making it compatible with other diff tools and version control systems."
    }
  },
  {
    id: 8,
    question: "Is my text data secure?",
    content: {
      type: "text",
      text: "Yes, all text processing happens entirely in your browser. No text data is sent to any server, ensuring complete privacy and security. Your sensitive code, documents, or any other text content remains on your device at all times."
    }
  },
  {
    id: 9,
    question: "What file formats does it support?",
    content: {
      type: "text",
      text: "The tool works with any plain text format including:",
      list: [
        "Code files (.js, .py, .java, etc.)",
        "Documents (.txt, .md)",
        "Configuration files (.json, .xml, .yaml)",
        "Any other text-based content"
      ]
    }
  },
  {
    id: 10,
    question: "How do I interpret the statistics?",
    content: {
      type: "text",
      text: "The statistics show:",
      list: [
        "Added (number of new elements)",
        "Removed (number of deleted elements)",
        "Unchanged (number of identical elements)"
      ]
    }
  }
];

const TextDiffToolFAQ = () => (
  <FAQContainer title="Text Diff Tool FAQ" faqData={TEXT_DIFF_FAQ_DATA} />
);

export default TextDiffToolFAQ; 