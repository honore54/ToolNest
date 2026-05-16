import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { text, tone } = await req.json();

  if (!text || text.trim().length === 0) {
    return NextResponse.json({ error: "No text provided" }, { status: 400 });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "API key not configured" }, { status: 500 });
  }

  const toneInstructions: Record<string, string> = {
    natural: "Rewrite it to sound natural and human, like a thoughtful person wrote it.",
    casual: "Rewrite it in a casual, conversational tone — like texting a friend.",
    formal: "Rewrite it in a professional, formal tone suitable for business or academic use.",
    simple: "Rewrite it using simple, clear language that anyone can understand.",
  };

  const systemPrompt = `You are an expert at rewriting AI-generated text to sound authentically human.
Rules:
- Remove robotic, formal, or repetitive AI patterns
- Use contractions naturally (it's, don't, you'll)
- Vary sentence length — mix short punchy sentences with longer ones
- Replace filler phrases like "It is important to note", "Furthermore", "In conclusion"
- Keep the same meaning but make it flow naturally
- Do NOT add new information
- Do NOT use bullet points unless the original had them
- Output ONLY the rewritten text, nothing else`;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `${toneInstructions[tone] || toneInstructions.natural}\n\nText to rewrite:\n${text}` },
        ],
        max_tokens: 1500,
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content;
    if (!result) return NextResponse.json({ error: "No response from AI" }, { status: 500 });
    return NextResponse.json({ result });
  } catch {
    return NextResponse.json({ error: "AI service unavailable" }, { status: 500 });
  }
}
