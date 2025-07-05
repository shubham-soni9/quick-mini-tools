import React from "react";

const TextCaseConverterAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is a Text Case Converter?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              A Text Case Converter is a powerful online tool that transforms text between different letter case formats, making it easier to format text according to specific requirements. Whether you're writing code, creating content, or preparing documents, this tool helps you quickly convert text between uppercase, lowercase, title case, sentence case, and many other specialized formats. It's an essential utility for writers, developers, content creators, and anyone who works with text regularly.
            </p>

            <h4 className="text-xl font-semibold mb-3">Understanding Text Case Formats</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Text case formatting refers to the capitalization pattern used in written text. Different contexts require different case formats, and understanding these variations is crucial for professional communication, programming, and content creation. Our Text Case Converter supports over 20 different case formats, each serving specific purposes in various fields and applications.
            </p>

            <h4 className="text-xl font-semibold mb-3">Common Text Case Formats Explained</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">UPPERCASE (ALL CAPS)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Converts all letters to capital letters. Commonly used for headings, emphasis, acronyms, and formal announcements. Example: "HELLO WORLD" - useful for creating attention-grabbing titles or emphasizing important information in documents.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">lowercase (all small)</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Converts all letters to small letters. Often used for body text, code comments, and informal writing. Example: "hello world" - provides a clean, minimal appearance suitable for continuous reading and technical documentation.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Title Case</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Capitalizes the first letter of each word. Perfect for titles, headings, and book names. Example: "Hello World" - follows standard title formatting conventions used in publishing and academic writing.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Sentence case</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Capitalizes only the first letter of the first word in each sentence. Ideal for normal paragraph text. Example: "Hello world. This is a sentence." - maintains natural reading flow while following proper sentence structure.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">camelCase</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  First word lowercase, subsequent words capitalized. Widely used in programming for variable names. Example: "helloWorld" - essential for JavaScript, Java, and other programming languages where this naming convention is standard.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">PascalCase</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Capitalizes the first letter of each word. Used for class names and proper nouns in programming. Example: "HelloWorld" - commonly used for class names in object-oriented programming languages like C#, Java, and Python.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Specialized Case Formats</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">snake_case</h5>
                <p className="text-sm text-base-content/70">
                  Uses underscores to separate words, all lowercase. Popular in Python programming for variable and function names. Example: "hello_world" - provides clear word separation while maintaining readability in code.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">kebab-case</h5>
                <p className="text-sm text-base-content/70">
                  Uses hyphens to separate words, all lowercase. Common in URLs, CSS classes, and HTML attributes. Example: "hello-world" - creates URL-friendly strings and follows web development conventions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">dot.case</h5>
                <p className="text-sm text-base-content/70">
                  Uses dots to separate words, all lowercase. Used in file extensions and some naming conventions. Example: "hello.world" - useful for creating structured identifiers and file naming patterns.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Advanced Text Transformation Features</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Beyond simple case conversion, our Text Case Converter offers advanced text manipulation features that help you clean, format, and transform text for various professional and creative purposes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Text Cleaning Functions</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Remove all spaces for compact text</li>
                  <li>• Remove numbers for text-only content</li>
                  <li>• Remove special characters for clean text</li>
                  <li>• Remove duplicate characters</li>
                  <li>• Remove extra spaces for proper formatting</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Text Manipulation</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Reverse entire text or word order</li>
                  <li>• Add line numbers for structured content</li>
                  <li>• Remove line numbers from numbered text</li>
                  <li>• Count words and characters</li>
                  <li>• Alternating case for creative effects</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Applications in Different Fields</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Programming and Development</h5>
                <p className="text-sm text-base-content/70">
                  Developers use case converters to format variable names, function names, and class names according to language-specific conventions. JavaScript uses camelCase, Python prefers snake_case, and C# uses PascalCase. Our tool ensures consistent naming across codebases and helps maintain coding standards.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Content Creation and Writing</h5>
                <p className="text-sm text-base-content/70">
                  Writers, bloggers, and content creators use case converters to format titles, headings, and text according to style guides. Whether writing for academic journals, marketing materials, or social media, proper case formatting enhances readability and professionalism.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Data Processing and Analysis</h5>
                <p className="text-sm text-base-content/70">
                  Data analysts and researchers use text case converters to standardize text data for analysis. Consistent case formatting is crucial when processing large datasets, cleaning data, or preparing information for database storage and retrieval.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Web Development and SEO</h5>
                <p className="text-sm text-base-content/70">
                  Web developers use case converters for creating URL-friendly slugs, CSS class names, and HTML attributes. SEO specialists use proper case formatting for meta titles, descriptions, and content optimization to improve search engine rankings.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Benefits of Using Our Text Case Converter</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Time Efficiency</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Instant conversion without manual editing</li>
                  <li>• Batch processing for large text blocks</li>
                  <li>• Real-time preview of changes</li>
                  <li>• One-click copy to clipboard</li>
                  <li>• No need for multiple tools or applications</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Accuracy and Consistency</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Eliminates human error in case conversion</li>
                  <li>• Ensures consistent formatting across documents</li>
                  <li>• Follows established naming conventions</li>
                  <li>• Maintains text integrity during conversion</li>
                  <li>• Preserves special characters and formatting</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Text Analysis and Statistics</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Text Case Converter goes beyond simple conversion by providing comprehensive text analysis. The tool automatically calculates and displays detailed statistics about your text, including character count, word count, line count, and character type distribution.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Character Analysis</h5>
                <p className="text-sm text-base-content/70">
                  The tool analyzes your text to count uppercase letters, lowercase letters, digits, special characters, and spaces. This information is displayed in interactive charts, helping you understand the composition of your text and make informed formatting decisions.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Word and Sentence Analysis</h5>
                <p className="text-sm text-base-content/70">
                  Get detailed statistics on word count, sentence count, and line count. This is particularly useful for writers working on content with specific length requirements, such as articles, essays, or social media posts.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Visual Data Representation</h5>
                <p className="text-sm text-base-content/70">
                  Interactive charts and graphs provide visual representation of text statistics, making it easy to understand text composition at a glance. Switch between different chart types to view character distribution, word analysis, and case breakdown.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Best Practices for Text Case Conversion</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                To get the most out of our Text Case Converter, follow these best practices for different use cases and ensure professional, consistent results across all your text formatting needs.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">For Programming</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Use camelCase for variables and functions</li>
                    <li>• Use PascalCase for classes and constructors</li>
                    <li>• Use snake_case for Python variables</li>
                    <li>• Use kebab-case for CSS classes and IDs</li>
                    <li>• Maintain consistency within your codebase</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">For Content Writing</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Use title case for headings and titles</li>
                    <li>• Use sentence case for body text</li>
                    <li>• Use uppercase sparingly for emphasis</li>
                    <li>• Follow style guide conventions</li>
                    <li>• Consider readability and accessibility</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Advanced Features and Functionality</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Conversion History</h5>
                <p className="text-sm text-base-content/70">
                  The tool maintains a history of your recent conversions, allowing you to quickly access and reuse previous transformations. This feature is particularly useful when working on multiple documents or when you need to apply the same conversion multiple times.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Real-time Conversion</h5>
                <p className="text-sm text-base-content/70">
                  As you type or paste text, the converter automatically processes your input and displays the converted result in real-time. This immediate feedback helps you see the effects of different case formats instantly and make quick adjustments.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Copy and Export Options</h5>
                <p className="text-sm text-base-content/70">
                  One-click copying functionality allows you to quickly transfer converted text to other applications. The tool also provides options to copy both input and output text, making it easy to work with different formats in your workflow.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Accessibility and User Experience</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Text Case Converter is designed with accessibility and user experience in mind. The interface is intuitive, responsive, and works seamlessly across different devices and browsers. The tool provides clear visual feedback, helpful descriptions for each conversion type, and maintains high contrast for readability.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Responsive Design</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Works on desktop, tablet, and mobile devices</li>
                  <li>• Adapts to different screen sizes</li>
                  <li>• Touch-friendly interface for mobile users</li>
                  <li>• Optimized for both portrait and landscape orientations</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">User-Friendly Interface</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Clear labels and descriptions</li>
                  <li>• Intuitive dropdown menus</li>
                  <li>• Visual feedback for actions</li>
                  <li>• Easy-to-understand statistics</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Privacy and Security</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              We prioritize your privacy and data security. Our Text Case Converter processes all text conversions locally in your browser, ensuring that your content never leaves your device. No text is stored on our servers, and no personal information is collected during the conversion process.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Local Processing</h5>
                <p className="text-sm text-base-content/70">
                  All text conversion happens entirely in your web browser using JavaScript. This means your text never travels over the internet to our servers, providing complete privacy and security for sensitive content.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">No Data Storage</h5>
                <p className="text-sm text-base-content/70">
                  We do not store, log, or transmit any of your text content. The conversion history is maintained only in your browser's local storage and is automatically cleared when you close the browser or clear your data.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Getting Started with Text Case Conversion</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Using our Text Case Converter is simple and straightforward. Follow these steps to get started with text conversion and take advantage of all the features available.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Step 1: Choose Conversion Type</h5>
                  <p className="text-sm text-base-content/70">
                    Select the desired case format from the dropdown menu. Each option includes a description to help you understand what the conversion will do to your text.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Step 2: Enter Your Text</h5>
                  <p className="text-sm text-base-content/70">
                    Type or paste your text into the input area. The converter will automatically process your text and display the converted result in real-time.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Step 3: Review and Copy</h5>
                  <p className="text-sm text-base-content/70">
                    Review the converted text and use the copy button to transfer it to your clipboard. You can also analyze text statistics and view conversion history.
                  </p>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Step 4: Explore Advanced Features</h5>
                  <p className="text-sm text-base-content/70">
                    Take advantage of text analysis charts, conversion history, and detailed statistics to better understand your text and improve your formatting workflow.
                  </p>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Conclusion</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our Text Case Converter is a comprehensive tool designed to meet all your text formatting needs. Whether you're a developer writing code, a content creator preparing articles, a student working on assignments, or a professional formatting documents, this tool provides the functionality and ease of use you need to work efficiently with text.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              With support for over 20 different case formats, real-time conversion, comprehensive text analysis, and a user-friendly interface, our Text Case Converter helps you maintain consistency, save time, and achieve professional results in all your text-related tasks. Start using it today to streamline your text formatting workflow and improve the quality of your written content.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextCaseConverterAbout;
