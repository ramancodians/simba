import { useState } from "react";
import Layout from "../components/Layout";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        text: inputMessage,
        sender: "user",
        timestamp: new Date(),
      };

      setMessages([...messages, newMessage]);
      setInputMessage("");

      // Simulate bot response
      setTimeout(() => {
        const botResponse: Message = {
          id: messages.length + 2,
          text: "Thanks for your message! This is the Roar Chat interface.",
          sender: "bot",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botResponse]);
      }, 1000);
    }
  };

  return (
    <Layout>
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-base-content">Roar Chat</h1>
            <p className="text-base-content/70 mt-1">
              AI-powered conversations
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn btn-outline btn-sm">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              Clear Chat
            </button>
          </div>
        </div>

        {/* Chat Container */}
        <div className="flex-1 bg-base-100 rounded-lg shadow-sm border border-base-200 flex flex-col">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6">
            {messages.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center max-w-md">
                  <div className="text-6xl mb-4">💬</div>
                  <h3 className="text-xl font-semibold text-base-content mb-2">
                    Start a conversation
                  </h3>
                  <p className="text-base-content/60 mb-6">
                    Send a message to begin chatting with our AI assistant. Ask
                    questions, get help, or just have a conversation.
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() =>
                        setInputMessage("Hello! How can you help me today?")
                      }
                    >
                      👋 Say hello
                    </button>
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => setInputMessage("What can you do?")}
                    >
                      ❓ Ask about features
                    </button>
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => setInputMessage("Tell me a joke")}
                    >
                      😄 Tell me a joke
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div className="flex items-start gap-3 max-w-[80%]">
                      {message.sender === "bot" && (
                        <div className="avatar placeholder">
                          <div className="bg-primary text-primary-content rounded-full w-8 h-8">
                            <span className="text-xs">🤖</span>
                          </div>
                        </div>
                      )}

                      <div
                        className={`px-4 py-3 rounded-2xl ${
                          message.sender === "user"
                            ? "bg-primary text-primary-content rounded-br-md"
                            : "bg-base-200 text-base-content rounded-bl-md"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">
                          {message.text}
                        </p>
                        <p className="text-xs opacity-70 mt-2">
                          {message.timestamp.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>

                      {message.sender === "user" && (
                        <div className="avatar placeholder">
                          <div className="bg-neutral text-neutral-content rounded-full w-8 h-8">
                            <span className="text-xs">👤</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t border-base-200 p-4">
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Type your message... (Press Enter to send, Shift+Enter for new line)"
                  className="textarea textarea-bordered w-full resize-none focus:textarea-primary min-h-10 max-h-32"
                  rows={1}
                />
              </div>
              <button
                type="button"
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                className="btn btn-primary btn-circle"
                title="Send message"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-base-content/50">
              <span>AI-powered chat assistant</span>
              <span>{inputMessage.length}/1000</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Chat;
