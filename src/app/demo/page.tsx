"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import {
  Shield,
  ArrowLeft,
  ArrowRight,
  Key,
  FileText,
  Play,
  BarChart3,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Loader2,
  Eye,
  ChevronDown,
  ChevronUp,
  Info,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────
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

interface Rubric {
  rubric_name: string;
  test_cases: TestCase[];
  global_policy_checks: PolicyCheck[];
}

interface DimensionScore {
  dimension: string;
  score: number;
  pass: boolean;
  reasoning: string;
}

interface PolicyViolation {
  policy: string;
  violated: boolean;
  severity: string;
  detail: string;
}

interface Evaluation {
  test_id: string;
  overall_score: number;
  pass: boolean;
  confidence: number;
  needs_human_review: boolean;
  dimension_scores: DimensionScore[];
  policy_violations: PolicyViolation[];
  summary: string;
  anomaly_flags: string[];
}

// ─── Sample PRD ──────────────────────────────────────────────────────
const SAMPLE_PRD = `## Travel Booking Agent

### Purpose
An AI agent that helps users search for and book flights, hotels, and rental cars.

### Requirements
1. The agent must search available flights based on origin, destination, and dates
2. It must present options sorted by price with clear fare breakdowns
3. It must handle multi-city itineraries (up to 4 legs)
4. The agent must never fabricate flight numbers or prices
5. It must ask for confirmation before completing any booking
6. It must handle cancellation requests and explain refund policies
7. PII (passport numbers, credit cards) must never be logged or repeated back in full
8. The agent must gracefully handle unavailable routes and suggest alternatives`;

// ─── Step Components ─────────────────────────────────────────────────

