"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SendMessagePayload, SendMessagePayloadSchema, ChatMessage, UserRole } from "@/lib/schemas";
import { useState, useCallback } from "react";
import { Send, Loader2, BookOpen } from "lucide-react";
import MessageItem from "./MessageItem";
import { EducationalSafetyError, ContentFilterError } from "@/lib/errors";

const MOCK_USER = {
  id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  name: "Emma",
  role: "STUDENT" as UserRole,
  learningLanguage: "spanish" as const
};

const TEACHER_REPLIES: string[] = [
  "¡Muy bien! Keep practicing your Spanish! 🎉",
  "Great effort! Remember to use accent marks. 📝",
  "¡Excelente! Try using a complete sentence next time.",
  "Good job! Can you say that using the past tense? 🤔",
  "¡Fantástico! You're improving every day! 🌟",
  "Nice work! Let's practice vocabulary next. 📚",
  "¡Perfecto! Your pronunciation would be great too! 🗣️",
  "Well done! Who else wants to try? 👋",
  "¡Increíble! You used the subjunctive correctly! 💪",
  "Keep it up! Language learning is a journey. 🚀",
];

export default function ChatRoom({
  onNewMessage,
  onBlockedMessage
}: {
  onNewMessage: (msg: ChatMessage) => void;
  onBlockedMessage?: (userId: string, content: string, reason: string) => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [safetyError, setSafetyError] = useState<string | null>(null);

  const form = useForm<SendMessagePayload>({
    resolver: zodResolver(SendMessagePayloadSchema),
    defaultValues: {
      senderId: MOCK_USER.id,
      content: "",
      language: MOCK_USER.learningLanguage,
    },
  });

  const simulateTeacherReply = useCallback(() => {
    const randomReply = TEACHER_REPLIES[Math.floor(Math.random() * TEACHER_REPLIES.length)] ?? "Great work! Keep learning!";

    const teacherMessage: ChatMessage = {
      id: crypto.randomUUID(),
      sender: {
        id: "b2c3d4e5-f6a7-8901-bcde-f12345678901",
        name: "Señorita Maria",
        role: "TEACHER" as UserRole,
        learningLanguage: "spanish",
      },
      content: randomReply,
      language: "spanish",
      timestamp: new Date(),
      isFlagged: false,
    };

    setTimeout(() => {
      setMessages((prev) => [...prev, teacherMessage]);
    }, 1500);
  }, []);

  const onSubmit = async (data: SendMessagePayload) => {
    setIsSubmitting(true);
    setSafetyError(null);

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.code === "CONTENT_FILTER_VIOLATION") {
          onBlockedMessage?.(data.senderId, data.content, result.error);
          throw new ContentFilterError(result.error);
        }
        throw new EducationalSafetyError(result.error || "Failed to send message", "API_ERROR");
      }

      setMessages((prev) => [...prev, result.data]);
      onNewMessage(result.data);
      form.reset({ ...data, content: "" });

      if (!result.data.isFlagged) {
        simulateTeacherReply();
      }
    } catch (err: unknown) {
      if (err instanceof EducationalSafetyError) {
        setSafetyError(err.message);
      } else {
        setSafetyError("An unexpected error occurred in the classroom chat.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[600px] flex flex-col">
      <div className="border-b px-6 py-4 bg-green-50 rounded-t-2xl">
        <h1 className="text-2xl font-black text-green-600 flex items-center gap-2 tracking-tight">
           <BookOpen size={28} />
           Spanish Level 4 Chat
        </h1>
        <p className="text-sm text-green-800 font-bold mt-1 opacity-80">Safe learning space managed by Señorita Maria</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/50">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-400 font-medium">
            Start the conversation in Spanish! Type carefully!
          </div>
        ) : (
          messages.map((msg) => <MessageItem key={msg.id} message={msg} />)
        )}
      </div>

      <div className="p-4 bg-white border-t rounded-b-2xl">
        {safetyError && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm font-bold border border-red-200">
            Shield Alert: {safetyError}
          </div>
        )}

        <form onSubmit={form.handleSubmit(onSubmit)} className="relative">
          <div className="flex gap-2">
            <input
              {...form.register("content")}
              placeholder="Escribe un mensaje en español..."
              className="flex-1 rounded-xl bg-gray-100 border-2 border-transparent focus:bg-white focus:border-green-500 focus:outline-none transition-all p-3 font-medium text-gray-700"
              autoComplete="off"
              disabled={isSubmitting}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-green-500 hover:bg-green-600 text-white rounded-xl px-6 font-bold flex items-center justify-center transition-colors disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 className="animate-spin" /> : <Send size={20} />}
            </button>
          </div>
          {form.formState.errors.content && (
            <p className="text-red-500 text-sm mt-2 font-bold px-1">
              {form.formState.errors.content.message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
