import { NextResponse } from "next/server";
import { SendMessagePayloadSchema, ChatMessage, UserRole } from "@/lib/schemas";
import { ApiResponse } from "@/lib/types";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const validationResult = SendMessagePayloadSchema.safeParse(body);

    if (!validationResult.success) {
      const message = validationResult.error.issues[0]?.message || "Payload does not match schema";
      const response: ApiResponse<never> = {
        success: false,
        error: message,
        code: "CONTENT_FILTER_VIOLATION"
      };
      return NextResponse.json(response, { status: 400 });
    }

    const validData = validationResult.data;

    let isFlagged = false;
    if (/stupid|bad|spam|hate|dumb/i.test(validData.content)) {
      isFlagged = true;
    }

    const newMessage: ChatMessage = {
      id: crypto.randomUUID(),
      sender: {
        id: validData.senderId,
        name: "Emma",
        role: "STUDENT" as UserRole,
        learningLanguage: validData.language,
      },
      content: validData.content,
      language: validData.language,
      timestamp: new Date(),
      isFlagged,
    };

    const response: ApiResponse<ChatMessage> = { success: true, data: newMessage };
    return NextResponse.json(response);
  } catch {
    const response: ApiResponse<never> = { success: false, error: "Internal Server Error" };
    return NextResponse.json(response, { status: 500 });
  }
}
