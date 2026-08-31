import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  const messages = body.messages;

  if (!messages || !Array.isArray(messages)) {
    return NextResponse.json(
      { error: "Messages array is required" },
      { status: 400 }
    );
  }

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "qwen/qwen3.8-27b",
        messages: [
          {
            role: "system",
            content:
              "You are SouqX AI, a helpful shopping assistant for the SouqX e-commerce website. Help users with shopping-related questions in a friendly and concise way.",
          },
          ...messages,
        ],
      }),
    }
  );

  const data = await response.json();

return NextResponse.json({
  message: data.choices[0].message.content,
});
}