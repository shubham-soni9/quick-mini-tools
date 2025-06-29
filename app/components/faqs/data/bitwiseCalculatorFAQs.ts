// Bitwise Calculator FAQ Data
import { FAQItem } from '../types';

export const bitwiseCalculatorFAQs: FAQItem[] = [
  {
    id: 1,
    question: 'What is a bitwise operation?',
    content: {
      type: 'text',
      text: 'A bitwise operation directly manipulates individual bits of binary numbers. Common bitwise operations include AND, OR, XOR, NOT, and bit shifts.'
    }
  },
  {
    id: 2,
    question: 'What are the main bitwise operators?',
    content: {
      type: 'list',
      listType: 'unordered',
      list: [
        'AND (&): Sets each bit to 1 if both bits are 1',
        'OR (|): Sets each bit to 1 if one of two bits is 1',
        'XOR (^): Sets each bit to 1 if only one of two bits is 1',
        'NOT (~): Inverts all the bits',
        'Left Shift (<<): Shifts bits to the left',
        'Right Shift (>>): Shifts bits to the right',
        'Unsigned Right Shift (>>>): Shifts bits to the right, filling with zeros'
      ]
    }
  },
  {
    id: 3,
    question: 'How does the AND (&) operator work?',
    content: {
      type: 'code',
      text: 'The AND operator compares each bit of two numbers and returns 1 only if both bits are 1.',
      code: '5 & 3 = 101 & 011 = 001 (1)'
    }
  },
  {
    id: 4,
    question: 'What is the result of 6 | 3?',
    content: {
      type: 'code',
      text: 'The OR operator compares each bit and returns 1 if either bit is 1.',
      code: '6 | 3 = 110 | 011 = 111 (7)'
    }
  },
  {
    id: 5,
    question: 'What does the XOR (^) operator do?',
    content: {
      type: 'code',
      text: 'XOR returns 1 if the bits are different, 0 if they are the same.',
      code: '5 ^ 3 = 101 ^ 011 = 110 (6)'
    }
  },
  {
    id: 6,
    question: 'How does the NOT (~) operator work?',
    content: {
      type: 'text',
      text: "The NOT operator inverts all the bits of a number. In JavaScript, ~n is equivalent to -(n+1) due to two's complement representation."
    }
  },
  {
    id: 7,
    question: 'What is a left shift (<<)?',
    content: {
      type: 'code',
      text: 'Left shift moves all bits to the left by a specified number of positions, filling with zeros on the right.',
      code: '3 << 2 = 00000011 << 2 = 00001100 (12)'
    }
  },
  {
    id: 8,
    question: 'What is a right shift (>>)?',
    content: {
      type: 'code',
      text: 'Right shift moves all bits to the right. For positive numbers, zeros are filled on the left; for negative numbers, ones are filled (arithmetic shift).',
      code: '8 >> 2 = 00001000 >> 2 = 00000010 (2)'
    }
  },
  {
    id: 9,
    question: 'What is an unsigned right shift (>>>)?',
    content: {
      type: 'code',
      text: 'Unsigned right shift always fills zeros from the left, even for negative numbers.',
      code: '-8 >>> 2 = 11111111111111111111111111111000 >>> 2 = 00111111111111111111111111111110 (1073741822)'
    }
  },
  {
    id: 10,
    question: 'How are bitwise operations used in programming?',
    content: {
      type: 'list',
      listType: 'unordered',
      list: [
        'Setting, clearing, or toggling specific bits',
        'Efficient arithmetic operations',
        'Permissions and flags',
        'Network address calculations',
        'Cryptography and hashing',
        'Data compression'
      ]
    }
  },
  {
    id: 11,
    question: 'How do I convert between binary, hex, and octal?',
    content: {
      type: 'text',
      text: 'You can use built-in JavaScript methods: Number.toString(2) for binary, toString(16) for hex, and toString(8) for octal. The Bitwise Calculator shows all representations.'
    }
  },
  {
    id: 12,
    question: 'What is the difference between signed and unsigned shifts?',
    content: {
      type: 'text',
      text: 'Signed right shift (>>) preserves the sign bit (arithmetic shift), while unsigned right shift (>>>) always fills with zeros (logical shift).'
    }
  },
  {
    id: 13,
    question: 'Can I use bitwise operations on floating-point numbers?',
    content: {
      type: 'text',
      text: 'No, bitwise operations in JavaScript (and most languages) only work on 32-bit integers. Floating-point numbers are converted to integers before bitwise operations.'
    }
  },
  {
    id: 14,
    question: 'How does JavaScript handle negative numbers in bitwise operations?',
    content: {
      type: 'text',
      text: "JavaScript uses two's complement representation for negative numbers. For example, ~5 is -6, and -1 >>> 1 is 2147483647."
    }
  },
  {
    id: 15,
    question: 'What are some common pitfalls with bitwise operations?',
    content: {
      type: 'list',
      listType: 'unordered',
      list: [
        'Forgetting that bitwise operations only work on 32-bit integers',
        'Unexpected results with negative numbers',
        'Operator precedence issues',
        'Confusing logical and bitwise operators'
      ]
    }
  },
  {
    id: 16,
    question: 'How do I set, clear, and toggle a specific bit?',
    content: {
      type: 'code',
      text: 'Use bitwise operators with masks:',
      code: [
        'Set:   n | (1 << k)',
        'Clear: n & ~(1 << k)',
        'Toggle: n ^ (1 << k)'
      ].join('\n')
    }
  },
  {
    id: 17,
    question: 'How can I check if a specific bit is set?',
    content: {
      type: 'code',
      text: 'Use the AND operator with a mask:',
      code: '(n & (1 << k)) !== 0'
    }
  },
  {
    id: 18,
    question: 'What is a bit mask?',
    content: {
      type: 'text',
      text: 'A bit mask is a binary number used to isolate or modify specific bits in another number using bitwise operations.'
    }
  },
  {
    id: 19,
    question: 'How do I count the number of set bits (Hamming weight)?',
    content: {
      type: 'code',
      text: 'You can use a loop or bitwise tricks:',
      code: 'function countBits(n) {\n  let count = 0;\n  while (n) {\n    count += n & 1;\n    n >>>= 1;\n  }\n  return count;\n}'
    }
  },
  {
    id: 20,
    question: 'Where are bitwise operations used in real-world applications?',
    content: {
      type: 'list',
      listType: 'unordered',
      list: [
        'Network protocols and subnetting',
        'Graphics and image processing',
        'Embedded systems and microcontrollers',
        'Cryptography and security',
        'Compression algorithms',
        'Game development'
      ]
    }
  }
]; 