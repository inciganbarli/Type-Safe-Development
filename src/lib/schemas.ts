import { z } from "zod";

export const UserRoleSchema = z.enum(["STUDENT", "TEACHER", "MODERATOR"]);
export type UserRole = z.infer<typeof UserRoleSchema>;

export const LanguageSchema = z.enum([
  "english", "spanish", "french", "german", "italian",
  "japanese", "korean", "chinese", "russian", "portuguese"
]);
export type Language = z.infer<typeof LanguageSchema>;

export const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2, "Name must be at least 2 characters"),
  role: UserRoleSchema,
  learningLanguage: LanguageSchema.optional(),
});
export type User = z.infer<typeof UserSchema>;

export const ContentFilterSchema = z.object({
  content: z.string()
    .trim()
    .min(1, "Message cannot be empty")
    .max(500, "Message is too long")
    .refine((val) => !/badword|inappropriate|profanity|curse/i.test(val), {
      message: "Please use school-appropriate language in the classroom chat.",
    }),
});

export const ChatMessageSchema = z.object({
  id: z.string().uuid(),
  sender: UserSchema,
  content: ContentFilterSchema.shape.content,
  language: LanguageSchema,
  timestamp: z.date(),
  isFlagged: z.boolean().default(false),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

export const SendMessagePayloadSchema = z.object({
  senderId: z.string().uuid(),
  content: z.string().trim().min(1, "Message cannot be empty").max(500, "Message is too long"),
  language: LanguageSchema,
});
export type SendMessagePayload = z.infer<typeof SendMessagePayloadSchema>;
