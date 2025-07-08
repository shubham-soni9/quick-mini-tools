export const webSocketToolFAQs = [
    // --- Basic Usage ---
    {
      question: "What is WebSocketTool?",
      answer: "WebSocketTool is a client application that helps you connect to, test, and debug your WebSocket servers. It allows you to establish a connection, send and receive messages, and inspect the real-time data flow in a user-friendly interface."
    },
    {
      question: "How do I connect to a WebSocket server?",
      answer: "Enter your WebSocket server's URL (e.g., `ws://echo.websocket.events` or `wss://your-secure-server.com`) into the main input field and click the 'Connect' button. The connection status will update to show if it was successful."
    },
    {
      question: "How can I send a message?",
      answer: "Once connected, type your message into the 'Message' payload area and click 'Send'. The message will be sent to the server, and a log of the sent message will appear in the message history panel."
    },
    {
      question: "How do I view the history of sent and received messages?",
      answer: "All incoming and outgoing messages are logged in the 'Messages' panel. Each entry is typically timestamped and marked as 'Sent' or 'Received' to help you track the entire conversation."
    },
    {
      question: "How do I disconnect from the server?",
      answer: "When connected, the 'Connect' button will typically change to 'Disconnect'. Click it to gracefully close the WebSocket connection. The status will update to 'Disconnected'."
    },
    {
      question: "How do I clear the message log?",
      answer: "To clear the message history, look for a 'Clear Log' or trash can icon near the message panel. This removes all logged messages from the view, giving you a clean slate for new tests."
    },
    {
      question: "Does the tool automatically format JSON messages?",
      answer: "Yes, WebSocketTool typically auto-detects and pretty-prints JSON payloads in the message log. This makes it much easier to read, understand, and debug complex JSON structures."
    },
  
    // --- Configuration & Parameters ---
    {
      question: "What is the difference between `ws://` and `wss://`?",
      answer: "`ws://` is for unencrypted WebSocket connections. `wss://` (WebSocket Secure) is an encrypted connection over TLS/SSL, providing security. Always use `wss://` for production and sensitive applications."
    },
    {
      question: "How do I send custom headers with the connection request?",
      answer: "Most tools have a 'Headers' tab or section. Here you can add key-value pairs (e.g., `Authorization` : `Bearer <token>`) that will be sent during the initial HTTP upgrade request to establish the WebSocket connection."
    },
    {
      question: "Can I add query parameters to the URL?",
      answer: "Yes, you can add query parameters directly to the WebSocket URL, just like with HTTP. For example: `wss://your-server.com/socket?userId=123&session=abc`."
    },
    {
      question: "What are WebSocket sub-protocols and how do I use them?",
      answer: "Sub-protocols let the client and server agree on a specific message format or convention. You can specify one or more comma-separated sub-protocols (e.g., `graphql-ws`, `json`) in the 'Protocols' input field before connecting."
    },
    {
      question: "How do I save my connection settings for later use?",
      answer: "WebSocketTool usually allows you to save connection configurations, including the URL, headers, and protocols. Look for a 'Save', 'Favorites', or 'Collections' feature to store and quickly access your frequently used setups."
    },
    {
      question: "Can I view the raw message data?",
      answer: "Yes, there is often a toggle or tab to switch between a 'Pretty' formatted view and a 'Raw' text view for each message. This is useful for inspecting exact formatting and whitespace."
    },
    {
      question: "How do I search or filter the message log?",
      answer: "A search bar is typically available above the message panel. You can use it to filter messages based on their content, helping you find specific events in a long conversation log."
    },
  
    // --- Troubleshooting & Errors ---
    {
      question: "I'm getting a connection error. What should I do?",
      answer: "First, double-check the WebSocket URL. Then, open your browser's developer console (F12) and look at the 'Console' and 'Network' tabs for detailed error messages, which can help diagnose CORS, certificate, or network issues."
    },
    {
      question: "What does 'Error during WebSocket handshake: Unexpected response code: 403' mean?",
      answer: "A 403 Forbidden error usually means your request was rejected by the server due to authentication or authorization failure. Check that your custom headers (like an `Authorization` token) are correct and valid."
    },
    {
      question: "My `wss://` connection is failing. What could be wrong?",
      answer: "This is often due to an invalid or self-signed SSL certificate on the server. Browsers will reject the secure connection. Ensure the server has a valid certificate from a trusted authority."
    },
    {
      question: "What is a CORS (Cross-Origin Resource Sharing) error?",
      answer: "If you're running the tool from a browser, the server must be configured to accept WebSocket connections from the tool's origin. A CORS error means the server's `Access-Control-Allow-Origin` policy is blocking the request."
    },
    {
      question: "The connection closes immediately with code 1006. Why?",
      answer: "Close code 1006 indicates an abnormal closure where the connection was dropped without a proper closing handshake (e.g., network loss, server crash). It's a sign that something went wrong unexpectedly."
    },
    {
      question: "My messages aren't being received by the server. What should I check?",
      answer: "Verify that you are still connected. Check the message log to confirm the tool shows the message as 'Sent'. If it is, the issue is likely on the server-side; check server logs for errors."
    },
    {
      question: "Is there an auto-reconnect feature?",
      answer: "Many WebSocket clients offer an auto-reconnect option. If enabled, the tool will automatically try to re-establish a connection if it is unexpectedly dropped, which is useful for testing resilience."
    },
    
    // --- Advanced Features ---
    {
      question: "Can I send binary data?",
      answer: "Advanced WebSocket tools support sending binary data. This is usually handled via an option to switch the message type from Text to Binary, or by allowing you to upload a file to be sent as a Blob or ArrayBuffer."
    },
    {
      question: "Does the tool support testing for ping/pong heartbeats?",
      answer: "While the tool may not actively send pings, it will log any ping or pong control frames it receives from the server. This helps you verify that the server's keep-alive mechanism is working."
    },
    {
      question: "How can I automate sending messages?",
      answer: "Some tools include a feature to send messages on a timer (e.g., send a message every 5 seconds). This is useful for load testing or simulating continuous data streams."
    },
    {
      question: "Does it support GraphQL over WebSockets?",
      answer: "Yes, you can test GraphQL subscriptions by specifying the correct sub-protocol (e.g., `graphql-ws` or `subscriptions-transport-ws`) and sending JSON messages formatted according to the GraphQL-over-WebSocket protocol."
    },
    {
      question: "Can I test STOMP over WebSockets?",
      answer: "Yes. Connect to your STOMP broker's WebSocket endpoint. After connecting, you will need to send STOMP frames (like `CONNECT`, `SUBSCRIBE`, `SEND`) as plain text messages in the payload area."
    },
    {
      question: "Is it possible to measure message latency?",
      answer: "The tool timestamps all sent and received messages. You can manually calculate latency by comparing the timestamp of a sent message to the timestamp of its corresponding reply from the server."
    },
    {
      question: "Can I create and manage different workspaces?",
      answer: "Yes, many advanced tools support workspaces to help you organize your work. You can create separate workspaces for different projects, each with its own history, collections, and environment settings."
    },
    {
      question: "How do I export the message log?",
      answer: "Look for an 'Export' or 'Save Log' button. This feature allows you to save the entire message conversation to a text or JSON file for documentation, bug reports, or further analysis."
    },
    {
      question: "Are there keyboard shortcuts for common actions?",
      answer: "Yes, efficient tools provide keyboard shortcuts for actions like connecting/disconnecting, sending messages, clearing the log, and searching. Check the tool's documentation or help menu for a list."
    },
    {
      question: "Can I customize the layout of the tool?",
      answer: "Some tools offer customizable layouts, allowing you to resize or rearrange panels (like the message log, composer, and connection settings) to best fit your screen and workflow."
    },
    {
      question: "Does the tool support message compression (permessage-deflate)?",
      answer: "This is an advanced feature. While the compression happens transparently at the protocol level, a good tool might indicate in the connection details whether the `permessage-deflate` extension was successfully negotiated."
    },
    
    // --- Concepts & Comparisons ---
    {
      question: "What is the WebSocket handshake?",
      answer: "It's the initial process where the client sends a standard HTTP GET request with an `Upgrade: websocket` header. If the server agrees, it responds with a 101 Switching Protocols status, and the connection is upgraded from HTTP to WebSocket."
    },
    {
      question: "When should I use WebSockets instead of HTTP Long Polling?",
      answer: "Use WebSockets for true, low-latency, bidirectional communication, like in chat apps or live trading platforms. Long polling is less efficient and has higher latency, as it relies on a cycle of request-response-timeout."
    },
    {
      question: "How are WebSockets different from Server-Sent Events (SSE)?",
      answer: "WebSockets are fully bidirectional (client-to-server and server-to-client). SSE is unidirectional (server-to-client only) and runs over standard HTTP, making it simpler for use cases like live news feeds or status updates."
    },
    {
      question: "Is this tool a replacement for Postman or Insomnia?",
      answer: "Not entirely. While Postman and Insomnia have added WebSocket support, this tool is specialized for WebSockets and often provides a more focused and detailed interface for debugging real-time, stateful connections."
    },
    {
      question: "What's the difference between a WebSocket client and a server?",
      answer: "The client (this tool) initiates the connection to a server. The server listens for incoming connections and manages the communication logic. You use this tool to act as a client to test your WebSocket server."
    },
    {
      question: "What are the common use cases for WebSockets?",
      answer: "Common uses include real-time chat applications, multiplayer online games, live sports tickers, financial data streaming, collaborative editing tools (like Google Docs), and real-time monitoring dashboards."
    },
    {
      question: "Are there any limitations to WebSockets?",
      answer: "WebSockets can sometimes be blocked by corporate firewalls or proxies that don't support the protocol. They also maintain a persistent connection, which consumes more server resources per client than stateless HTTP."
    },
    
    // --- Security ---
    {
      question: "How do I use an authentication token (like JWT)?",
      answer: "The most common method is to send the token in an `Authorization: Bearer <your_jwt_token>` header during the initial connection handshake. The server can then validate the token before upgrading the connection."
    },
    {
      question: "Is my data secure when using this tool?",
      answer: "Your data is secure if you connect using the `wss://` protocol, which encrypts the entire connection. The tool itself runs on your local machine, but be cautious with online versions if you're handling sensitive data."
    },
    {
      question: "How does the tool store my sensitive data (like tokens)?",
      answer: "Local desktop tools typically store history and collections on your machine's file system. Be aware that this data might be stored in plain text, so manage saved connections with sensitive tokens carefully."
    },
    {
      question: "What is Cross-Site WebSocket Hijacking (CSWSH)?",
      answer: "It's an attack where a malicious website opens a WebSocket connection to a legitimate server on behalf of a user. Servers can prevent this by validating the `Origin` header of the incoming connection request."
    },
    {
      question: "Can I test how my server handles unauthenticated requests?",
      answer: "Yes. Simply try to connect to an authenticated endpoint without providing the correct headers (e.g., no `Authorization` header). The server should properly reject the connection with a 401 or 403 error."
    },
  
    // --- Workflow & Collaboration ---
    {
      question: "How can I share a connection setup with my team?",
      answer: "Advanced tools allow you to export a collection or generate a shareable link. This link pre-fills the connection details (URL, headers) for your teammate, speeding up collaboration and bug reproduction."
    },
    {
      question: "Can I organize my saved requests into collections?",
      answer: "Yes, similar to API tools like Postman, you can group related WebSocket connection configurations into 'collections' or 'folders'. This is essential for managing tests for multiple services or environments."
    },
    {
      question: "Is there a CLI (Command Line Interface) for this tool?",
      answer: "Some WebSocket testing utilities have a corresponding CLI version. This is extremely useful for integrating WebSocket tests into automated CI/CD pipelines."
    },
    {
      question: "How do I document my WebSocket API using this tool?",
      answer: "You can use the tool to create a collection of saved requests representing different API events. Exporting this collection, along with the message logs from sample interactions, can serve as practical API documentation."
    },
    {
      question: "Can I switch between different environments (e.g., staging, prod)?",
      answer: "Yes, good tools support environment variables. You can define variables like `{{host}}` and `{{auth_token}}` for each environment and the tool will substitute them in your connection URL and headers."
    },
  
    // --- Miscellaneous ---
    {
      question: "How does the tool handle very large messages?",
      answer: "The tool should be able to handle large messages, but performance may degrade. It might truncate the preview in the log for readability, while allowing you to view or download the full message payload."
    },
    {
      question: "Can I use this tool on a mobile device?",
      answer: "While most dedicated WebSocket tools are desktop or web applications, you can use browser-based versions on a mobile device, though the user experience might be suboptimal for complex debugging."
    },
    {
      question: "Does the tool receive updates?",
      answer: "Yes, actively maintained tools receive regular updates that add new features, support new WebSocket standards, and fix bugs. Check the 'About' or 'Settings' section for version information and update notifications."
    },
    {
      question: "What information is shown in the connection details?",
      answer: "Typically, this includes the final URL, the server-selected sub-protocol (if any), the response headers from the handshake, and the connection duration."
    },
    {
      question: "Can I send a message upon connection automatically?",
      answer: "Some advanced tools allow you to configure a message that is sent automatically as soon as the WebSocket connection is successfully established. This is useful for initialization or authentication messages."
    },
    {
      question: "How can I provide feedback or report a bug for the tool?",
      answer: "Look for a 'Feedback', 'Support', or 'GitHub' link within the tool's interface. This is the best way to communicate with the developers to suggest improvements or report issues."
    },
    {
      question: "Can I have multiple WebSocket connections open at once?",
      answer: "Yes, most modern tools support a tabbed interface, allowing you to open and manage multiple, independent WebSocket connections simultaneously."
    },
    {
      question: "How do I interpret the WebSocket close codes?",
      answer: "Close codes are numbers that explain why a connection was terminated. For example, `1000` is a normal closure, `1001` means an endpoint is going away, and `1009` means a message was too big. The tool may provide a brief explanation for common codes."
    }
  ];