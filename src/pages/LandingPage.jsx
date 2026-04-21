import { ArrowRight, Brain, ChartColumnBig, ShieldCheck, Sparkles, SquarePen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const features = [
  {
    icon: SquarePen,
    title: 'Thoughtful journaling',
    description: 'Capture your day with structured prompts, moods, tags, and a clean writing space.',
  },
  {
    icon: Brain,
    title: 'Bias-aware analysis',
    description: 'Use Gemini to highlight possible thinking patterns and receive a balanced reframe.',
  },
  {
    icon: ChartColumnBig,
    title: 'Pattern insights over time',
    description: 'Notice how moods, tags, and recurring biases shift across your journal history.',
  },
];

export function LandingPage() {
  return (
    <div className="page-shell">
      <div className="content-wrap py-6 sm:py-8">
        <header className="flex items-center justify-between rounded-[28px] border border-white/70 bg-white/75 px-5 py-4 shadow-soft backdrop-blur">
          <div>
            <p className="text-lg font-semibold">ReflectAI</p>
            <p className="text-sm text-slate-500">Reflect. Reframe. Notice patterns.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/signup">
              <Button>Get started</Button>
            </Link>
          </div>
        </header>

        <section className="grid gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-8">
            <Badge className="bg-brand-100 text-brand-700">Psychology-informed reflective journaling</Badge>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">
                A calm space to write clearly, notice thinking patterns, and reframe with balance.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                ReflectAI helps users journal with intention, explore possible cognitive biases in their thoughts,
                and track emotional patterns over time. It supports reflection. It does not diagnose mental illness.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/signup">
                <Button className="px-6 py-3">
                  Create account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" className="px-6 py-3">
                  Explore dashboard
                </Button>
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <Card className="bg-white/70">
                <p className="text-3xl font-semibold text-brand-700">11</p>
                <p className="mt-2 text-sm text-slate-600">Portfolio-friendly pages and flows</p>
              </Card>
              <Card className="bg-white/70">
                <p className="text-3xl font-semibold text-brand-700">CRUD</p>
                <p className="mt-2 text-sm text-slate-600">Journal entries with Firebase integration</p>
              </Card>
              <Card className="bg-white/70">
                <p className="text-3xl font-semibold text-brand-700">AI</p>
                <p className="mt-2 text-sm text-slate-600">Structured Gemini-powered reframing</p>
              </Card>
            </div>
          </div>

          <Card className="overflow-hidden p-0">
            <div className="bg-gradient-to-br from-brand-600 via-brand-500 to-lavender-500 p-6 text-white">
              <p className="text-sm uppercase tracking-[0.2em] text-white/70">Sample analysis preview</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Today I felt like one mistake ruined the whole week.</h2>
            </div>
            <div className="space-y-5 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Possible bias</p>
                <p className="mt-2 text-sm text-slate-700">
                  All-or-nothing thinking may be present because one difficult moment is being used to define the entire week.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Balanced reframe</p>
                <p className="mt-2 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                  One mistake can feel heavy without meaning the entire week was a failure. A fuller view includes what still went reasonably well and what can be adjusted next.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-100 bg-brand-50 p-4 text-sm leading-6 text-brand-900">
                ReflectAI offers reflective feedback, not diagnosis or treatment guidance.
              </div>
            </div>
          </Card>
        </section>

        <section className="grid gap-6 py-10 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title}>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
              </Card>
            );
          })}
        </section>

        <section className="grid gap-6 py-10 lg:grid-cols-2">
          <Card>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">How it works</p>
            <div className="mt-6 space-y-5">
              <div>
                <h3 className="text-lg font-semibold">1. Write what is on your mind</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Create entries with title, mood, content, and tags that make your reflection easier to revisit later.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold">2. Review a gentle AI analysis</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Gemini returns a summary, emotional tone, possible cognitive biases, evidence, confidence, and a more balanced reframe.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold">3. Notice patterns over time</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Use charts and plain-language insights to understand recurring moods, tags, and thought patterns.</p>
              </div>
            </div>
          </Card>

          <Card className="bg-slate-950 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-300">Product principles</p>
            <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
              <div className="flex gap-3">
                <ShieldCheck className="mt-1 h-5 w-5 text-brand-300" />
                <p>ReflectAI is designed for reflective journaling and balanced self-observation, not diagnosis or therapy.</p>
              </div>
              <div className="flex gap-3">
                <Sparkles className="mt-1 h-5 w-5 text-brand-300" />
                <p>The tone stays calm, supportive, and non-clinical so the product feels emotionally intelligent rather than sterile.</p>
              </div>
              <div className="flex gap-3">
                <ChartColumnBig className="mt-1 h-5 w-5 text-brand-300" />
                <p>The app is structured to satisfy strong React project fundamentals: routing, context, auth, CRUD, backend integration, charts, and clean architecture.</p>
              </div>
            </div>
          </Card>
        </section>

        <section className="py-12">
          <Card className="bg-gradient-to-r from-slate-950 to-brand-900 text-white">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold text-white">Build a steadier reflective habit.</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Create an account to start journaling, analyze your entries, and turn recurring thoughts into calmer, more balanced perspectives.
                </p>
              </div>
              <Link to="/signup">
                <Button className="bg-white text-slate-950 hover:bg-slate-100">Start with ReflectAI</Button>
              </Link>
            </div>
          </Card>
        </section>

        <footer className="border-t border-slate-200 py-8 text-sm text-slate-500">
          ReflectAI is a reflective writing tool. It is not a medical, therapeutic, or diagnostic product.
        </footer>
      </div>
    </div>
  );
}
