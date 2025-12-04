import { NextResponse, NextRequest } from "next/server";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_KEY;
const ai = new GoogleGenAI({ apiKey });

export const POST = async (request: NextRequest) => {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json({ error: "No text provided" }, { status: 400 });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
       The user wants to cook this dish: "${text}".
       Provide ONLY the list of ingredients required.
       Format as a clean bullet list. No extra explanation.
      `,
    });

    const ingredients =
      response?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No ingredients found.";

    return NextResponse.json({ ingredients });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
};
