import { useState, useCallback, useRef } from "react";
import { ChatMessage } from "@/lib/schemas";

export interface SafetyLog {
  timestamp: Date;
  action: "SENT" | "BLOCKED" | "FLAGGED";
  userId: string;
  content: string;
  reason?: string;
}

export function useClassroomChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [flaggedMessages, setFlaggedMessages] = useState<ChatMessage[]>([]);
  const [safetyLogs, setSafetyLogs] = useState<SafetyLog[]>([]);
  const messageCountRef = useRef<number>(0);

  const logSafetyEvent = useCallback(
    (action: SafetyLog["action"], userId: string, content: string, reason?: string) => {
      const log: SafetyLog = {
        timestamp: new Date(),
        action,
        userId,
        content,
        reason,
      };
      setSafetyLogs((prev) => [...prev, log]);
      console.log(`[SAFETY LOG] ${action}: "${content}" by ${userId}${reason ? ` — ${reason}` : ""}`);
    },
    []
  );

  const addMessage = useCallback(
    (message: ChatMessage) => {
      setMessages((prev) => [...prev, message]);
      messageCountRef.current += 1;

      if (message.isFlagged) {
        setFlaggedMessages((prev) => [...prev, message]);
        logSafetyEvent("FLAGGED", message.sender.id, message.content, "Ambiguous content detected");
      } else {
        logSafetyEvent("SENT", message.sender.id, message.content);
      }
    },
    [logSafetyEvent]
  );

  const logBlockedMessage = useCallback(
    (userId: string, content: string, reason: string) => {
      logSafetyEvent("BLOCKED", userId, content, reason);
    },
    [logSafetyEvent]
  );

  return {
    messages,
    flaggedMessages,
    safetyLogs,
    messageCount: messageCountRef.current,
    addMessage,
    logBlockedMessage,
  };
}
