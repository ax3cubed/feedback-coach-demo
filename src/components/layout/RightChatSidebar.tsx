"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, ChevronRight, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const PLACEHOLDER_RESPONSES: Record<string, string> = {
  default: "I'm here to help you with your assignment. Ask me anything about the brief, requirements, or how to improve your draft.",
  audit: "I've reviewed your draft. The main areas to improve are your methodology section and ensuring all claims are supported by evidence from the required frameworks.",
  arc: "Based on your ARC score, you have a developing understanding. I'd suggest revisiting the assessment brief and focusing on the evaluation criteria before submitting.",
  checklist: "You're missing a few required items. Make sure you have at least 8 peer-reviewed sources and your bibliography follows APA 7th edition format.",
};

interface RightChatSidebarProps {
  context?: "audit" | "arc" | "checklist" | "default";
  documentTitle?: string;
}

export function RightChatSidebar({
  context = "default",
  documentTitle,
}: RightChatSidebarProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    await new Promise((r) => setTimeout(r, 900 + Math.random() * 600));
    const reply = PLACEHOLDER_RESPONSES[context] ?? PLACEHOLDER_RESPONSES.default;
    setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <aside className="flex flex-col w-[320px] shrink-0 border-l border-border bg-white overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-coach-blue/10 flex items-center justify-center">
            <Sparkles size={11} className="text-coach-blue" />
          </div>
          <span className="text-sm font-semibold text-gray-900">AI Coach</span>
        </div>
        {documentTitle && (
          <div className="flex items-center gap-1 bg-gray-100 rounded-md px-2 py-0.5 max-w-[140px]">
            <span className="text-[10px] text-gray-500 truncate">{documentTitle}</span>
            <X size={10} className="text-gray-400 shrink-0 cursor-pointer hover:text-gray-600" />
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
        {messages.length === 0 && (
          <div className="flex flex-col gap-2 pt-2">
            <p className="text-xs text-text-muted text-center">Ask a question about this context</p>
            <div className="flex flex-col gap-1.5">
              {["What are the key requirements?", "How can I improve my draft?", "What's my weakest area?"].map((q) => (
                <button
                  key={q}
                  onClick={() => { setInput(q); inputRef.current?.focus(); }}
                  className="flex items-center gap-2 text-left text-xs text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-lg px-3 py-2 transition-colors"
                >
                  <ChevronRight size={12} className="text-coach-blue shrink-0" />
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={cn(
              "flex",
              msg.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed",
                msg.role === "user"
                  ? "bg-coach-blue text-white rounded-br-sm"
                  : "bg-gray-100 text-gray-800 rounded-bl-sm"
              )}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-xl rounded-bl-sm px-3 py-2.5 flex gap-1 items-center">
              <span className="typing-dot w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />
              <span className="typing-dot w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />
              <span className="typing-dot w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-3 pb-3 pt-2 border-t border-border">
        <div className="flex items-end gap-2 bg-gray-50 rounded-xl border border-border px-3 py-2">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask this context a question..."
            className="flex-1 resize-none bg-transparent text-xs text-gray-800 placeholder:text-text-muted outline-none max-h-24 leading-relaxed"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim()}
            className="shrink-0 w-6 h-6 rounded-md bg-coach-blue flex items-center justify-center disabled:opacity-30 transition-opacity hover:bg-coach-blue-hover"
          >
            <Send size={11} color="white" />
          </button>
        </div>
        <div className="flex items-center justify-between mt-1.5 px-0.5">
          <span className="text-[10px] text-text-muted">Claude Sonnet</span>
          <span className="text-[10px] text-text-muted">No limit</span>
        </div>
      </div>
    </aside>
  );
}
