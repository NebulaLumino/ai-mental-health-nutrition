import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const form = await req.json();
    const mentalGoal = form["mentalGoal"];
    const dietaryPref = form["dietaryPref"];
    const dietQuality = form["dietQuality"];
    const gutSymptoms = form["gutSymptoms"];
    const sleepQuality = form["sleepQuality"];
    const budget = form["budget"];
    const healthConditions = form["healthConditions"];
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are a nutritional psychiatrist. Generate: (1) Gut-brain axis explanation, (2) Anti-inflammatory food plan, (3) Key nutrients for mental health (Omega-3, B12, Magnesium, Zinc, Vit D) with food sources, (4) 3-day meal plan, (5) Foods to reduce, (6) Blood sugar stability guide, (7) Supplement considerations with disclaimer, (8) Mindful eating practices. Format as markdown.";

    const userPrompt = [
      mentalGoal ? `mental health goal: ${mentalGoal}` : "",
      dietaryPref ? `dietary preference: ${dietaryPref}` : "",
      dietQuality ? `current diet quality: ${dietQuality}` : "",
      gutSymptoms ? `gut health symptoms: ${gutSymptoms}` : "",
      sleepQuality ? `sleep quality: ${sleepQuality}` : "",
      budget ? `budget tier: ${budget}` : "",
      healthConditions ? `physical health conditions: ${healthConditions}` : "",
    ].filter(Boolean).join("\n");

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 1200,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";

    return NextResponse.json({ output });
  } catch (err: unknown) {
    console.error("Generation error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
