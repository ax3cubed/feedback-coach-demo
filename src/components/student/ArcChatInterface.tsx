"use client";

import { useState, useRef, useEffect } from "react";
import { ArcQuestion, scoreThresholds } from "@/lib/mock-data/arc";
import Button from "@/components/ui/Button";

interface Message {
  id: number;
  role: "ai" | "student";
  content: string;
}

interface ArcChatInterfaceProps {
  questions: ArcQuestion[];
}

export default function ArcChatInterface({ questions }: ArcChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "ai",
      content: `Hi! I'm your Feedback Coach. I'll ask you ${questions.length} quick questions to help you check how ready you are for this assessment. Take your time — there are no wrong answers here. Ready? Let's go!`,
    },
    { id: 1, role: "ai", content: questions[0].question },
  ]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  function advance(skipped: boolean) {
    const newAnswered = skipped ? answeredCount : answeredCount + 1;
    setAnsweredCount(newAnswered);
    const next = currentQuestion + 1;

    if (next >= questions.length) {
      const score = Math.round((newAnswered / questions.length) * 100);
      setFinalScore(score);
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setQuizComplete(true);
      }, 800);
      return;
    }

    setCurrentQuestion(next);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), role: "ai", content: questions[next].question },
      ]);
      inputRef.current?.focus();
    }, 700);
  }

  function handleSubmit() {
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { id: Date.now(), role: "student", content: trimmed }]);
    setInput("");
    advance(false);
  }

  function handleSkip() {
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: "student", content: "(Skipped)" },
    ]);
    advance(true);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  const scoreColor =
    finalScore >= scoreThresholds.high
      ? "text-coach-green"
      : finalScore >= scoreThresholds.low
      ? "text-coach-amber"
      : "text-coach-red";

  const scoreLabel =
    finalScore >= scoreThresholds.high
      ? "Strong Readiness"
      : finalScore >= scoreThresholds.low
      ? "Developing Readiness"
      : "Needs Preparation";

  const scoreBg =
    finalScore >= scoreThresholds.high
      ? "bg-coach-green-light border-coach-green"
      : finalScore >= scoreThresholds.low
      ? "bg-coach-amber-light border-coach-amber"
      : "bg-coach-red-light border-coach-red";

  return (
    <div className="flex flex-col h-[600px] bg-surface-elevated border border-border rounded-xl overflow-hidden">
      {/* Progress bar */}
      <div className="px-4 py-3 border-b border-border bg-gray-50 flex items-center justify-between">
        <span className="text-sm text-text-secondary font-medium">
          Question {Math.min(currentQuestion + 1, questions.length)} of {questions.length}
        </span>
        <div className="flex gap-1.5">
          {questions.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 w-8 rounded-full transition-colors ${
                i < currentQuestion || quizComplete
                  ? "bg-coach-blue"
                  : i === currentQuestion
                  ? "bg-coach-blue-light"
                  : "bg-gray-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex fade-in ${msg.role === "student" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "ai" && (
              <div className="w-7 h-7 rounded-full bg-coach-blue flex items-center justify-center shrink-0 mr-2 mt-0.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="M12 2a10 10 0 110 20A10 10 0 0112 2z" />
                  <path d="M12 8v4l3 3" />
                </svg>
              </div>
            )}
            <div
              className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                msg.role === "ai"
                  ? "bg-gray-100 text-gray-800 rounded-tl-sm"
                  : msg.content === "(Skipped)"
                  ? "bg-gray-200 text-gray-500 italic rounded-tr-sm"
                  : "bg-coach-blue text-white rounded-tr-sm"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isTyping && !quizComplete && (
          <div className="flex items-end gap-2 fade-in">
            <div className="w-7 h-7 rounded-full bg-coach-blue flex items-center justify-center shrink-0">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M12 2a10 10 0 110 20A10 10 0 0112 2z" />
              </svg>
            </div>
            <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1">
              <div className="typing-dot w-2 h-2 rounded-full bg-gray-400" />
              <div className="typing-dot w-2 h-2 rounded-full bg-gray-400" />
              <div className="typing-dot w-2 h-2 rounded-full bg-gray-400" />
            </div>
          </div>
        )}

        {quizComplete && (
          <div className={`border rounded-xl p-5 fade-in ${scoreBg}`}>
            <div className="text-center">
              <p className="text-sm text-gray-600 font-medium mb-1">Your Readiness Score</p>
              <p className={`text-5xl font-bold ${scoreColor}`}>{finalScore}%</p>
              <p className={`text-base font-semibold mt-1 ${scoreColor}`}>{scoreLabel}</p>
              <p className="text-sm text-gray-600 mt-3 max-w-xs mx-auto">
                {finalScore >= scoreThresholds.high
                  ? "Great work! You have a strong grasp of the assessment requirements. Head to the checklist to confirm all submission criteria are met."
                  : finalScore >= scoreThresholds.low
                  ? "You're on the right track but there are some areas to clarify. Review the assignment brief and visit the checklist before uploading your draft."
                  : "It looks like you may need to revisit the assignment brief before starting your essay. Speak to your tutor if you have questions."}
              </p>
              <div className="flex gap-3 justify-center mt-4">
                <Button variant="primary" href="/student/checklist">Go to Checklist</Button>
                <Button variant="outline" href="/student">Back to Dashboard</Button>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      {!quizComplete && !isTyping && (
        <div className="px-4 py-3 border-t border-border bg-gray-50 flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your answer…"
            className="flex-1 px-4 py-2 rounded-lg border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-coach-blue/30 focus:border-coach-blue"
          />
          <Button variant="primary" onClick={handleSubmit} disabled={!input.trim()}>
            Send
          </Button>
          <Button variant="ghost" onClick={handleSkip}>
            Skip
          </Button>
        </div>
      )}
    </div>
  );
}
