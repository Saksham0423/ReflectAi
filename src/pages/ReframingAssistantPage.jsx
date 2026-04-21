import { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { BiasResultCard } from '@/components/ui/BiasResultCard';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ReflectionPromptList } from '@/components/ui/ReflectionPromptList';
import { Textarea } from '@/components/ui/Textarea';
import { analyzeThought } from '@/services/geminiService';

export function ReframingAssistantPage() {
  const [thought, setThought] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function handleAnalyze(event) {
    event.preventDefault();
    setLoading(true);
    const analysis = await analyzeThought(thought);
    setResult(analysis);
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Reframing Assistant"
        title="Quickly reframe one difficult thought"
        description="Use this lightweight assistant when you want a balanced alternative without writing a full journal entry."
      />

      <Card>
        <form className="space-y-4" onSubmit={handleAnalyze}>
          <Textarea
            label="Thought to examine"
            placeholder="Example: I did badly on one assignment, so I’m probably not good enough for this course."
            value={thought}
            onChange={(event) => setThought(event.target.value)}
          />
          <Button type="submit" loading={loading} disabled={thought.trim().length < 10}>
            Analyze thought
          </Button>
        </form>
      </Card>

      {result ? (
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold">Balanced reframe</h2>
            <p className="mt-4 rounded-2xl bg-brand-50 p-4 text-sm leading-7 text-slate-700">
              {result.reframedThought?.balanced}
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-600">{result.encouragement}</p>
          </Card>

          {result.detectedBiases?.length ? (
            result.detectedBiases.map((bias) => <BiasResultCard key={`reframe-${bias.name}`} bias={bias} />)
          ) : (
            <Card>
              <p className="text-sm leading-6 text-slate-600">
                No clear bias was detected. The thought may still benefit from slowing down and checking what is clearly true versus what is being assumed.
              </p>
            </Card>
          )}

          <ReflectionPromptList prompts={result.reflectionPrompts || []} />
        </div>
      ) : null}
    </div>
  );
}
