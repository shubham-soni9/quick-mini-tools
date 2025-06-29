export const numberBaseConverterFAQs = [
  {
    question: "What is a number base converter?",
    answer: "A number base converter is a tool that converts numbers between different number systems (bases). It can convert between binary (base 2), decimal (base 10), hexadecimal (base 16), octal (base 8), and any other base from 2 to 36. This is useful for programming, computer science, and mathematical applications."
  },
  {
    question: "What are the most common number bases?",
    answer: "The most common number bases are: Binary (base 2) - uses only 0 and 1, fundamental in computer science; Decimal (base 10) - the standard number system we use daily; Hexadecimal (base 16) - uses digits 0-9 and letters A-F, common in programming; Octal (base 8) - uses digits 0-7, used in Unix file permissions; and Base 32/36 - used in some encoding schemes."
  },
  {
    question: "How do I convert from decimal to binary?",
    answer: "To convert decimal to binary, repeatedly divide the decimal number by 2 and record the remainders. Read the remainders from bottom to top. For example, to convert 13 to binary: 13 ÷ 2 = 6 remainder 1, 6 ÷ 2 = 3 remainder 0, 3 ÷ 2 = 1 remainder 1, 1 ÷ 2 = 0 remainder 1. Reading from bottom to top: 1101 in binary."
  },
  {
    question: "How do I convert from binary to decimal?",
    answer: "To convert binary to decimal, multiply each digit by 2 raised to its position (starting from 0 on the right). For example, 1101 in binary: (1×2³) + (1×2²) + (0×2¹) + (1×2⁰) = 8 + 4 + 0 + 1 = 13 in decimal."
  },
  {
    question: "What is hexadecimal used for?",
    answer: "Hexadecimal is commonly used in computer programming and digital electronics because it's more compact than binary and easier to read. It's used for memory addresses, color codes (like #FF0000 for red), MAC addresses, and representing binary data in a human-readable format."
  },
  {
    question: "How do I convert between hexadecimal and decimal?",
    answer: "To convert hex to decimal, multiply each digit by 16 raised to its position. Letters A-F represent 10-15. For example, 1A in hex: (1×16¹) + (10×16⁰) = 16 + 10 = 26 in decimal. To convert decimal to hex, repeatedly divide by 16 and use remainders (10-15 become A-F)."
  },
  {
    question: "What is the maximum base supported?",
    answer: "This converter supports bases from 2 to 36. Base 36 is the maximum practical base because it uses all 10 digits (0-9) and all 26 letters (A-Z), making it the highest base that can be represented using alphanumeric characters without ambiguity."
  },
  {
    question: "Why can't I convert negative numbers?",
    answer: "The converter handles positive integers. For negative numbers, you would need to implement additional logic for signed number representations (like two's complement for binary). Most practical applications use positive integers for base conversion."
  },
  {
    question: "What are the valid characters for each base?",
    answer: "Base 2: 0-1; Base 8: 0-7; Base 10: 0-9; Base 16: 0-9, A-F; Base 32: 0-9, A-V; Base 36: 0-9, A-Z. Each base uses the first N characters from the sequence 0-9, A-Z, where N is the base number."
  },
  {
    question: "How accurate are the conversions?",
    answer: "The conversions are mathematically accurate for integers. The tool uses JavaScript's built-in parseInt() and toString() methods, which provide precise conversions. For very large numbers, JavaScript's number precision limits may apply (typically up to 2^53 - 1)."
  },
  {
    question: "Can I convert fractional numbers?",
    answer: "This converter is designed for integer conversions. Fractional numbers in different bases require more complex algorithms and are typically handled differently. For most programming and practical applications, integer conversions are sufficient."
  },
  {
    question: "What is the difference between base conversion and encoding?",
    answer: "Base conversion is a mathematical operation that changes the representation of a number between different number systems. Encoding (like Base64) is a way to represent binary data using a specific character set, often for transmission or storage purposes. They serve different purposes."
  },
  {
    question: "How do I use this for programming?",
    answer: "This converter is useful for debugging, understanding memory addresses, working with color codes, analyzing binary data, and learning number systems. It's particularly helpful when working with low-level programming, embedded systems, or when you need to understand how data is represented in different bases."
  },
  {
    question: "What are the advantages of different number bases?",
    answer: "Binary (base 2): Direct representation of computer data, fundamental to digital electronics. Octal (base 8): Compact representation of 3-bit groups, useful for Unix permissions. Decimal (base 10): Human-readable, standard for everyday use. Hexadecimal (base 16): Compact representation of 4-bit groups, widely used in programming. Higher bases (32, 36): Efficient for encoding large numbers in limited character sets."
  },
  {
    question: "How do I convert between non-decimal bases directly?",
    answer: "To convert between non-decimal bases directly, first convert to decimal as an intermediate step, then convert to the target base. For example, to convert binary 1101 to hexadecimal: 1101 (binary) = 13 (decimal) = D (hex). This two-step process ensures accuracy and is the standard method used by most converters."
  },
  {
    question: "What are common errors when working with different bases?",
    answer: "Common errors include: using invalid characters for a base (e.g., using 8 or 9 in octal), forgetting that letters are case-insensitive in hex (A-F or a-f), confusing base prefixes (0x for hex, 0b for binary), and misinterpreting the position values when converting manually."
  },
  {
    question: "How do I validate input for different bases?",
    answer: "To validate input for a base, check that all characters are valid for that base. For base N, valid characters are the first N characters from the sequence 0-9, A-Z. You can use regular expressions like /^[0-7]+$/ for octal or /^[0-9A-Fa-f]+$/ for hexadecimal."
  },
  {
    question: "What are the practical applications of base conversion?",
    answer: "Practical applications include: computer programming and debugging, digital electronics design, cryptography and security, data compression and encoding, network protocol analysis, color representation in graphics, memory address analysis, and educational purposes for understanding number systems."
  },
  {
    question: "How do I handle very large numbers in different bases?",
    answer: "For very large numbers, use programming libraries that support arbitrary-precision arithmetic. JavaScript's built-in methods have limitations (typically 2^53 - 1). For larger numbers, consider using BigInt or specialized libraries. The converter will show an error if the number exceeds JavaScript's precision limits."
  },
  {
    question: "What is the relationship between number bases and information theory?",
    answer: "Number bases relate to information theory through the concept of information density. Higher bases can represent more information per digit, but require more symbols. Base 2 (binary) is fundamental to information theory as it represents the basic unit of information (bit). The choice of base affects data representation efficiency and human readability."
  }
]; 