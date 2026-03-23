"use client";

import { MessageItemProps } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AlertTriangle, UserCircle } from "lucide-react";

export default function MessageItem<T extends MessageItemProps>({ message }: { message: T }) {
  const isStudent = message.sender.role === "STUDENT";

  return (
    <div
      className={cn(
        "flex w-full mb-4",
        isStudent ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[70%] rounded-2xl p-4 flex flex-col gap-2 shadow-sm",
          isStudent ? "bg-blue-500 text-white rounded-tr-none" : "bg-gray-100 text-gray-900 rounded-tl-none",
          message.isFlagged && "border-2 border-red-500 relative"
        )}
      >
        <div className="flex items-center gap-2 text-sm opacity-80 font-medium">
          <UserCircle size={16} />
          <span>{message.sender.name} ({message.sender.learningLanguage})</span>
          {message.isFlagged && (
            <span className="text-red-200 flex items-center gap-1 ml-auto">
              <AlertTriangle size={14} /> Flagged
            </span>
          )}
        </div>
        <p className="text-base leading-relaxed break-words">{message.content}</p>
        <span className="text-xs opacity-60 text-right mt-1">
          {new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>
    </div>
  );
}