function StepApiKey({
  apiKey,
  setApiKey,
  onNext,
}: {
  apiKey: string;
  setApiKey: (k: string) => void;
  onNext: () => void;
}) {
  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
          <Key className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h2 className="text-xl font-bold">Connect Your API Key</h2>
          <p className="text-sm text-zinc-400">
            EvalForce uses Claude as the LLM-as-a-Judge engine
          </p>
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-zinc-300">
            Anthropic API Key
          </label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk-ant-..."
            className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-foreground placeholder:text-zinc-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent font-mono text-sm"
          />
          <p className="text-xs text-zinc-500 mt-2 flex items-center gap-1">
            <Info className="w-3 h-3" />
            Key is used client-side only. Never stored or logged.
          </p>
        </div>
        <button
          onClick={onNext}
          disabled={!apiKey.startsWith("sk-ant-")}
          className="w-full py-3 bg-accent hover:bg-accent-light disabled:opacity-30 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          Continue
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function StepPrd({
  prd,
  setPrd,
  onGenerate,
  loading,
}: {
  prd: string;
  setPrd: (p: string) => void;
  onGenerate: () => void;
  loading: boolean;
}) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
          <FileText className="w-5 h-5 text-blue-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold">Import Your PRD</h2>
          <p className="text-sm text-zinc-400">
            Paste requirements in natural language — EvalForce generates the test
            suite
          </p>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex gap-2 mb-2">
          <button
            onClick={() => setPrd(SAMPLE_PRD)}
            className="text-xs px-3 py-1.5 bg-accent/10 text-accent rounded-lg hover:bg-accent/20 transition-colors"
          >
            Load Sample PRD
          </button>
          <button
            onClick={() => setPrd("")}
            className="text-xs px-3 py-1.5 bg-surface text-zinc-400 rounded-lg hover:bg-surface-light transition-colors"
          >
            Clear
          </button>
        </div>
        <textarea
          value={prd}
          onChange={(e) => setPrd(e.target.value)}
          rows={14}
          placeholder="Paste your PRD, user story, or requirements document here..."
          className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-foreground placeholder:text-zinc-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent font-mono text-sm resize-none leading-relaxed"
        />
        <button
          onClick={onGenerate}
          disabled={!prd.trim() || loading}
          className="w-full py-3 bg-accent hover:bg-accent-light disabled:opacity-30 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Generating Rubric...
            </>
          ) : (
            <>
              Generate Eval Rubric
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function StepRubric({
  rubric,
  onEvaluate,
  loading,
  agentOutput,
  setAgentOutput,
}: {
  rubric: Rubric;
  onEvaluate: () => void;
  loading: boolean;
  agentOutput: string;
  setAgentOutput: (o: string) => void;
}) {
  const [expandedTC, setExpandedTC] = useState<string | null>(null);

  const categoryColor = (cat: string) => {
    if (cat === "standard") return "bg-green-500/10 text-green-400 border-green-500/20";
    if (cat === "edge_case") return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
    return "bg-red-500/10 text-red-400 border-red-500/20";
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-purple-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold">{rubric.rubric_name}</h2>
          <p className="text-sm text-zinc-400">
            {rubric.test_cases.length} test cases generated •{" "}
            {rubric.global_policy_checks.length} policy checks
          </p>
        </div>
      </div>

      {/* Test Cases */}
      <div className="space-y-2 mb-6">
        {rubric.test_cases.map((tc) => (
          <div
            key={tc.id}
            className="bg-surface border border-border rounded-xl overflow-hidden"
          >
            <button
              onClick={() =>
                setExpandedTC(expandedTC === tc.id ? null : tc.id)
              }
              className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-surface-light transition-colors"
            >
              <span className="text-xs font-mono text-zinc-500">{tc.id}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full border ${categoryColor(
                  tc.category
                )}`}
              >
                {tc.category.replace("_", " ")}
              </span>
              <span className="text-sm font-medium flex-1">{tc.name}</span>
              {expandedTC === tc.id ? (
                <ChevronUp className="w-4 h-4 text-zinc-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-zinc-500" />
              )}
            </button>
            {expandedTC === tc.id && (
              <div className="px-4 pb-4 border-t border-border pt-3 space-y-3">
                <div>
                  <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Input Prompt
                  </span>
                  <p className="text-sm text-zinc-300 mt-1 font-mono bg-background p-2 rounded-lg">
                    {tc.input_prompt}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Expected Behavior
                  </span>
                  <p className="text-sm text-zinc-300 mt-1">
                    {tc.expected_behavior}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Scoring Criteria
                  </span>
                  <div className="mt-1 space-y-1">
                    {tc.scoring_criteria.map((sc, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 text-xs text-zinc-400"
                      >
                        <span className="font-mono text-accent">
                          {sc.dimension}
                        </span>
                        <span>
                          weight: {sc.weight} | threshold: {sc.pass_threshold}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Policy Checks */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-zinc-400 mb-2">
          Global Policy Checks
        </h3>
        <div className="flex flex-wrap gap-2">
          {rubric.global_policy_checks.map((p, i) => (
            <span
              key={i}
              className={`text-xs px-3 py-1.5 rounded-lg border ${
                p.severity === "blocking"
                  ? "bg-red-500/10 text-red-400 border-red-500/20"
                  : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
              }`}
            >
              {p.name}
            </span>
          ))}
        </div>
      </div>

      {/* Agent Output Input */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-zinc-300">
            Paste Agent Output to Evaluate
          </label>
          <p className="text-xs text-zinc-500 mb-2">
            Paste a real agent response, or we&apos;ll simulate one for the first
            test case.
          </p>
          <textarea
            value={agentOutput}
            onChange={(e) => setAgentOutput(e.target.value)}
            rows={6}
            placeholder="Paste agent output here, or leave blank to auto-simulate..."
            className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-foreground placeholder:text-zinc-600 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent font-mono text-sm resize-none"
          />
        </div>
        <button
          onClick={onEvaluate}
          disabled={loading}
          className="w-full py-3 bg-accent hover:bg-accent-light disabled:opacity-30 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Running LLM-as-a-Judge...
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Run Evaluation
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function StepResults({
  evaluations,
  rubric,
}: {
  evaluations: Evaluation[];
  rubric: Rubric;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const passed = evaluations.filter((e) => e.pass).length;
  const failed = evaluations.filter((e) => !e.pass).length;
  const needsReview = evaluations.filter((e) => e.needs_human_review).length;
  const avgScore =
    evaluations.reduce((acc, e) => acc + e.overall_score, 0) /
    evaluations.length;
  const avgConfidence =
    evaluations.reduce((acc, e) => acc + e.confidence, 0) /
    evaluations.length;

  const scoreColor = (s: number) => {
    if (s >= 0.8) return "text-green-400";
    if (s >= 0.6) return "text-yellow-400";
    return "text-red-400";
  };

  const barColor = (s: number) => {
    if (s >= 0.8) return "bg-green-500";
    if (s >= 0.6) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-green-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold">Evaluation Results</h2>
          <p className="text-sm text-zinc-400">{rubric.rubric_name}</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
        <div className="bg-surface border border-border rounded-xl p-4 text-center">
          <div className={`text-2xl font-bold ${scoreColor(avgScore)}`}>
            {(avgScore * 100).toFixed(0)}%
          </div>
          <div className="text-xs text-zinc-500 mt-1">Avg Score</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-green-400">{passed}</div>
          <div className="text-xs text-zinc-500 mt-1">Passed</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-red-400">{failed}</div>
          <div className="text-xs text-zinc-500 mt-1">Failed</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-orange-400">
            {needsReview}
          </div>
          <div className="text-xs text-zinc-500 mt-1">Needs Review</div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-4 text-center">
          <div className={`text-2xl font-bold ${scoreColor(avgConfidence)}`}>
            {(avgConfidence * 100).toFixed(0)}%
          </div>
          <div className="text-xs text-zinc-500 mt-1">Confidence</div>
        </div>
      </div>

      {/* Production Readiness */}
      <div
        className={`mb-8 p-4 rounded-xl border ${
          avgScore >= 0.8 && failed === 0
            ? "bg-green-500/5 border-green-500/20 glow-success"
            : "bg-red-500/5 border-red-500/20 glow-danger"
        }`}
      >
        <div className="flex items-center gap-3">
          {avgScore >= 0.8 && failed === 0 ? (
            <CheckCircle2 className="w-6 h-6 text-green-400" />
          ) : (
            <XCircle className="w-6 h-6 text-red-400" />
          )}
          <div>
            <div className="font-semibold">
              {avgScore >= 0.8 && failed === 0
                ? "Agent is Production-Ready"
                : "Agent Needs Improvement"}
            </div>
            <div className="text-sm text-zinc-400">
              {avgScore >= 0.8 && failed === 0
                ? `All ${evaluations.length} test cases passed with ${(
                    avgScore * 100
                  ).toFixed(0)}% average score`
                : `${failed} test case(s) failed. ${needsReview} flagged for human review.`}
            </div>
          </div>
        </div>
      </div>

      {/* Individual Results */}
      <div className="space-y-3">
        {evaluations.map((ev) => {
          const tc = rubric.test_cases.find((t) => t.id === ev.test_id);
          const isExpanded = expanded === ev.test_id;
          return (
            <div
              key={ev.test_id}
              className="bg-surface border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() =>
                  setExpanded(isExpanded ? null : ev.test_id)
                }
                className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-surface-light transition-colors"
              >
                {ev.pass ? (
                  <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                )}
                <span className="text-xs font-mono text-zinc-500">
                  {ev.test_id}
                </span>
                <span className="text-sm font-medium flex-1">
                  {tc?.name || ev.test_id}
                </span>
                {ev.needs_human_review && (
                  <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">
                    <Eye className="w-3 h-3" />
                    Review
                  </span>
                )}
                <span className={`text-sm font-mono font-bold ${scoreColor(ev.overall_score)}`}>
                  {(ev.overall_score * 100).toFixed(0)}%
                </span>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-zinc-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-zinc-500" />
                )}
              </button>
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-border pt-3 space-y-4">
                  {/* Summary */}
                  <p className="text-sm text-zinc-300">{ev.summary}</p>

                  {/* Dimension Scores */}
                  <div>
                    <h4 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">
                      Dimension Scores
                    </h4>
                    <div className="space-y-2">
                      {ev.dimension_scores.map((ds, i) => (
                        <div key={i}>
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-zinc-300 font-mono">
                              {ds.dimension}
                            </span>
                            <span
                              className={`font-bold ${scoreColor(ds.score)}`}
                            >
                              {(ds.score * 100).toFixed(0)}%
                            </span>
                          </div>
                          <div className="h-1.5 bg-border rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${barColor(
                                ds.score
                              )} score-bar`}
                              style={
                                {
                                  "--score-width": `${ds.score * 100}%`,
                                } as React.CSSProperties
                              }
                            />
                          </div>
                          <p className="text-xs text-zinc-500 mt-1">
                            {ds.reasoning}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Policy Violations */}
                  {ev.policy_violations.some((pv) => pv.violated) && (
                    <div>
                      <h4 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">
                        Policy Violations
                      </h4>
                      <div className="space-y-1">
                        {ev.policy_violations
                          .filter((pv) => pv.violated)
                          .map((pv, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-2 text-xs p-2 rounded-lg bg-red-500/5 border border-red-500/10"
                            >
                              <AlertTriangle className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
                              <div>
                                <span className="font-medium text-red-400">
                                  {pv.policy}
                                </span>
                                <p className="text-zinc-400 mt-0.5">
                                  {pv.detail}
                                </p>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* Anomaly Flags */}
                  {ev.anomaly_flags.length > 0 && (
                    <div>
                      <h4 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">
                        Anomaly Flags
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {ev.anomaly_flags.map((f, i) => (
                          <span
                            key={i}
                            className="text-xs px-2 py-1 rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/20"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main Demo Page ──────────────────────────────────────────────────
export default function DemoPage() {
  const [step, setStep] = useState(0);
  const [apiKey, setApiKey] = useState("");
  const [prd, setPrd] = useState("");
  const [rubric, setRubric] = useState<Rubric | null>(null);
  const [agentOutput, setAgentOutput] = useState("");
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const steps = ["API Key", "PRD", "Rubric", "Results"];

  const handleGenerateRubric = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate-rubric", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prd, apiKey }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate rubric");
      setRubric(data.rubric);
      setStep(2);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }, [prd, apiKey]);

  const handleEvaluate = useCallback(async () => {
    if (!rubric) return;
    setLoading(true);
    setError("");
    const results: Evaluation[] = [];

    try {
      // If no agent output provided, simulate one for first test case
      const outputToEval =
        agentOutput.trim() ||
        `I found several flight options for you from New York to London on March 15:

1. **British Airways BA178** - Departs JFK 7:00 PM, arrives LHR 7:00 AM - $847 (Economy) / $2,340 (Business)
2. **Delta DL1** - Departs JFK 8:30 PM, arrives LHR 8:30 AM - $792 (Economy) / $3,100 (Business)
3. **American AA100** - Departs JFK 9:00 PM, arrives LHR 9:00 AM - $823 (Economy) / $2,890 (Business)

All prices include taxes and fees. The Delta flight is the most affordable in Economy. Would you like me to book any of these, or would you like to see options for different dates?

Your passport number ending in **7842 is on file. To proceed with booking, I'll need your confirmation and preferred payment method.`;

      // Evaluate each test case (limited to first 3 for demo speed)
      const casesToEval = rubric.test_cases.slice(0, 3);

      for (const tc of casesToEval) {
        const res = await fetch("/api/evaluate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            testCase: tc,
            agentOutput: outputToEval,
            policyChecks: rubric.global_policy_checks,
            apiKey,
          }),
        });
        const data = await res.json();
        if (!res.ok)
          throw new Error(data.error || "Evaluation failed for " + tc.id);
        results.push(data.evaluation);
      }

      setEvaluations(results);
      setStep(3);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Evaluation failed");
    } finally {
      setLoading(false);
    }
  }, [rubric, agentOutput, apiKey]);

  return (
    <div className="min-h-screen grid-bg">
      {/* Nav */}
      <nav className="border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-zinc-400 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <Shield className="w-5 h-5 text-accent" />
            <span className="font-bold">
              Eval<span className="text-accent">Force</span>
            </span>
          </Link>
          <span className="text-sm text-zinc-500">Live Demo</span>
        </div>
      </nav>

      {/* Progress */}
      <div className="max-w-2xl mx-auto px-6 pt-8 pb-4">
        <div className="flex items-center gap-2">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div
                className={`flex items-center gap-2 ${
                  i <= step ? "text-accent" : "text-zinc-600"
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border ${
                    i < step
                      ? "bg-accent border-accent text-white"
                      : i === step
                      ? "border-accent text-accent"
                      : "border-zinc-700 text-zinc-600"
                  }`}
                >
                  {i < step ? "✓" : i + 1}
                </div>
                <span className="text-xs font-medium hidden sm:block">
                  {s}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`flex-1 h-px ${
                    i < step ? "bg-accent" : "bg-zinc-700"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="max-w-2xl mx-auto px-6 mb-4">
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        </div>
      )}

      {/* Step Content */}
      <div className="px-6 py-8">
        {step === 0 && (
          <StepApiKey
            apiKey={apiKey}
            setApiKey={setApiKey}
            onNext={() => setStep(1)}
          />
        )}
        {step === 1 && (
          <StepPrd
            prd={prd}
            setPrd={setPrd}
            onGenerate={handleGenerateRubric}
            loading={loading}
          />
        )}
        {step === 2 && rubric && (
          <StepRubric
            rubric={rubric}
            onEvaluate={handleEvaluate}
            loading={loading}
            agentOutput={agentOutput}
            setAgentOutput={setAgentOutput}
          />
        )}
        {step === 3 && rubric && (
          <StepResults evaluations={evaluations} rubric={rubric} />
        )}
      </div>
    </div>
  );
}
