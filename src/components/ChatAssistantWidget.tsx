import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageSquareText, Send, X } from 'lucide-react';
import { CHAT_SUGGESTED_QUESTIONS } from '../config/academy';
import { askAcademyAssistant } from '../services/faqAssistant';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  suggestDemoBooking?: boolean;
}

interface ChatAssistantWidgetProps {
  onBookDemo: () => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'assistant',
  text: 'Welcome to Sharma SSC Academy. I am a demo FAQ assistant built using the information shown on this website. Choose a suggested question below or type your own.',
};

export function ChatAssistantWidget({ onBookDemo }: ChatAssistantWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen, messages.length, isTyping]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const reply = await askAcademyAssistant(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          sender: 'assistant',
          text: reply.text,
          suggestDemoBooking: reply.suggestDemoBooking,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'assistant',
          text: 'Sorry, I could not generate a response just now. Please try again or use the Student Enquiry Form.',
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendQuestion(input);
  };

  const handleBookFromChat = () => {
    setIsOpen(false);
    onBookDemo();
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6">
      {isOpen && (
        <section
          aria-label="Demo FAQ Assistant"
          className="animate-panel-enter mb-3 flex h-[min(500px,calc(100vh-110px))] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-[#E5E8ED] bg-white shadow-[0_18px_42px_rgba(20,43,75,0.18)]"
        >
          <header className="flex items-start justify-between gap-3 bg-[#142B4B] px-4 py-3.5 text-white">
            <div className="min-w-0">
              <h3 className="font-display text-[15px] font-bold leading-snug text-white">
                Demo FAQ Assistant
              </h3>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-300">
                Sample info only · Ready for backend / n8n integration
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close FAQ assistant"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C28] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#FAFAF7] p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-lg px-3.5 py-2.5 text-[13px] leading-[1.55] ${
                    msg.sender === 'user'
                      ? 'bg-[#142B4B] text-white'
                      : 'border border-[#E5E8ED] bg-white text-[#202938]'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.suggestDemoBooking && (
                  <button
                    type="button"
                    onClick={handleBookFromChat}
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] transition-colors hover:text-[#142B4B] cursor-pointer"
                  >
                    <span>Book a Free Demo</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start">
                <div className="rounded-lg border border-[#E5E8ED] bg-white px-3.5 py-2 text-xs text-[#687386]">
                  Checking academy FAQ...
                </div>
              </div>
            )}

            <div className="pt-2">
              <p className="mb-2 text-[11px] font-medium text-[#687386]">
                Suggested questions
              </p>
              <div className="flex flex-wrap gap-1.5">
                {CHAT_SUGGESTED_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={isTyping}
                    onClick={() => void sendQuestion(question)}
                    className="rounded-md border border-[#E5E8ED] bg-white px-2.5 py-1.5 text-left text-xs font-medium text-[#142B4B] transition-colors hover:border-[#F28C28] hover:bg-[#F28C28]/10 disabled:opacity-60 cursor-pointer"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#E5E8ED] bg-white p-3"
          >
            <label htmlFor="faq-assistant-input" className="sr-only">
              Ask a question about courses, fees, or demo classes
            </label>
            <input
              ref={inputRef}
              id="faq-assistant-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about fees, timings, demo..."
              className="min-h-[40px] flex-1 rounded-md border border-[#E5E8ED] bg-[#FAFAF7] px-3 text-sm text-[#202938] placeholder:text-[#687386]/80 focus:border-[#142B4B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#142B4B]/15"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#F28C28] text-[#142B4B] transition-colors hover:bg-[#D97714] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Demo FAQ Assistant' : 'Open Demo FAQ Assistant'}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#142B4B] px-4 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(20,43,75,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#203F65] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C28] cursor-pointer"
      >
        {isOpen ? (
          <X className="h-5 w-5 shrink-0 text-[#F28C28]" aria-hidden="true" />
        ) : (
          <MessageSquareText className="h-5 w-5 shrink-0 text-[#F28C28]" aria-hidden="true" />
        )}
        <span className="hidden sm:inline whitespace-nowrap">
          {isOpen ? 'Close' : 'Demo FAQ'}
        </span>
      </button>
    </div>
  );
}
