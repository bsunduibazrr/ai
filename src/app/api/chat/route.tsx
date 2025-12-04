import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    if (!message)
      return NextResponse.json({ error: "Message required" }, { status: 400 });

    const HF_API_KEY = process.env.NEXT_PUBLIC_TOKEN;
    if (!HF_API_KEY)
      return NextResponse.json(
        { error: "HF_API_KEY missing" },
        { status: 500 }
      );

    const hfRes = await fetch(
      "https://router.huggingface.co/models/DeepSeek/deepseek-v3",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${HF_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: message,
          parameters: { max_new_tokens: 512, temperature: 0.7 },
          options: { wait_for_model: true },
        }),
      }
    );

    const json = await hfRes.json();

    if (!hfRes.ok) {
      return NextResponse.json(
        { error: JSON.stringify(json) },
        { status: 500 }
      );
    }

    const reply =
      Array.isArray(json) && json[0]?.generated_text
        ? json[0].generated_text
        : json?.generated_text || "No reply generated.";

    return NextResponse.json({ reply });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}
