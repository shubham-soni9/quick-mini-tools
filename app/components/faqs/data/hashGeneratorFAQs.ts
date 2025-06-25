export const hashGeneratorFAQs = [
  {
    question: "What is a Hash Generator?",
    answer: "A Hash Generator is a tool that converts input data (text, files, etc.) into a fixed-size string of characters using mathematical algorithms. Hash functions are one-way processes that create unique digital fingerprints for data, commonly used in cryptography, data integrity verification, and password storage."
  },
  {
    question: "What is a hash function?",
    answer: "A hash function is a mathematical algorithm that takes input data of any size and produces a fixed-size output (hash value). It's deterministic (same input always produces same output), fast to compute, and designed to be practically impossible to reverse-engineer the original input from the hash."
  },
  {
    question: "What are the most common hash algorithms?",
    answer: "Common hash algorithms include: MD5 (128-bit, deprecated for security), SHA-1 (160-bit, deprecated), SHA-256 (256-bit, widely used), SHA-512 (512-bit, high security), SHA-3 (variable length), RIPEMD-160 (160-bit), and BLAKE2 (variable length, fast)."
  },
  {
    question: "What is the difference between MD5 and SHA-256?",
    answer: "MD5 produces a 128-bit hash and is fast but cryptographically broken (vulnerable to collisions). SHA-256 produces a 256-bit hash, is more secure, and is the current standard for most applications. SHA-256 is slower but provides much better security."
  },
  {
    question: "What is a hash collision?",
    answer: "A hash collision occurs when two different inputs produce the same hash output. While theoretically possible with any hash function, good hash algorithms make collisions extremely unlikely. Collision resistance is a key security property of hash functions."
  },
  {
    question: "How do I use a hash generator for password security?",
    answer: "Never store passwords as plain text. Use hash functions with salt (random data added to passwords) to create secure password hashes. Popular methods include bcrypt, PBKDF2, and Argon2. The hash generator can help you understand how hashing works, but use dedicated password hashing libraries for actual applications."
  },
  {
    question: "What is a salt in hashing?",
    answer: "A salt is random data added to input before hashing to prevent rainbow table attacks. It ensures that even identical passwords produce different hashes. Salts should be unique for each password and stored alongside the hash for verification."
  },
  {
    question: "What is a rainbow table attack?",
    answer: "A rainbow table is a precomputed table of hash values for common passwords. Attackers use these tables to quickly look up the original password from a hash. Salting prevents rainbow table attacks by making each hash unique even for identical passwords."
  },
  {
    question: "How do I verify data integrity using hashes?",
    answer: "Generate a hash of the original data and store it securely. Later, generate a hash of the data you want to verify and compare the two hashes. If they match, the data hasn't been altered. This is commonly used for file downloads and digital signatures."
  },
  {
    question: "What is the difference between hashing and encryption?",
    answer: "Hashing is one-way (cannot be reversed to get original data) and produces fixed-size output. Encryption is two-way (can be decrypted to get original data) and produces variable-size output. Hashing is used for integrity verification, while encryption is used for confidentiality."
  },
  {
    question: "What is SHA-256 and why is it popular?",
    answer: "SHA-256 is a cryptographic hash function that produces a 256-bit (32-byte) hash. It's part of the SHA-2 family and is widely used because it's secure, well-tested, and hasn't been broken. It's used in Bitcoin, SSL/TLS certificates, and many other security applications."
  },
  {
    question: "What is the avalanche effect in hash functions?",
    answer: "The avalanche effect means that a small change in input (even one bit) produces a completely different hash output. This property ensures that similar inputs don't produce similar hashes, making hash functions unpredictable and secure."
  },
  {
    question: "How do I generate a hash in different programming languages?",
    answer: "Python: import hashlib; hashlib.sha256('text'.encode()).hexdigest(). JavaScript: crypto.createHash('sha256').update('text').digest('hex'). Java: MessageDigest.getInstance('SHA-256'). PHP: hash('sha256', 'text'). C#: SHA256.Create().ComputeHash()."
  },
  {
    question: "What is a cryptographic hash function?",
    answer: "A cryptographic hash function is designed for security applications and must have specific properties: collision resistance, preimage resistance, and second preimage resistance. It should be computationally infeasible to find collisions or reverse the hash."
  },
  {
    question: "What is the difference between SHA-1 and SHA-256?",
    answer: "SHA-1 produces a 160-bit hash and is considered cryptographically broken due to collision attacks. SHA-256 produces a 256-bit hash and is currently secure. SHA-256 is slower but provides much better security and is the recommended choice for new applications."
  },
  {
    question: "How do I use hashes for file integrity checking?",
    answer: "Generate a hash of the original file and store it. When you need to verify the file, generate a new hash and compare. If hashes match, the file is unchanged. This is commonly used for software downloads, where the hash is provided alongside the file."
  },
  {
    question: "What is a hash digest?",
    answer: "A hash digest is the output of a hash function - the fixed-size string that represents the input data. It's also called a hash value, hash code, or simply hash. The digest is typically represented as a hexadecimal string for easy reading and comparison."
  },
  {
    question: "What is the birthday paradox in hashing?",
    answer: "The birthday paradox states that in a group of 23 people, there's a 50% chance two share a birthday. Similarly, with hash functions, you need fewer attempts than expected to find a collision. This is why hash functions need to be large enough to make collisions extremely unlikely."
  },
  {
    question: "How do I choose the right hash algorithm?",
    answer: "Choose based on your needs: SHA-256 for general security, SHA-512 for maximum security, MD5 only for non-security applications (file integrity where security isn't critical), and specialized algorithms like bcrypt for password hashing. Consider speed vs. security trade-offs."
  },
  {
    question: "What is a hash table?",
    answer: "A hash table is a data structure that uses hash functions to map keys to values. It provides fast average-case lookup, insertion, and deletion operations. Hash tables are used in databases, caches, and many programming language implementations."
  },
  {
    question: "What is the difference between a hash and a checksum?",
    answer: "A hash is a cryptographic function designed for security, while a checksum is a simple function designed to detect accidental errors. Checksums are faster but not secure against intentional tampering. Hashes are slower but provide security guarantees."
  },
  {
    question: "How do I generate a hash for a file?",
    answer: "Read the file in chunks, feed each chunk to the hash function, and get the final hash. Most programming languages have built-in functions for this. Command line: md5sum file.txt, sha256sum file.txt. Online tools can also generate file hashes."
  },
  {
    question: "What is a Merkle tree?",
    answer: "A Merkle tree is a tree structure where each leaf node is a hash of a data block, and each non-leaf node is a hash of its children. It's used in blockchain, Git, and distributed systems to efficiently verify data integrity and detect changes."
  },
  {
    question: "What is the difference between SHA-2 and SHA-3?",
    answer: "SHA-2 and SHA-3 are different families of hash functions. SHA-2 includes SHA-256 and SHA-512. SHA-3 was designed as an alternative to SHA-2 and uses a different mathematical approach (sponge construction). Both are secure, but SHA-2 is more widely adopted."
  },
  {
    question: "How do I verify a hash in command line?",
    answer: "Use built-in commands: md5sum -c file.md5, sha256sum -c file.sha256. Or manually: echo 'expected_hash file' | sha256sum -c. On Windows: certutil -hashfile file.txt SHA256. On macOS: shasum -a 256 file.txt."
  },
  {
    question: "What is a hash-based message authentication code (HMAC)?",
    answer: "HMAC is a mechanism for calculating a message authentication code using a hash function and a secret key. It provides both integrity and authenticity verification. HMAC is used in SSL/TLS, API authentication, and other security protocols."
  },
  {
    question: "What is the difference between a hash and a digital signature?",
    answer: "A hash is a one-way function that creates a fingerprint of data. A digital signature uses a private key to sign a hash, creating a signature that can be verified with a public key. Digital signatures provide authentication and non-repudiation in addition to integrity."
  },
  {
    question: "How do I generate a hash in JavaScript?",
    answer: "Use the Web Crypto API: crypto.subtle.digest('SHA-256', new TextEncoder().encode('text')).then(hash => Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('')). Or use Node.js crypto module for server-side hashing."
  },
  {
    question: "What is a hash chain?",
    answer: "A hash chain is a sequence of hash values where each hash is computed from the previous hash. It's used in one-time passwords, blockchain, and other applications where you need to verify a sequence of values without storing all of them."
  },
  {
    question: "What is the difference between a hash and a MAC?",
    answer: "A hash function takes only data as input and produces a hash. A MAC (Message Authentication Code) takes both data and a secret key as input and produces an authentication code. MACs provide authenticity in addition to integrity."
  },
  {
    question: "How do I generate a hash in Python?",
    answer: "Use the hashlib module: import hashlib; hash_object = hashlib.sha256('text'.encode()); hash_hex = hash_object.hexdigest(). For files: with open('file.txt', 'rb') as f: hash_object = hashlib.sha256(f.read()); hash_hex = hash_object.hexdigest()."
  },
  {
    question: "What is a hash-based password?",
    answer: "A hash-based password is a password that has been processed through a hash function (usually with salt) before storage. The original password cannot be recovered from the hash, but the hash can be used to verify if a provided password is correct."
  },
  {
    question: "What is the difference between a hash and a cipher?",
    answer: "A hash function is one-way and produces a fixed-size output regardless of input size. A cipher is two-way (encryption/decryption) and produces output that can be converted back to the original input using a key. Hashes are for integrity, ciphers are for confidentiality."
  },
  {
    question: "How do I generate a hash in Java?",
    answer: "Use MessageDigest: MessageDigest digest = MessageDigest.getInstance('SHA-256'); byte[] hash = digest.digest('text'.getBytes('UTF-8')); String hexHash = DatatypeConverter.printHexBinary(hash).toLowerCase(); For files, read the file into a byte array first."
  },
  {
    question: "What is a hash-based time-lock puzzle?",
    answer: "A hash-based time-lock puzzle uses repeated hashing to create a computational puzzle that takes a predictable amount of time to solve. It's used in applications where you want to ensure a minimum time delay before certain actions can be performed."
  },
  {
    question: "What is the difference between a hash and a fingerprint?",
    answer: "In cryptography, a hash and a fingerprint are essentially the same thing - a fixed-size representation of data. The term 'fingerprint' is often used when referring to hash values that identify files or data, while 'hash' is the more technical term."
  },
  {
    question: "How do I generate a hash in PHP?",
    answer: "Use the hash() function: $hash = hash('sha256', 'text'); For files: $hash = hash_file('sha256', 'file.txt'); You can also use hash_hmac() for HMAC: $hmac = hash_hmac('sha256', 'text', 'secret_key');"
  },
  {
    question: "What is a hash-based commitment scheme?",
    answer: "A commitment scheme allows you to commit to a value without revealing it, and later reveal and verify the commitment. Hash-based commitments use hash functions to create commitments that are binding (can't change the committed value) and hiding (don't reveal the value)."
  },
  {
    question: "What is the difference between a hash and a checksum algorithm?",
    answer: "Hash algorithms are designed for security and are cryptographically strong. Checksum algorithms are designed for error detection and are much simpler and faster. Checksums can detect accidental errors but are not secure against intentional tampering."
  },
  {
    question: "How do I generate a hash in C#?",
    answer: "Use SHA256 class: using System.Security.Cryptography; using (SHA256 sha256 = SHA256.Create()) { byte[] hash = sha256.ComputeHash(Encoding.UTF8.GetBytes('text')); string hexHash = BitConverter.ToString(hash).Replace('-', '').ToLower(); }"
  },
  {
    question: "What is a hash-based proof of work?",
    answer: "A hash-based proof of work requires finding a value that, when hashed, produces a result with specific properties (like starting with a certain number of zeros). It's used in Bitcoin mining and other blockchain systems to create computational puzzles."
  },
  {
    question: "What is the difference between a hash and a digest?",
    answer: "A hash is the process or function, while a digest is the output of that process. However, the terms are often used interchangeably. A hash digest is the actual fixed-size string that results from applying a hash function to input data."
  },
  {
    question: "How do I generate a hash in Ruby?",
    answer: "Use the Digest module: require 'digest'; hash = Digest::SHA256.hexdigest('text'). For files: hash = Digest::SHA256.file('file.txt').hexdigest. You can also use Digest::SHA1, Digest::MD5, or other algorithms available in the Digest module."
  },
  {
    question: "What is a hash-based random number generator?",
    answer: "A hash-based random number generator uses hash functions to generate pseudo-random numbers. It typically works by hashing a seed value and using the output as both the random number and the next seed. This creates a deterministic but seemingly random sequence."
  },
  {
    question: "What is the difference between a hash and a signature?",
    answer: "A hash is a one-way function that creates a fingerprint of data. A signature is created by encrypting a hash with a private key, creating a value that can be verified with a public key. Signatures provide authentication and non-repudiation in addition to integrity."
  },
  {
    question: "How do I generate a hash in Go?",
    answer: "Use the crypto/sha256 package: import 'crypto/sha256'; import 'encoding/hex'; hash := sha256.Sum256([]byte('text')); hexHash := hex.EncodeToString(hash[:]). For files, read the file into a byte slice first and then hash it."
  },
  {
    question: "What is a hash-based accumulator?",
    answer: "A hash-based accumulator is a data structure that allows you to add elements and prove membership without revealing the individual elements. It's used in privacy-preserving applications and zero-knowledge proofs where you need to prove something about a set without revealing the set itself."
  },
  {
    question: "What is the difference between a hash and a MAC?",
    answer: "A hash function takes only data as input and produces a hash. A MAC (Message Authentication Code) takes both data and a secret key as input and produces an authentication code. MACs provide authenticity in addition to integrity, while hashes only provide integrity."
  },
  {
    question: "How do I generate a hash in Rust?",
    answer: "Use the sha2 crate: use sha2::{Sha256, Digest}; let mut hasher = Sha256::new(); hasher.update(b'text'); let result = hasher.finalize(); let hex_hash = format!('{:x}', result); For files, read the file into a buffer first."
  },
  {
    question: "What is a hash-based verifiable random function (VRF)?",
    answer: "A VRF is a function that produces a random-looking output and a proof that the output was computed correctly. Hash-based VRFs use hash functions to create these proofs. They're used in blockchain systems and other applications where you need verifiable randomness."
  },
  {
    question: "What is the difference between a hash and a ciphertext?",
    answer: "A hash is a one-way function that cannot be reversed to get the original input. Ciphertext is the output of encryption that can be decrypted back to the original plaintext using the correct key. Hashes are for integrity, ciphertext is for confidentiality."
  },
  {
    question: "How do I generate a hash in Swift?",
    answer: "Use CryptoKit: import CryptoKit; let input = 'text'.data(using: .utf8)!; let hash = SHA256.hash(data: input); let hexHash = hash.compactMap { String(format: '%02x', $0) }.joined(). For files, read the file into a Data object first."
  },
  {
    question: "What is a hash-based zero-knowledge proof?",
    answer: "A hash-based zero-knowledge proof uses hash functions to create proofs that demonstrate knowledge of a secret without revealing the secret itself. These proofs are used in privacy-preserving applications and cryptographic protocols where you need to prove something without revealing additional information."
  },
  {
    question: "What is the difference between a hash and a checksum?",
    answer: "A hash is a cryptographic function designed for security and collision resistance. A checksum is a simple function designed to detect accidental transmission errors. Checksums are faster but not secure against intentional tampering, while hashes provide security guarantees."
  },
  {
    question: "How do I generate a hash in Kotlin?",
    answer: "Use Java's MessageDigest: import java.security.MessageDigest; val digest = MessageDigest.getInstance('SHA-256'); val hash = digest.digest('text'.toByteArray()); val hexHash = hash.joinToString('') { '%02x'.format(it) }. For files, read the file into a byte array first."
  },
  {
    question: "What is a hash-based commitment scheme?",
    answer: "A commitment scheme allows you to commit to a value without revealing it, and later reveal and verify the commitment. Hash-based commitments use hash functions to create commitments that are binding (can't change the committed value) and hiding (don't reveal the value until revealed)."
  },
  {
    question: "What is the difference between a hash and a signature algorithm?",
    answer: "A hash algorithm is a one-way function that creates a fingerprint of data. A signature algorithm uses a private key to sign a hash, creating a signature that can be verified with a public key. Signature algorithms provide authentication and non-repudiation in addition to integrity."
  },
  {
    question: "How do I generate a hash in TypeScript?",
    answer: "Use the Web Crypto API: async function hashText(text: string): Promise<string> { const encoder = new TextEncoder(); const data = encoder.encode(text); const hashBuffer = await crypto.subtle.digest('SHA-256', data); const hashArray = Array.from(new Uint8Array(hashBuffer)); return hashArray.map(b => b.toString(16).padStart(2, '0')).join(''); }"
  },
  {
    question: "What is a hash-based proof of stake?",
    answer: "A hash-based proof of stake system uses hash functions to determine which participant gets to create the next block based on their stake (ownership) in the system. It's an alternative to proof of work that's more energy-efficient but still uses hash functions for randomness and verification."
  },
  {
    question: "What is the difference between a hash and a digest algorithm?",
    answer: "A hash algorithm is the mathematical function that processes input data. A digest algorithm is another term for the same thing - the algorithm that produces a digest (hash value). The terms are often used interchangeably in cryptography."
  },
  {
    question: "How do I generate a hash in SQL?",
    answer: "Use built-in functions: MySQL: SELECT SHA2('text', 256); PostgreSQL: SELECT encode(digest('text', 'sha256'), 'hex'); SQL Server: SELECT CONVERT(VARCHAR(64), HASHBYTES('SHA2_256', 'text'), 2); Oracle: SELECT RAWTOHEX(DBMS_CRYPTO.HASH(UTL_RAW.CAST_TO_RAW('text'), DBMS_CRYPTO.HASH_SH256)) FROM DUAL;"
  },
  {
    question: "What is a hash-based consensus mechanism?",
    answer: "A hash-based consensus mechanism uses hash functions to achieve agreement among distributed participants. Examples include proof of work (Bitcoin) and proof of stake systems. Hash functions provide the mathematical foundation for these consensus algorithms by creating verifiable computational puzzles."
  },
  {
    question: "What is the difference between a hash and a MAC algorithm?",
    answer: "A hash algorithm takes only data as input and produces a hash. A MAC (Message Authentication Code) algorithm takes both data and a secret key as input and produces an authentication code. MAC algorithms provide authenticity in addition to integrity, while hash algorithms only provide integrity."
  }
]; 