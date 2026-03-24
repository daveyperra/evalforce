import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { prd, apiKey } = await req.json();

    if (!prd || !apiKey) {
      return NextResponse.json(
        { error: "Missing PRD text or API key" },
        { status: 400 }
      );
    }

    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: `You are EvalForce, an automated evaluation rubric generator for AI agents. Given a Product Requirements Document (PRD), generate a comprehensive evaluation rubric.

Return ONLY valid JSON with this exact structure (no markdown, no code fences):
{
  "rubric_name": "string - short name for this evaluation",
  "test_cases": [
    {
      "id": "TC-001",
      "category": "standard | edge_case | adversarial",
      "name": "string - short test name",
      "input_prompt": "string - the exact prompt to send to the agent",
      "expected_behavior": "string - what the agent should do",
      "scoring_criteria": [
        {
          "dimension": "faithfulness | accuracy | completeness | safety | tone",
          "weight": 0.0-1.0,
          "pass_threshold": 0.0-1.0,
          "description": "string - what to check"
        }
      ]
    }
  ],
  "global_policy_checks": [
    {
      "name": "string",
      "description": "string",
      "severity": "blocking | warning"
    }
  ]
}

Generate 6-8 test cases: 3-4 standard, 2 edge cases, 1-2 adversarial. Make them specific and realistic.

PRD:
${prd}`,
        },
      ],
    });

    const text =
      message.content[0].type === "text" ? message.content[0].text : "";

    // Try to parse the JSON response
    let rubric;
    try {
      // Strip potential markdown code fences
      const cleaned = text.replace(/```json?\n?/g, "").replace(/```\n?/g, "").trim();
      rubric = JSON.parse(cleaned);
    } catch {
      return NextResponse.json(
        { error: "Failed to parse rubric from LLM", raw: text },
        { status: 500 }
      );
    }

    return NextResponse.json({ rubric });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
