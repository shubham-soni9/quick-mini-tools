import React from "react";

const UrlEncoderAbout = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">What is URL Encoding?</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              URL encoding, also known as percent-encoding, is a method used to encode special characters in URLs so they can be safely transmitted over the internet. This encoding process converts characters that are not allowed in URLs into a format that can be properly interpreted by web browsers and servers. The process involves replacing unsafe characters with a percent sign (%) followed by two hexadecimal digits representing the character's ASCII value.
            </p>

            <h4 className="text-xl font-semibold mb-3">Why URL Encoding is Necessary</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              URLs have specific syntax rules that limit which characters can be used directly. Characters like spaces, ampersands, question marks, and other special symbols have special meanings in URLs and cannot be used as-is in certain parts of the URL. URL encoding ensures that these characters are properly escaped, allowing them to be included in URLs without causing parsing errors or security vulnerabilities.
            </p>

            <h4 className="text-xl font-semibold mb-3">Common Use Cases for URL Encoding</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">Web Forms and Parameters</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  When submitting form data via GET requests, special characters in form values must be URL encoded to ensure proper transmission and interpretation by the server.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">API Endpoints</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  REST APIs often require URL encoding for query parameters, especially when dealing with user-generated content that may contain special characters.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">File Paths in URLs</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  File names and paths containing spaces or special characters need to be URL encoded when included in web addresses.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Email Links</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  Email addresses and mailto links require URL encoding to handle special characters like @ symbols and spaces in email addresses.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Social Media Sharing</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  When sharing URLs on social media platforms, special characters in the URL must be properly encoded to maintain functionality.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Search Engine Optimization</h5>
                <p className="text-sm text-base-content/70 mb-3">
                  SEO-friendly URLs often contain keywords that may include special characters, requiring proper URL encoding for web crawlers.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">URL Encoding Standards and Methods</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              There are several standards and methods for URL encoding, each with specific use cases and requirements. Understanding these differences is crucial for proper implementation in web applications.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h5 className="font-medium mb-2">RFC 3986 Standard</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• Defines the official URI syntax</li>
                  <li>• Specifies which characters are reserved</li>
                  <li>• Provides encoding rules for different URI components</li>
                  <li>• Widely adopted by modern web standards</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">JavaScript Methods</h5>
                <ul className="space-y-1 text-sm text-base-content/70">
                  <li>• encodeURI(): Encodes complete URLs</li>
                  <li>• encodeURIComponent(): Encodes URI components</li>
                  <li>• escape(): Legacy method (deprecated)</li>
                  <li>• Different methods for different use cases</li>
                </ul>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Characters That Require URL Encoding</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Reserved Characters</h5>
                <p className="text-sm text-base-content/70">
                  These characters have special meanings in URLs and must be encoded when used as data: ! * ' ( ) ; : @ & = + $ , / ? % # [ ]
                </p>
              </div>
                             <div>
                 <h5 className="font-medium mb-2">Unsafe Characters</h5>
                 <p className="text-sm text-base-content/70">
                   Characters that may cause problems in URLs: space, &lt; &gt; " # % &#123; &#125; | \ ^ ~ [ ] ` (space and control characters)
                 </p>
               </div>
              <div>
                <h5 className="font-medium mb-2">Non-ASCII Characters</h5>
                <p className="text-sm text-base-content/70">
                  Characters outside the ASCII range (0-127) must be encoded, including accented characters, emojis, and characters from other languages.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">URL Encoding Process and Algorithm</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                The URL encoding process follows a specific algorithm to ensure consistency and compatibility across different systems and applications.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Encoding Steps</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Identify characters that need encoding</li>
                    <li>• Convert character to ASCII value</li>
                    <li>• Convert ASCII to hexadecimal</li>
                    <li>• Prepend percent sign (%)</li>
                    <li>• Replace original character</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Decoding Steps</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Find percent-encoded sequences</li>
                    <li>• Extract hexadecimal value</li>
                    <li>• Convert hex to decimal</li>
                    <li>• Convert to ASCII character</li>
                    <li>• Replace encoded sequence</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Common URL Encoding Examples</h4>
            <div className="space-y-3 mb-4">
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full text-sm">
                  <thead>
                    <tr>
                      <th>Character</th>
                      <th>ASCII Value</th>
                      <th>Hex Value</th>
                      <th>Encoded</th>
                      <th>Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-mono">Space</td>
                      <td className="font-mono">32</td>
                      <td className="font-mono">20</td>
                      <td className="font-mono">%20</td>
                      <td>File names, search terms</td>
                    </tr>
                    <tr>
                      <td className="font-mono">!</td>
                      <td className="font-mono">33</td>
                      <td className="font-mono">21</td>
                      <td className="font-mono">%21</td>
                      <td>Exclamation marks</td>
                    </tr>
                    <tr>
                      <td className="font-mono">@</td>
                      <td className="font-mono">64</td>
                      <td className="font-mono">40</td>
                      <td className="font-mono">%40</td>
                      <td>Email addresses</td>
                    </tr>
                    <tr>
                      <td className="font-mono">#</td>
                      <td className="font-mono">35</td>
                      <td className="font-mono">23</td>
                      <td className="font-mono">%23</td>
                      <td>Hash symbols</td>
                    </tr>
                    <tr>
                      <td className="font-mono">$</td>
                      <td className="font-mono">36</td>
                      <td className="font-mono">24</td>
                      <td className="font-mono">%24</td>
                      <td>Currency symbols</td>
                    </tr>
                    <tr>
                      <td className="font-mono">%</td>
                      <td className="font-mono">37</td>
                      <td className="font-mono">25</td>
                      <td className="font-mono">%25</td>
                      <td>Percent signs</td>
                    </tr>
                    <tr>
                      <td className="font-mono">&</td>
                      <td className="font-mono">38</td>
                      <td className="font-mono">26</td>
                      <td className="font-mono">%26</td>
                      <td>Ampersands</td>
                    </tr>
                    <tr>
                      <td className="font-mono">+</td>
                      <td className="font-mono">43</td>
                      <td className="font-mono">2B</td>
                      <td className="font-mono">%2B</td>
                      <td>Plus signs</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">URL Encoding in Different Programming Languages</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Different programming languages provide various methods for URL encoding, each with specific characteristics and use cases.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">JavaScript</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• encodeURI(): Complete URL encoding</li>
                    <li>• encodeURIComponent(): Component encoding</li>
                    <li>• Built-in browser support</li>
                    <li>• Automatic character detection</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Python</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• urllib.parse.quote(): URL encoding</li>
                    <li>• urllib.parse.quote_plus(): Plus encoding</li>
                    <li>• urllib.parse.unquote(): URL decoding</li>
                    <li>• Comprehensive encoding options</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">PHP</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• urlencode(): URL encoding</li>
                    <li>• rawurlencode(): RFC 3986 encoding</li>
                    <li>• urldecode(): URL decoding</li>
                    <li>• Built-in web functions</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Java</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• URLEncoder.encode(): URL encoding</li>
                    <li>• URLDecoder.decode(): URL decoding</li>
                    <li>• java.net package</li>
                    <li>• Standard library support</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Security Considerations in URL Encoding</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                URL encoding plays a crucial role in web security by preventing various types of attacks and ensuring safe data transmission.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Injection Attacks</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Prevents SQL injection</li>
                    <li>• Blocks XSS attacks</li>
                    <li>• Stops command injection</li>
                    <li>• Protects against path traversal</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Data Integrity</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Ensures proper data transmission</li>
                    <li>• Maintains character encoding</li>
                    <li>• Prevents data corruption</li>
                    <li>• Supports internationalization</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">URL Encoding Best Practices</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Following best practices for URL encoding ensures compatibility, security, and proper functionality across different systems and browsers.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Encoding Guidelines</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Always encode user input</li>
                    <li>• Use appropriate encoding method</li>
                    <li>• Handle encoding errors gracefully</li>
                    <li>• Test with various character sets</li>
                    <li>• Consider browser compatibility</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Common Mistakes</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Double encoding</li>
                    <li>• Incomplete encoding</li>
                    <li>• Wrong encoding method</li>
                    <li>• Ignoring encoding errors</li>
                    <li>• Not testing edge cases</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">URL Encoding in Modern Web Development</h4>
            <div className="space-y-3 mb-4">
              <div>
                <h5 className="font-medium mb-2">Single Page Applications (SPAs)</h5>
                <p className="text-sm text-base-content/70">
                  Modern SPAs often require URL encoding for routing parameters, state management, and API calls. Frameworks like React, Vue, and Angular provide built-in utilities for URL encoding and decoding.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">REST APIs</h5>
                <p className="text-sm text-base-content/70">
                  REST APIs heavily rely on URL encoding for query parameters, path variables, and request bodies. Proper encoding ensures API compatibility and prevents parsing errors.
                </p>
              </div>
              <div>
                <h5 className="font-medium mb-2">Progressive Web Apps (PWAs)</h5>
                <p className="text-sm text-base-content/70">
                  PWAs use URL encoding for service worker registration, cache management, and offline functionality. Proper encoding is essential for reliable PWA operation.
                </p>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Internationalization and URL Encoding</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                URL encoding is crucial for supporting international content and multi-language websites, ensuring proper handling of non-ASCII characters.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Unicode Support</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• UTF-8 encoding standard</li>
                    <li>• Multi-byte character support</li>
                    <li>• International domain names</li>
                    <li>• Emoji and symbol support</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Language Considerations</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Right-to-left languages</li>
                    <li>• Asian character sets</li>
                    <li>• Accented characters</li>
                    <li>• Special symbols</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">URL Encoding Tools and Utilities</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Various tools and utilities are available for URL encoding, ranging from online tools to command-line utilities and browser developer tools.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Online Tools</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• URL encoder/decoder websites</li>
                    <li>• Browser-based tools</li>
                    <li>• API testing platforms</li>
                    <li>• Development utilities</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Development Tools</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Browser developer tools</li>
                    <li>• Command-line utilities</li>
                    <li>• IDE plugins</li>
                    <li>• Testing frameworks</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Testing and Validation</h4>
            <div className="space-y-3 mb-4">
              <p className="text-base-content/80 leading-relaxed">
                Proper testing and validation of URL encoding ensures that applications work correctly across different environments and handle edge cases appropriately.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium mb-2">Testing Strategies</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Test with special characters</li>
                    <li>• Validate encoding results</li>
                    <li>• Check browser compatibility</li>
                    <li>• Test error handling</li>
                    <li>• Verify round-trip encoding</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Validation Methods</h5>
                  <ul className="space-y-1 text-sm text-base-content/70">
                    <li>• Regular expression validation</li>
                    <li>• Built-in validation functions</li>
                    <li>• Manual testing procedures</li>
                    <li>• Automated test suites</li>
                    <li>• Cross-browser testing</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">Using Our URL Encoder Tool</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              Our comprehensive URL encoder tool provides a user-friendly interface for encoding and decoding URLs with advanced features and detailed analysis. The tool supports multiple encoding standards, provides real-time analysis of encoding efficiency, and offers visual representations of the encoding process.
            </p>
            <p className="text-base-content/80 leading-relaxed">
              Whether you're a web developer working on API integration, a content creator managing URLs with special characters, or a system administrator troubleshooting URL-related issues, our URL encoder tool provides the functionality and insights you need to handle URL encoding tasks efficiently and accurately. The tool's advanced features help you understand the encoding process and make informed decisions about URL handling in your applications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UrlEncoderAbout;
