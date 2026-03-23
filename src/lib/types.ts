import { ChatMessage, UserRole } from "./schemas";

export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string; code?: string; details?: unknown };

export type TeacherUser = ChatMessage["sender"] & { role: "TEACHER" };
export type StudentUser = ChatMessage["sender"] & { role: "STUDENT" };

export type MessageItemProps = Pick<ChatMessage, "content" | "sender" | "timestamp" | "isFlagged">;
export type CreateMessageParams = Omit<ChatMessage, "id" | "timestamp" | "isFlagged">;

export function isTeacher(user: ChatMessage["sender"]): user is TeacherUser {
  return user.role === "TEACHER";
}

export function isStudent(user: ChatMessage["sender"]): user is StudentUser {
  return user.role === "STUDENT";
}

export function isErrorWithMessage(error: unknown): error is { message: string } {
  return (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof (error as Record<string, unknown>).message === "string"
  );
}

export type ActionResponse<TAction extends "send" | "delete" | "flag"> = TAction extends "send"
  ? ChatMessage
  : TAction extends "flag"
  ? { flagged: true; messageId: string }
  : { deletedId: string };

type RoleLabels = {
  [K in UserRole]: string;
};

export const ROLE_LABELS: RoleLabels = {
  STUDENT: "Language Learner",
  TEACHER: "Course Educator",
  MODERATOR: "Platform Moderator",
};
