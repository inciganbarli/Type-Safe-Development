# Duolingo Classroom Chat

## Task

In this project, my goal was to build a **classroom chat system like Duolingo**. But not just a simple chat — the main challenge was to make everything **type-safe** and safe for users (especially students).

So basically the problems were:

* Users can send empty or invalid messages
* There can be inappropriate words in messages
* The code itself can have type errors

My goal was to handle all of these:
with TypeScript at compile time
and with Zod at runtime

---

## Description

To solve this, I built a simple but clean chat app using Next.js and TypeScript.

* I used **TypeScript (strict mode)** to catch errors early
* I used **Zod** to validate messages (empty, too long, bad words, etc.)
* I integrated **React Hook Form** to handle forms more easily
* I created a custom hook to keep the chat logic organized
* I used **generics, utility types, and type guards** where needed
* I added an **Error Boundary** so the app doesn’t crash badly

What the app does:

* Users can send messages
* Bad words are automatically blocked or flagged
* There is a teacher dashboard to review flagged messages
* There is a safety monitor showing what happens (sent, blocked, flagged)
* I also added a simple teacher auto-reply simulation

---

## Installation

To install the project:

```bash
npm install
```

---

## Usage

To run the app:

```bash
npm run dev
```

Then open:

```
http://localhost:3000
```

You can:

* Send messages in the chat
* See how messages are validated
* Watch how unsafe content gets blocked or flagged
* Check the teacher panel for moderation

---

## The Core Team

Made at Qwasar SV -- Software Engineering School <img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' />
