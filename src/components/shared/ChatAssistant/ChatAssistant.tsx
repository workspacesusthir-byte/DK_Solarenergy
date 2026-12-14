"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Sun,
  X,
} from "lucide-react";
import { registerGsapPlugins } from "@/lib/gsap";

const chatTopics = [
  {
    id: "services",
    label: "Explore solar options",
    question: "I want to explore solar options.",
    answer:
      "We help Odisha homes and businesses understand rooftop options around their property and power needs.",
    linkLabel: "Explore solar services",
    href: "/services",
  },
  {
    id: "scheme",
    label: "PM Surya Ghar",
    question: "Tell me about PM Surya Ghar.",
    answer:
      "See the official scheme guidance, eligibility checks, and steps for households. Final eligibility is decided by the scheme administrators.",
    linkLabel: "View scheme guidance",
    href: "/government-schemes#pm-surya-ghar",
  },
  {
    id: "process",
    label: "How it works",
    question: "How does getting solar work?",
    answer:
      "Start with a conversation, review the site, plan installation, then get handover and support. Site requirements and timelines vary.",
    linkLabel: "See the four steps",
    href: "/#process",
  },
  {
    id: "contact",
    label: "Talk to the team",
    question: "I would like to talk to your team.",
    answer:
      "Of course. Share a few details in a short enquiry and the DK Solar team can follow up with you.",
    linkLabel: "Start an enquiry",
    href: "/contact#quote",
  },
] as const;

type ChatMessage = {
  id: number;
  role: "assistant" | "visitor";
  text: string;
  href?: string;
  linkLabel?: string;
};

const welcomeMessage: ChatMessage = {
  id: 0,
  role: "assistant",
  text: "Welcome to DK Solar & Energy. Looking for solar guidance in Odisha? Choose a topic and I’ll point you in the right direction.",
};

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const panelRef = useRef<HTMLDivElement>(null);
  const messageListRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const nextMessageId = useRef(1);
  const previousMessageId = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const messageList = messageListRef.current;
    if (messageList) {
      messageList.scrollTo({
        top: messageList.scrollHeight,
        behavior: prefersReducedMotion ? "instant" : "smooth",
      });
    }

    const newestMessage = messages[messages.length - 1];
    if (
      prefersReducedMotion ||
      !newestMessage ||
      newestMessage.id <= previousMessageId.current
    ) {
      if (newestMessage) previousMessageId.current = newestMessage.id;
      return;
    }

    const panel = panelRef.current;
    if (!panel) return;

    const newestBubble = panel.querySelector<HTMLElement>(
      `[data-chat-message="${newestMessage.id}"]`
    );
    if (!newestBubble) return;

    const { gsap } = registerGsapPlugins();
    const context = gsap.context(() => {
      gsap.fromTo(
        newestBubble,
        { autoAlpha: 0, y: 8 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.26,
          ease: "power2.out",
          clearProps: "opacity,visibility,transform",
        }
      );
    }, panel);

    previousMessageId.current = newestMessage.id;
    return () => context.revert();
  }, [isOpen, messages, prefersReducedMotion]);

  const selectTopic = (topic: (typeof chatTopics)[number]) => {
    const question: ChatMessage = {
      id: nextMessageId.current++,
      role: "visitor",
      text: topic.question,
    };
    const answer: ChatMessage = {
      id: nextMessageId.current++,
      role: "assistant",
      text: topic.answer,
      href: topic.href,
      linkLabel: topic.linkLabel,
    };

    setMessages((current) => [...current, question, answer].slice(-21));
  };

  return (
    <div className="chat-assistant fixed right-4 bottom-4 z-[60] sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {isOpen ? (
          <motion.section
            ref={panelRef}
            id="dk-chat-panel"
            role="region"
            aria-label="DK Solar quick-help chat"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="chat-assistant-panel absolute right-0 bottom-[calc(100%+0.75rem)] flex flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-offwhite shadow-[0_1.5rem_5rem_rgba(7,23,17,0.28)]"
          >
            <div className="flex items-center justify-between gap-4 bg-forest-deep px-5 py-4 text-white">
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-solar-yellow text-forest-deep">
                  <Sun className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold">
                    DK Solar guide
                  </p>
                  <p className="mt-0.5 text-xs text-white/65">
                    Quick answers · Helpful links
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solar-yellow"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div
              ref={messageListRef}
              className="chat-assistant-messages flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5"
              role="log"
              aria-live="polite"
              aria-relevant="additions text"
              aria-label="Chat messages"
            >
              {messages.map((message) => {
                const isAssistant = message.role === "assistant";

                return (
                  <div
                    key={message.id}
                    data-chat-message={message.id}
                    className={`flex ${isAssistant ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 ${
                        isAssistant
                          ? "rounded-tl-md border border-charcoal/6 bg-white text-charcoal shadow-sm"
                          : "rounded-tr-md bg-forest text-white"
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.text}</p>
                      {message.href && message.linkLabel ? (
                        <Link
                          href={message.href}
                          onClick={() => setIsOpen(false)}
                          className="group mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-solar-yellow px-4 py-2 text-xs font-semibold text-forest-deep transition-colors hover:bg-solar-yellow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                        >
                          <span>{message.linkLabel}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-charcoal/8 bg-white px-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-5 sm:pb-4">
              <p className="mb-2.5 text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
                Choose a topic
              </p>
              <div className="grid grid-cols-2 gap-2">
                {chatTopics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => selectTopic(topic)}
                    className="group flex min-h-11 items-center justify-between gap-1.5 rounded-xl border border-forest/12 bg-offwhite px-3 py-2 text-left text-xs font-semibold leading-snug text-forest transition-colors hover:border-forest/30 hover:bg-forest/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  >
                    <span>{topic.label}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-forest/55 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="dk-chat-panel"
        aria-label={isOpen ? "Close DK Solar chat" : "Chat with DK Solar"}
        className="group ml-auto inline-flex min-h-14 items-center gap-2.5 rounded-full border border-white/20 bg-forest-deep px-4 text-sm font-semibold text-white shadow-[0_0.75rem_2rem_rgba(7,23,17,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solar-yellow sm:px-5"
      >
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-solar-yellow text-forest-deep transition-transform duration-200 group-hover:scale-105">
          {isOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
        <span>{isOpen ? "Close" : "Ask DK Solar"}</span>
      </button>
    </div>
  );
}
