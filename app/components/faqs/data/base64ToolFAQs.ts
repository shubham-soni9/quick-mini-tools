export const base64ToolFAQs = [
  {
    question: "What is Base64 encoding?",
    answer: "Base64 is a binary-to-text encoding scheme that represents binary data in an ASCII string format. It uses 64 characters (A-Z, a-z, 0-9, +, /) to represent any binary data, making it safe for transmission over text-based protocols."
  },
  {
    question: "When should I use Base64 encoding?",
    answer: "Use Base64 when you need to: transmit binary data over text-only protocols (email, HTTP), embed images in HTML/CSS, store binary data in JSON, or encode data for URLs (using URL-safe Base64)."
  },
  {
    question: "What is the difference between encoding and decoding?",
    answer: "Encoding converts binary data to Base64 text format, while decoding converts Base64 text back to the original binary data. Encoding makes data safe for text transmission, decoding restores the original data."
  },
  {
    question: "Is Base64 encryption?",
    answer: "No, Base64 is not encryption. It's encoding - a reversible transformation that doesn't provide security. Anyone can decode Base64 data. For security, use proper encryption algorithms like AES."
  },
  {
    question: "What is URL-safe Base64?",
    answer: "URL-safe Base64 replaces '+' with '-' and '/' with '_' to make the encoded string safe for URLs and filenames. It also removes padding characters (=) at the end."
  },
  {
    question: "Why does Base64 increase file size?",
    answer: "Base64 increases size by approximately 33% because it represents 3 bytes of binary data using 4 ASCII characters. This overhead is necessary to represent binary data as text."
  },
  {
    question: "What are the common uses of Base64?",
    answer: "Common uses include: embedding images in HTML/CSS, encoding email attachments, storing binary data in databases, encoding API responses, and data transmission over text protocols."
  },
  {
    question: "How do I decode Base64 in different programming languages?",
    answer: "Most languages have built-in Base64 functions: JavaScript (atob/btoa), Python (base64 module), Java (Base64 class), PHP (base64_encode/decode), and C# (Convert.ToBase64String/FromBase64String)."
  },
  {
    question: "What are the padding characters in Base64?",
    answer: "Base64 uses '=' as padding characters at the end to ensure the total length is a multiple of 4. Padding is added when the input length is not divisible by 3."
  },
  {
    question: "Can Base64 contain special characters?",
    answer: "Standard Base64 only uses A-Z, a-z, 0-9, +, and /. Special characters in the output indicate either URL-safe encoding (using - and _) or an invalid Base64 string."
  },
  {
    question: "How does Base64 encoding work step by step?",
    answer: "1) Take 3 bytes (24 bits) of binary data, 2) Split into four 6-bit chunks, 3) Convert each 6-bit chunk to a Base64 character using the Base64 alphabet, 4) Add padding if needed to make total length divisible by 4."
  },
  {
    question: "What is the Base64 alphabet?",
    answer: "The Base64 alphabet uses: A-Z (26 characters), a-z (26 characters), 0-9 (10 characters), + (1 character), and / (1 character), totaling 64 characters. Each character represents a 6-bit value from 0-63."
  },
  {
    question: "How do I encode a string to Base64 in JavaScript?",
    answer: "Use btoa() function: let encoded = btoa('Hello World'); // 'SGVsbG8gV29ybGQ='. For Unicode strings, first convert to UTF-8: btoa(unescape(encodeURIComponent('Hello 世界')))."
  },
  {
    question: "How do I decode Base64 in JavaScript?",
    answer: "Use atob() function: let decoded = atob('SGVsbG8gV29ybGQ='); // 'Hello World'. For Unicode strings, you may need to handle UTF-8 conversion."
  },
  {
    question: "How do I encode a file to Base64 in Python?",
    answer: "import base64; with open('file.txt', 'rb') as f: encoded = base64.b64encode(f.read()).decode('utf-8'). This reads the file in binary mode, encodes it, and converts to string."
  },
  {
    question: "How do I decode Base64 to a file in Python?",
    answer: "import base64; with open('output.txt', 'wb') as f: f.write(base64.b64decode(encoded_string)). This decodes the Base64 string and writes the binary data to a file."
  },
  {
    question: "What is Base64URL encoding?",
    answer: "Base64URL is a variant of Base64 that uses URL-safe characters: - instead of + and _ instead of /. It also removes padding characters (=) to make it safe for URLs and filenames."
  },
  {
    question: "How do I convert between Base64 and Base64URL?",
    answer: "To convert Base64 to Base64URL: replace '+' with '-', '/' with '_', and remove '=' padding. To convert back: replace '-' with '+', '_' with '/', and add padding if needed."
  },
  {
    question: "What is the maximum size limit for Base64 encoding?",
    answer: "There's no inherent limit to Base64 encoding size, but practical limits depend on your system's memory and the application's requirements. Large files will have 33% size overhead."
  },
  {
    question: "How do I handle Base64 encoding errors?",
    answer: "Common errors include invalid characters, incorrect padding, or malformed input. Most libraries provide error handling. Check for valid Base64 characters and proper padding before decoding."
  },
  {
    question: "What is the difference between Base64 and Base32?",
    answer: "Base32 uses 32 characters (A-Z, 2-7) and represents 5 bits per character, while Base64 uses 64 characters and represents 6 bits per character. Base32 is more human-readable but less efficient."
  },
  {
    question: "How do I encode binary data in Base64?",
    answer: "Binary data can be encoded directly: in Python use base64.b64encode(binary_data), in JavaScript use btoa() with binary strings, in Java use Base64.getEncoder().encode()."
  },
  {
    question: "What is the performance impact of Base64 encoding?",
    answer: "Base64 encoding adds about 33% overhead and requires additional processing time. For large files or high-frequency encoding, consider if Base64 is necessary or if binary transmission is possible."
  },
  {
    question: "How do I validate if a string is valid Base64?",
    answer: "Check that the string only contains Base64 characters (A-Z, a-z, 0-9, +, /, =), has proper length (divisible by 4), and has correct padding. Many libraries provide validation functions."
  },
  {
    question: "What is the difference between Base64 and hexadecimal encoding?",
    answer: "Base64 uses 64 characters and is more compact (6 bits per character), while hex uses 16 characters (0-9, A-F) and is less compact (4 bits per character). Base64 is more efficient for binary data."
  },
  {
    question: "How do I encode images to Base64 for web use?",
    answer: "Read the image file as binary data, encode to Base64, then use in HTML: <img src='data:image/png;base64,ENCODED_DATA'> or in CSS: background-image: url('data:image/png;base64,ENCODED_DATA')."
  },
  {
    question: "What is the security implication of Base64 encoding?",
    answer: "Base64 encoding provides no security - it's easily reversible. Don't use it to hide sensitive data. For security, use proper encryption algorithms like AES, RSA, or hashing functions."
  },
  {
    question: "How do I handle Unicode characters in Base64?",
    answer: "For Unicode strings, first convert to UTF-8 bytes, then encode to Base64. In JavaScript: btoa(unescape(encodeURIComponent(unicodeString))). In Python: base64.b64encode(unicode_string.encode('utf-8'))."
  },
  {
    question: "What is the difference between Base64 and MIME encoding?",
    answer: "MIME Base64 is the same as standard Base64 but may include line breaks every 76 characters for email compatibility. The core encoding algorithm is identical."
  },
  {
    question: "How do I encode large files to Base64 efficiently?",
    answer: "For large files, process in chunks to avoid memory issues. Read the file in blocks, encode each block, and concatenate the results. This prevents loading the entire file into memory."
  },
  {
    question: "What is the Base64 encoding table?",
    answer: "The Base64 table maps 6-bit values (0-63) to characters: 0-25=A-Z, 26-51=a-z, 52-61=0-9, 62=+, 63=/. This creates a 64-character alphabet for encoding binary data."
  },
  {
    question: "How do I decode Base64 in PHP?",
    answer: "Use base64_decode() function: $decoded = base64_decode($encoded_string);. For encoding, use base64_encode(): $encoded = base64_encode($binary_data);"
  },
  {
    question: "What is the difference between Base64 and Base85?",
    answer: "Base85 uses 85 characters and is more efficient than Base64 (representing 4 bytes in 5 characters vs 3 bytes in 4 characters), but it's less widely supported and more complex."
  },
  {
    question: "How do I handle Base64 encoding in SQL databases?",
    answer: "Most databases have built-in Base64 functions: MySQL uses TO_BASE64() and FROM_BASE64(), PostgreSQL uses encode() and decode(), SQL Server uses CAST with XML methods."
  },
  {
    question: "What is the Base64 encoding algorithm?",
    answer: "1) Group input bytes into 3-byte chunks, 2) Convert each 3-byte chunk to 24 bits, 3) Split into four 6-bit groups, 4) Convert each 6-bit group to Base64 character, 5) Add padding if needed."
  },
  {
    question: "How do I encode Base64 in Java?",
    answer: "Use java.util.Base64: String encoded = Base64.getEncoder().encodeToString(bytes);. For decoding: byte[] decoded = Base64.getDecoder().decode(encodedString);"
  },
  {
    question: "What is the difference between Base64 and UUencode?",
    answer: "UUencode is an older encoding scheme that uses a different character set and includes filename information. Base64 is more modern, standardized, and widely supported."
  },
  {
    question: "How do I handle Base64 encoding in C#?",
    answer: "Use Convert class: string encoded = Convert.ToBase64String(bytes);. For decoding: byte[] decoded = Convert.FromBase64String(encodedString);"
  },
  {
    question: "What is the Base64 encoding efficiency?",
    answer: "Base64 encoding is 75% efficient - it takes 4 characters to represent 3 bytes of data, resulting in a 33% size increase. This is the trade-off for making binary data text-safe."
  },
  {
    question: "How do I encode Base64 in Ruby?",
    answer: "Use Base64 module: require 'base64'; encoded = Base64.strict_encode64(data). For decoding: decoded = Base64.strict_decode64(encoded_string)."
  },
  {
    question: "What is the difference between Base64 and ASCII85?",
    answer: "ASCII85 (also called Base85) is more efficient than Base64 but uses more complex character sets and is less widely supported. It's commonly used in PDF files."
  },
  {
    question: "How do I handle Base64 encoding in Go?",
    answer: "Use encoding/base64 package: encoded := base64.StdEncoding.EncodeToString(data). For decoding: decoded, err := base64.StdEncoding.DecodeString(encodedString)."
  },
  {
    question: "What is the Base64 encoding standard?",
    answer: "Base64 is defined in RFC 4648. It specifies the character set, encoding algorithm, padding rules, and variants like Base64URL and Base64URL (no padding)."
  },
  {
    question: "How do I encode Base64 in Rust?",
    answer: "Use base64 crate: let encoded = base64::encode(data);. For decoding: let decoded = base64::decode(encoded_string)?;"
  },
  {
    question: "What is the difference between Base64 and Base91?",
    answer: "Base91 uses 91 characters and is more efficient than Base64, representing 13 bits per 2 characters vs 6 bits per character. However, it's less widely supported."
  },
  {
    question: "How do I handle Base64 encoding in Node.js?",
    answer: "Use Buffer class: const encoded = Buffer.from(data).toString('base64');. For decoding: const decoded = Buffer.from(encodedString, 'base64');"
  },
  {
    question: "What is the Base64 encoding padding rule?",
    answer: "Padding ensures the total length is divisible by 4. If input length % 3 = 1, add two '='. If input length % 3 = 2, add one '='. If input length % 3 = 0, no padding needed."
  },
  {
    question: "How do I encode Base64 in Swift?",
    answer: "Use Data extension: let encoded = data.base64EncodedString(). For decoding: guard let decoded = Data(base64Encoded: encodedString) else { return }"
  },
  {
    question: "What is the difference between Base64 and Base58?",
    answer: "Base58 uses 58 characters (excluding 0, O, I, l) to avoid confusion. It's commonly used in Bitcoin addresses and is more human-readable than Base64."
  },
  {
    question: "How do I handle Base64 encoding in Kotlin?",
    answer: "Use android.util.Base64: val encoded = Base64.encodeToString(data, Base64.DEFAULT). For decoding: val decoded = Base64.decode(encodedString, Base64.DEFAULT)."
  },
  {
    question: "What is the Base64 encoding character set?",
    answer: "The Base64 character set is: A-Z (26 chars), a-z (26 chars), 0-9 (10 chars), + (1 char), / (1 char), = (padding). Total: 64 characters plus padding character."
  },
  {
    question: "How do I encode Base64 in Scala?",
    answer: "Use java.util.Base64: val encoded = Base64.getEncoder.encodeToString(data.getBytes). For decoding: val decoded = new String(Base64.getDecoder.decode(encodedString))."
  },
  {
    question: "What is the difference between Base64 and Base62?",
    answer: "Base62 uses only alphanumeric characters (A-Z, a-z, 0-9), excluding + and /. It's more URL-safe but less efficient than Base64."
  },
  {
    question: "How do I handle Base64 encoding in Perl?",
    answer: "Use MIME::Base64 module: use MIME::Base64; my $encoded = encode_base64($data);. For decoding: my $decoded = decode_base64($encoded_string);"
  },
  {
    question: "What is the Base64 encoding bit manipulation?",
    answer: "Base64 works by taking 3 bytes (24 bits), splitting into four 6-bit chunks, and mapping each chunk to a Base64 character. This allows binary data to be represented as ASCII text."
  },
  {
    question: "How do I encode Base64 in Haskell?",
    answer: "Use Data.ByteString.Base64: import qualified Data.ByteString.Base64 as B64; let encoded = B64.encode data. For decoding: let decoded = B64.decode encodedString."
  },
  {
    question: "What is the difference between Base64 and Base36?",
    answer: "Base36 uses only alphanumeric characters (0-9, A-Z) and represents 6 bits per character. It's less efficient than Base64 but more human-readable."
  },
  {
    question: "How do I handle Base64 encoding in Lua?",
    answer: "Use a Base64 library or implement manually. Many Lua Base64 libraries are available that provide encode/decode functions for binary data."
  },
  {
    question: "What is the Base64 encoding mathematical basis?",
    answer: "Base64 uses 64 characters to represent 6 bits each (2^6 = 64). It groups 3 bytes (24 bits) into four 6-bit chunks, allowing binary data to be represented as printable ASCII characters."
  }
]; 