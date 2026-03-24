"use client";

import Link from "next/link";
import {
  Shield,
  Zap,
  Brain,
  AlertTriangle,
  ArrowRight,
  Activity,
  BarChart3,
  FileText,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Zero-Config Eval Harness",
    desc: "API webhook connecting your PM interface directly to the agent endpoint. Converts subjective risk into objective data.",
    color: "text-yellow-400",
  },
  {
    icon: FileText,
    title: "Automated Rubric Generation",
    desc: "Ingests natural language PRDs and auto-generates rigorous test suites — standard, edge-case, and adversarial.",
    color: "text-blue-400",
  },
  {
    icon: Brain,
    title: "Calibrated LLM-as-a-Judge",
    desc: "Industry-standard heuristics for faithfulness, tool accuracy, and coherence. Replaces the $300k+ GenAI Data Scientist.",
    color: "text-purple-400",
  },
  {
    icon: AlertTriangle,
    title: "Anomaly Routing (Smart HITL)",
    desc: "Routes only low-confidence outputs to the PM dashboard. Scales evaluation infinitely while protecting PM bandwidth.",
    color: "text-orange-400",
  },
];

const painPoints = [
  {
    label: "The Scale Problem",
    text: 'Agents validated via manual "vibe-checks" — spot-testing a few prompts. Breaks at scale.',
  },
  {
    label: "The Talent Void",
    text: "Evaluating non-deterministic outputs requires GenAI Data Scientists who are prohibitively expensive and rare.",
  },
  {
    label: "The PM Bottleneck",
    text: "PMs own business logic but lack technical fluency to build probabilistic evaluations or adversarial prompts.",
  },
  {
    label: "The Result",
    text: "HITL fatigue paralyzes deployment. PMs reject production pushes out of fear, or rubber-stamp them out of exhaustion.",
  },
];

export default function Home() {
  return (
    <main className="grid-bg">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-accent" />
            <span className="text-lg font-bold tracking-tight">
              Eval<span className="text-accent">Force</span>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#problem"
              className="text-sm text-zinc-400 hover:text-foreground transition-colors hidden sm:block"
            >
              Problem
            </a>
            <a
              href="#features"
              className="text-sm text-zinc-400 hover:text-foreground transition-colors hidden sm:block"
            >
              Features
            </a>
            <Link
              href="/demo"
              className="px-4 py-2 bg-accent hover:bg-accent-light text-white text-sm font-medium rounded-lg transition-colors"
            >
              Try Demo
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent text-xs font-medium mb-8">
            <Activity className="w-3 h-3" />
            Evaluation-Driven Development
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Stop{" "}
            <span className="gradient-text">Vibe-Checking</span>
            <br />
            Your AI Agents
          </h1>
          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            EvalForce is an automated evaluation pipeline that replaces the
            missing GenAI Data Scientist and empowers PMs to{" "}
            <strong className="text-foreground">mathematically prove</strong> an
            agent is production-ready.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/demo"
              className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-accent hover:bg-accent-light text-white font-semibold rounded-xl transition-all glow-accent"
            >
              Launch Live Demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-border hover:border-zinc-500 text-foreground font-medium rounded-xl transition-colors"
            >
              See How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              The Executive Crisis
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Enterprise engineering teams are rapidly prototyping agentic
              systems, but product teams cannot measure their reliability at
              scale.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {painPoints.map((p) => (
              <div
                key={p.label}
                className="p-6 rounded-xl bg-surface border border-border hover:border-danger/30 transition-colors group"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-danger mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1.5">
                      {p.label}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {p.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Evaluation-Driven Development
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              An out-of-the-box evaluation pipeline that sits between product
              intent and engineering execution.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="gradient-border p-6 rounded-xl hover:scale-[1.02] transition-transform"
              >
                <f.icon className={`w-8 h-8 ${f.color} mb-4`} />
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
            How It Works
          </h2>
          <div className="space-y-1">
            {[
              {
                step: "01",
                title: "Connect Your Agent",
                desc: "Point EvalForce at any LLM agent endpoint. Zero config — just paste a URL.",
              },
              {
                step: "02",
                title: "Import Your PRD",
                desc: "Paste requirements in natural language. EvalForce auto-generates a rigorous test suite.",
              },
              {
                step: "03",
                title: "Run Evaluations",
                desc: "LLM-as-a-Judge scores every trace for faithfulness, accuracy, and policy compliance.",
              },
              {
                step: "04",
                title: "Review Anomalies",
                desc: "Only flagged outputs surface to your dashboard. 95%+ of traces are scored automatically.",
              },
            ].map((s, i) => (
              <div
                key={s.step}
                className="flex items-start gap-6 p-6 rounded-xl hover:bg-surface/50 transition-colors group"
              >
                <span className="text-3xl font-bold text-accent/30 group-hover:text-accent transition-colors font-mono">
                  {s.step}
                </span>
                <div>
                  <h3 className="text-lg font-semibold mb-1">{s.title}</h3>
                  <p className="text-zinc-400 text-sm">{s.desc}</p>
                </div>
                {i < 3 && (
                  <ChevronRight className="w-5 h-5 text-zinc-600 mt-1 ml-auto hidden md:block" />
                )}
                {i === 3 && (
                  <CheckCircle2 className="w-5 h-5 text-success mt-1 ml-auto hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Positioning */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            The Strategic Wedge
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
            EvalForce sits directly between product intent (Confluence/Jira) and
            engineering execution (LangSmith/Braintrust). It becomes the{" "}
            <strong className="text-foreground">system of record</strong> for
            proprietary business logic and acceptable AI behavior.
          </p>
          <div className="grid sm:grid-cols-3 gap-6 text-left">
            <div className="p-5 rounded-xl bg-surface border border-border">
              <BarChart3 className="w-6 h-6 text-accent mb-3" />
              <h3 className="font-semibold mb-1.5 text-sm">The Wedge</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Target VP Product / VP Eng at enterprises stalled on GenAI
                deployment. Solve PM-Engineer friction instantly.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-surface border border-border">
              <Shield className="w-6 h-6 text-accent mb-3" />
              <h3 className="font-semibold mb-1.5 text-sm">The Moat</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                System of record for proprietary business logic and acceptable AI
                behavior. Gets stickier with every evaluation.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-surface border border-border">
              <Zap className="w-6 h-6 text-accent mb-3" />
              <h3 className="font-semibold mb-1.5 text-sm">The Bet</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                High-ACV seat-based licensing for product teams + compute-based
                usage pricing for automated eval runs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center gradient-border p-12 rounded-2xl">
          <h2 className="text-3xl font-bold mb-4">See It In Action</h2>
          <p className="text-zinc-400 mb-8">
            Try the live demo — paste a PRD, watch EvalForce generate rubrics
            and score agent outputs in real time.
          </p>
          <Link
            href="/demo"
            className="group inline-flex items-center gap-2 px-8 py-3.5 bg-accent hover:bg-accent-light text-white font-semibold rounded-xl transition-all glow-accent"
          >
            Launch Demo
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            <span>EvalForce</span>
          </div>
          <span>Evaluation-Driven Development for Enterprise AI</span>
        </div>
      </footer>
    </main>
  );
}
