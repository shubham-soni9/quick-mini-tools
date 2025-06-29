export const uuidGeneratorFAQs = [
  {
    question: "What is a UUID Generator?",
    answer: "A UUID Generator creates Universally Unique Identifiers (UUIDs), which are 128-bit identifiers that are virtually guaranteed to be unique across space and time. They're used in software development for database keys, API endpoints, and distributed systems."
  },
  {
    question: "What is a UUID?",
    answer: "A UUID (Universally Unique Identifier) is a 128-bit number used to identify information in computer systems. It's typically represented as 32 hexadecimal digits displayed in 5 groups separated by hyphens: 550e8400-e29b-41d4-a716-446655440000."
  },
  {
    question: "What are the different UUID versions?",
    answer: "UUID versions include: Version 1 (time-based), Version 2 (DCE security), Version 3 (MD5 hash), Version 4 (random), Version 5 (SHA-1 hash). Version 4 is most commonly used for generating random UUIDs."
  },
  {
    question: "What is the difference between UUID and GUID?",
    answer: "UUID and GUID are essentially the same thing. UUID stands for Universally Unique Identifier, while GUID stands for Globally Unique Identifier. GUID is Microsoft's implementation of the UUID standard."
  },
  {
    question: "How do I generate a UUID in JavaScript?",
    answer: "Use crypto.randomUUID() (modern browsers): const uuid = crypto.randomUUID(); Or use a library like uuid: import { v4 as uuidv4 } from 'uuid'; const uuid = uuidv4(); For older browsers, use crypto.getRandomValues()."
  },
  {
    question: "How do I generate a UUID in Python?",
    answer: "Use the uuid module: import uuid; uuid_str = str(uuid.uuid4()) for random UUID, uuid.uuid1() for time-based UUID. For specific versions: uuid.uuid3(uuid.NAMESPACE_DNS, 'example.com') for version 3."
  },
  {
    question: "What is the probability of UUID collision?",
    answer: "The probability of collision is extremely low. With 2^122 possible UUIDs, you'd need to generate about 2.71 quintillion UUIDs to have a 50% chance of collision. This makes UUIDs practically unique for most applications."
  },
  {
    question: "What is the difference between UUID v1 and v4?",
    answer: "UUID v1 uses timestamp and MAC address, making it time-ordered but potentially predictable. UUID v4 uses random numbers, making it unpredictable but not time-ordered. V4 is preferred for most applications due to privacy concerns with v1."
  },
  {
    question: "How do I validate a UUID?",
    answer: "Check format: 8-4-4-4-12 hexadecimal digits with hyphens. Use regex: /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i. Most programming languages have built-in UUID validation."
  },
  {
    question: "What is the difference between UUID and auto-increment ID?",
    answer: "Auto-increment IDs are sequential numbers (1, 2, 3...) that are predictable and require coordination in distributed systems. UUIDs are globally unique, can be generated independently, and don't reveal information about creation order or volume."
  },
  {
    question: "How do I generate a UUID in Java?",
    answer: "Use java.util.UUID: UUID uuid = UUID.randomUUID(); String uuidString = uuid.toString(); For specific versions: UUID.nameUUIDFromBytes() for v3, or use libraries like Apache Commons Lang for other versions."
  },
  {
    question: "What is the difference between UUID and ULID?",
    answer: "UUID is 128-bit with 36 characters, ULID is 128-bit with 26 characters. ULID is time-ordered and URL-safe, while UUID can be random or time-based. ULID is more compact and sortable, UUID is more widely supported."
  },
  {
    question: "How do I generate a UUID in C#?",
    answer: "Use System.Guid: Guid uuid = Guid.NewGuid(); string uuidString = uuid.ToString(); For parsing: Guid parsed = Guid.Parse('uuid-string'); For validation: bool isValid = Guid.TryParse('uuid-string', out Guid result)."
  },
  {
    question: "What is the difference between UUID and hash?",
    answer: "UUID is designed to be unique and random, while hash is designed to be deterministic (same input always produces same output). UUIDs are not reversible, hashes are one-way functions. UUIDs are for identification, hashes are for data integrity."
  },
  {
    question: "How do I generate a UUID in PHP?",
    answer: "Use random_bytes() and bin2hex(): $uuid = sprintf('%04x%04x-%04x-%04x-%04x-%04x%04x%04x', ...array_map('bin2hex', str_split(random_bytes(16), 4))); Or use libraries like ramsey/uuid: $uuid = Uuid::uuid4()->toString();"
  },
  {
    question: "What is the difference between UUID and database ID?",
    answer: "Database IDs are typically auto-incrementing integers managed by the database. UUIDs are application-generated identifiers that can be created before database insertion. UUIDs work better in distributed systems and microservices."
  },
  {
    question: "How do I generate a UUID in Go?",
    answer: "Use crypto/rand and encoding/hex: import 'crypto/rand'; import 'encoding/hex'; b := make([]byte, 16); rand.Read(b); uuid := fmt.Sprintf('%x-%x-%x-%x-%x', b[0:4], b[4:6], b[6:8], b[8:10], b[10:16]). Or use github.com/google/uuid library."
  },
  {
    question: "What is the difference between UUID and session ID?",
    answer: "UUID is a general-purpose unique identifier that can be used for any purpose. Session ID is specifically for identifying user sessions and may have different security requirements. Session IDs can be UUIDs but don't have to be."
  },
  {
    question: "How do I generate a UUID in Ruby?",
    answer: "Use SecureRandom: require 'securerandom'; uuid = SecureRandom.uuid. Or use the uuid gem: require 'uuid'; uuid = UUID.generate. For specific versions, use libraries like uuidtools."
  },
  {
    question: "What is the difference between UUID and API key?",
    answer: "UUID is a general identifier that can be used for any purpose. API key is specifically for authentication and authorization, often with additional security measures like expiration and rate limiting. API keys can be UUIDs but serve different purposes."
  }
]; 