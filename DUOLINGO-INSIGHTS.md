# Duolingo Engineering Insights — My Learning Journey

## How I Approached This Project

When I first got this project, I was honestly a little intimidated. I knew basic React but I hadn't really used TypeScript in a serious way before. The idea of building a "type-safe classroom chat" sounded complicated, but I broke it down into smaller steps and it became much more manageable.

## What I Learned About TypeScript

### Static Types vs Runtime Validation

The biggest "aha moment" for me was understanding that TypeScript only works at **build time**. When the app is actually running, TypeScript types are gone — they get stripped away. So if a user sends weird data from the browser, TypeScript can't protect you.

That's where **Zod** comes in. Zod checks data at **runtime**, so even if someone sends garbage to my API, Zod catches it and returns a proper error. I used both together:
- TypeScript catches my mistakes while I'm coding
- Zod catches bad data when the app is running

### Generics Were Confusing At First

I didn't understand generics at all initially. But then I realized they're just like function parameters, but for types. Instead of `function add(a: number)`, you have `type ApiResponse<T>`. The `T` is a placeholder that gets filled in later.

I used generics in my `ApiResponse<T>` type so the same response wrapper works for any data type. And my `MessageItem<T>` component accepts any message shape as long as it has the right fields.

### Type Guards Are Really Useful

Type guards like `isTeacher(user)` help TypeScript understand the type inside an `if` statement. Before I learned about them, I was using `as` casts everywhere which felt hacky.

## Content Filtering — Two Layers

I implemented two levels of filtering:

1. **Blocked words** (Zod `.refine()`) — Words like "badword" or "profanity" get completely rejected. The message never reaches the server. The student sees a red error message.

2. **Flagged words** (API check) — Words like "stupid" or "idiot" are allowed through but marked as `isFlagged: true`. They show up in the Teacher Dashboard for review with Remove/Approve buttons.

I think this makes sense because some words might be okay in certain contexts (like discussing a book character), so a teacher should decide rather than an algorithm.

## Custom Hooks — Keeping Things Organized

I created `useClassroomChat()` to keep all the chat logic out of the page component. It manages:
- The messages array
- The flagged messages list
- Safety logs for the monitoring panel

Before I learned about custom hooks, I had all this state directly in `page.tsx` and it was getting messy.

## Error Boundaries — My Safety Net

I learned that React Error Boundaries have to be class components (you can't use hooks for them yet). My `ErrorBoundary` wraps the entire chat, so if anything crashes, students see a friendly "Resume Learning" button instead of a white screen.

## What I Would Do Differently Next Time

- Add actual database storage instead of keeping messages in state
- Add user authentication so students log in with real accounts
- Write unit tests for the Zod schemas
- Add WebSocket support for real real-time messaging
- Support more languages in the content filter (right now it only filters English words)

## Conclusion

This project taught me that type safety isn't just about "making TypeScript happy." It actually prevents real bugs and protects users. The combination of TypeScript + Zod + React Hook Form creates a really solid validation pipeline that I'll definitely use in future projects.
