import ToolFAQ from '../tools/ToolFAQ';

const faqs = [
  {
    question: "What is the octal number system?",
    answer: "The octal (base-8) number system uses eight distinct symbols (0-7) to represent numbers. Each digit in an octal number represents a power of 8, similar to how decimal uses powers of 10. For example, the octal number 123 represents 1×8² + 2×8¹ + 3×8⁰ = 64 + 16 + 3 = 83 in decimal."
  },
  {
    question: "Why is octal used in computing?",
    answer: "Octal is commonly used in computing because it can represent three binary digits with a single octal digit. This makes it more compact than binary while still being easy to convert. It's particularly useful in Unix file permissions, where each permission bit can be represented by a single octal digit (e.g., 755 for read/write/execute permissions)."
  },
  {
    question: "How do I convert decimal to octal?",
    answer: "To convert decimal to octal, repeatedly divide the decimal number by 8 and record the remainders. Read the remainders from bottom to top to get the octal number. For example, to convert 83 to octal: 83 ÷ 8 = 10 remainder 3, 10 ÷ 8 = 1 remainder 2, 1 ÷ 8 = 0 remainder 1. Reading backwards: 123 (octal)."
  },
  {
    question: "How do I convert octal to decimal?",
    answer: "To convert octal to decimal, multiply each digit by 8 raised to the power of its position (starting from 0 on the right). For example, octal 123 = 1×8² + 2×8¹ + 3×8⁰ = 1×64 + 2×8 + 3×1 = 64 + 16 + 3 = 83 (decimal)."
  },
  {
    question: "What are the common uses of octal numbers?",
    answer: "Octal numbers are commonly used in: Unix/Linux file permissions (e.g., 755, 644), some programming languages like C and C++ for representing binary data, digital electronics and computer architecture, and compact representation of binary data where three binary digits are grouped together."
  },
  {
    question: "How does octal relate to binary and hexadecimal?",
    answer: "Octal is related to binary because each octal digit represents exactly three binary digits. For example, octal 7 = binary 111, octal 5 = binary 101. Octal is also related to hexadecimal, where each hex digit represents four binary digits. This makes octal useful as an intermediate representation between binary and decimal."
  },
  {
    question: "What are the advantages of using octal?",
    answer: "Octal advantages include: compact representation of binary data (3 bits per digit), easy conversion to/from binary, useful for representing file permissions and other 3-bit groupings, and it's more human-readable than binary while being more compact than decimal for certain applications."
  },
  {
    question: "Can I use octal in modern programming?",
    answer: "Yes, many programming languages support octal notation. In C, C++, JavaScript, and other languages, you can represent octal numbers with a leading 0 (e.g., 0123 for octal 123). However, hexadecimal is more commonly used in modern programming due to its ability to represent 4 bits per digit and its widespread use in memory addresses and color codes."
  },
  {
    question: "What's the difference between octal and decimal?",
    answer: "Octal uses base-8 (digits 0-7) while decimal uses base-10 (digits 0-9). In octal, each position represents a power of 8, while in decimal each position represents a power of 10. For example, 123 in octal = 1×8² + 2×8¹ + 3×8⁰ = 83 in decimal. Octal numbers are typically shorter than their decimal equivalents for the same value."
  },
  {
    question: "How do I convert between octal and binary?",
    answer: "To convert octal to binary, replace each octal digit with its 3-bit binary equivalent: 0=000, 1=001, 2=010, 3=011, 4=100, 5=101, 6=110, 7=111. To convert binary to octal, group binary digits in sets of 3 from right to left, then convert each group to its octal equivalent. For example, binary 1010011 = 101 001 1 = 5 1 3 = 513 (octal)."
  }
];

export default function OctalConverterFAQ() {
  return <ToolFAQ faqs={faqs} />;
} 