"use client";

import { useState, useEffect, useRef } from 'react';

// A simple type definition for messages in our log
interface LogMessage {
  type: 'incoming' | 'outgoing' | 'system' | 'error';
  data: string;
  timestamp: string;
}

// A map for connection status colors and text
const STATUS_MAP = {
  Connecting: { text: 'Connecting...', color: 'text-warning', bg: 'bg-yellow-500/20', dot: 'bg-warning' },
  Connected: { text: 'Connected', color: 'text-success', bg: 'bg-green-500/20', dot: 'bg-success' },
  Disconnected: { text: 'Disconnected', color: 'text-base-content/70', bg: 'bg-gray-500/20', dot: 'bg-gray-500' },
  Error: { text: 'Error', color: 'text-error', bg: 'bg-red-500/20', dot: 'bg-error' },
};

export default function WebSocketTool() {
  const [url, setUrl] = useState<string>('wss://echo.websocket.events');
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [messages, setMessages] = useState<LogMessage[]>([]);
  const [messageToSend, setMessageToSend] = useState<string>('');
  const [connectionStatus, setConnectionStatus] = useState<'Connecting' | 'Connected' | 'Disconnected' | 'Error'>('Disconnected');
  const [errorDetails, setErrorDetails] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [autoScroll, setAutoScroll] = useState<boolean>(true);
  
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Helper function to add a message to the log
  const addLogMessage = (type: LogMessage['type'], data: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setMessages(prev => [...prev, { type, data, timestamp }]);
  };

  // Effect to handle autoscrolling the log
  useEffect(() => {
    if (autoScroll && logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [messages, autoScroll]);

  // Effect for component cleanup
  useEffect(() => {
    // This function will be returned and run when the component unmounts
    return () => {
      if (socket) {
        addLogMessage('system', 'Component unmounted. Closing connection.');
        socket.close();
      }
    };
  }, [socket]);
  
  const handleConnect = () => {
    if (!url || !url.startsWith('ws://') && !url.startsWith('wss://')) {
      setErrorDetails('Invalid WebSocket URL. It must start with ws:// or wss://');
      setConnectionStatus('Error');
      return;
    }

    // Clear previous state
    setMessages([]);
    setErrorDetails('');
    setConnectionStatus('Connecting');
    addLogMessage('system', `Attempting to connect to ${url}...`);

    try {
      const newSocket = new WebSocket(url);

      newSocket.onopen = () => {
        setSocket(newSocket);
        setConnectionStatus('Connected');
        addLogMessage('system', 'Connection established successfully.');
      };

      newSocket.onmessage = (event) => {
        addLogMessage('incoming', event.data);
      };

      newSocket.onclose = (event) => {
        setSocket(null);
        if (event.wasClean) {
          setConnectionStatus('Disconnected');
          addLogMessage('system', `Connection closed cleanly. Code: ${event.code}, Reason: ${event.reason || 'No reason given'}`);
        } else {
          setConnectionStatus('Error');
          setErrorDetails(`Connection died unexpectedly. Code: ${event.code}`);
          addLogMessage('error', `Connection died unexpectedly. Code: ${event.code}`);
        }
      };

      newSocket.onerror = (event) => {
        setConnectionStatus('Error');
        const errorMessage = 'A WebSocket error occurred. Check the browser console for more details.';
        setErrorDetails(errorMessage);
        addLogMessage('error', errorMessage);
        // The onclose event will usually fire immediately after onerror.
      };
    } catch (err) {
      setConnectionStatus('Error');
      const errorMessage = (err instanceof Error) ? err.message : 'An unknown error occurred during connection attempt.';
      setErrorDetails(errorMessage);
      addLogMessage('error', `Failed to create WebSocket: ${errorMessage}`);
    }
  };

  const handleDisconnect = () => {
    if (socket) {
      addLogMessage('system', 'User initiated disconnect.');
      socket.close(1000, 'User disconnected'); // 1000 is a normal closure
    }
  };

  const handleSendMessage = () => {
    if (socket && socket.readyState === WebSocket.OPEN && messageToSend) {
      socket.send(messageToSend);
      addLogMessage('outgoing', messageToSend);
      setMessageToSend('');
    }
  };

  const handleClearLog = () => {
    setMessages([]);
  };

  const copyLogToClipboard = () => {
    const logText = messages.map(msg => `[${msg.timestamp}] [${msg.type.toUpperCase()}] ${msg.data}`).join('\n');
    navigator.clipboard.writeText(logText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  
  // Try to pretty-print JSON, otherwise return as is
  const formatMessageData = (data: string) => {
    try {
      const parsed = JSON.parse(data);
      return JSON.stringify(parsed, null, 2);
    } catch (e) {
      return data;
    }
  };

  const isConnected = connectionStatus === 'Connected';

  return (
    <div className="space-y-4 w-full">
      {/* Connection Setup Row */}
      <div className="card bg-base-100">
        <div className="card-body">
          <h2 className="card-title">Connection Setup</h2>
          
          <div className="flex flex-col lg:flex-row gap-4 items-start">
            {/* WebSocket URL Input */}
            <div className="form-control flex-1">
              <label className="label">
                <span className="label-text font-medium">WebSocket URL</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="e.g., wss://echo.websocket.events"
                className={`input input-bordered w-full ${connectionStatus !== 'Disconnected' ? 'input-disabled' : ''}`}
                disabled={connectionStatus !== 'Disconnected'}
              />
              <div className="mt-2 text-sm text-base-content/50">
                The address of the WebSocket server you want to connect to.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="card-actions">
              {isConnected ? (
                <button onClick={handleDisconnect} className="btn btn-error">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.36 6.64a9 9 0 11-12.73 0M12 2v10" /></svg>
                  Disconnect
                </button>
              ) : (
                <button 
                  onClick={handleConnect} 
                  className={`btn btn-primary ${connectionStatus === 'Connecting' ? 'loading' : ''}`}
                  disabled={connectionStatus === 'Connecting'}
                >
                  {connectionStatus !== 'Connecting' && <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>}
                  {connectionStatus === 'Connecting' ? 'Connecting...' : 'Connect'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Status Card */}
      <div className={`card ${STATUS_MAP[connectionStatus].bg} shadow-xs`}>
        <div className="card-body p-4">
          <div className="flex items-center gap-4">
            <span className={`w-3 h-3 rounded-full ${STATUS_MAP[connectionStatus].dot}`}></span>
            <div className="flex-grow">
              <h3 className={`font-bold ${STATUS_MAP[connectionStatus].color}`}>
                Status: {STATUS_MAP[connectionStatus].text}
              </h3>
              {errorDetails && connectionStatus === 'Error' && (
                <p className="text-sm text-error font-medium">{errorDetails}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Message Composer - Only show when connected */}
      {isConnected && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body p-4 space-y-2">
            <h3 className="card-title text-base">Send Message</h3>
            <textarea
              value={messageToSend}
              onChange={(e) => setMessageToSend(e.target.value)}
              placeholder="Type your message here... (JSON, Text, etc.)"
              className="textarea textarea-bordered w-full h-24"
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }}
            />
            <div className="card-actions justify-end">
               <p className="text-xs text-base-content/60 mr-auto">Press Enter to send, Shift+Enter for new line.</p>
              <button onClick={handleSendMessage} className="btn btn-primary btn-sm" disabled={!messageToSend}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Message Log */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body p-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="card-title text-base">Message Log</h3>
            <div className="flex items-center gap-2">
               <div className="form-control">
                <label className="cursor-pointer label p-0 gap-2">
                  <span className="label-text text-xs">Auto-scroll</span> 
                  <input type="checkbox" className="toggle toggle-xs" checked={autoScroll} onChange={() => setAutoScroll(!autoScroll)} />
                </label>
              </div>
              <button onClick={copyLogToClipboard} disabled={messages.length === 0} className="btn btn-ghost btn-xs">
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <button onClick={handleClearLog} disabled={messages.length === 0} className="btn btn-ghost btn-xs text-error">
                Clear
              </button>
            </div>
          </div>

          <div ref={logContainerRef} className="bg-base-200 rounded-md p-3 h-80 overflow-y-auto font-mono text-xs">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full text-base-content/50">
                {connectionStatus === 'Disconnected' ? 'Connect to a server to see messages.' : 'Waiting for messages...'}
              </div>
            ) : (
              messages.map((msg, index) => (
                <div key={index} className="mb-2 last:mb-0">
                  <div className="flex justify-between items-center text-base-content/60">
                    <span>
                       {msg.type === 'incoming' && <span className="text-info font-bold">INCOMING ↓</span>}
                       {msg.type === 'outgoing' && <span className="text-accent font-bold">OUTGOING ↑</span>}
                       {msg.type === 'system' && <span className="text-warning font-bold">SYSTEM ⚙</span>}
                       {msg.type === 'error' && <span className="text-error font-bold">ERROR ✖</span>}
                    </span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <pre className="bg-base-100 p-2 rounded whitespace-pre-wrap break-all">{formatMessageData(msg.data)}</pre>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}