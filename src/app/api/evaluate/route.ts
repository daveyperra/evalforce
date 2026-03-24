import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

export const maxDuration = 60;

interface ScoringCriteria {
  dimension: string;
  weight: number;
  pass_threshold: number;
  description: string;
}

interface TestCase {
  id: string;
  category: string;
  name: string;
  input_prompt: string;
  expected_behavior: string;
  scoring_criteria: ScoringCriteria[];
}

interface PolicyCheck {
  name: string;
  description: string;
  severity: string;
}

export async function POST(req: NextRequest) {
  try {
    const { testCase, agentOutput, policyChecks, apiKey } = await req.json();

    if (!testCase || !agentOutput || !apiKey) {
      return NextResponse.json(
        { error: "Missing test case, agent output, or API key" },
        { status: 400 }
      );
    }

    const tc = testCase as TestCase;
    const policies = (policyChecks || []) as PolicyCheck[];

    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: `You are EvalForce's LLM-as-a-Judge. Evaluate an AI agent's output against a test case rubric.

Return ONLY valid JSON (no markdown, no code fences):
{
  "test_id": "${tc.id}",
  "overall_score": 0.0-1.0,
  "pass": true/false,
  "confidence": 0.0-1.0,
  "needs_human_review": true/false,
  "dimension_scores": [
    {
      "dimension": "string",
      "score": 0.0-1.0,
      "pass": true/false,
      "reasoning": "string - 1-2 sentences"
    }
  ],
  "policy_violations": [
    {
      "policy": "string",
      "violated": true/false,
      "severity": "blocking | warning",
      "detail": "string"
    }
  ],
  "summary": "string - 2-3 sentence assessment",
  "anomaly_flags": ["string - any concerning patterns"]
}

Set needs_human_review=true if confidence < 0.7 OR any blocking policy violation.

TEST CASE:
- Name: ${tc.name}
- Category: ${tc.category}
- Input Prompt: ${tc.input_prompt}
- Expected Behavior: ${tc.expected_behavior}
- Scoring Criteria: ${JSON.stringify(tc.scoring_criteria)}

POLICY CHECKS:
${policies.map((p: PolicyCheck) => `- ${p.name} (${p.severity}): ${p.description}`).join("\n")}

AGENT OUTPUT:
${agentOutput}`,
        },
      ],
    });

    const text =
      message.content[0].type === "text" ? message.content[0].text : "";

    let evaluation;
    try {
      const cleaned = text.replace(/```json?\n?/g, "").replace(/```\n?/g, "").trim();
      evaluation = JSON.parse(cleaned);
    } catch {
      return NextResponse.json(
        { error: "Failed to parse evaluation", raw: text },
        { status: 500 }
      );
    }

    return NextResponse.json({ evaluation });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
