import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { text } = await req.json();
  if (!text?.trim()) return NextResponse.json({ matches: [] });

  try {
    const params = new URLSearchParams({ text, language: "en-US" });
    const res = await fetch("https://api.languagetool.org/v2/check", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });
    const data = await res.json();
    return NextResponse.json({ matches: data.matches || [] });
  } catch {
    return NextResponse.json({ error: "Grammar check unavailable" }, { status: 500 });
  }
}
