import { Card } from './Card';

export function ReflectionPromptList({ prompts }) {
  return (
    <Card>
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Reflection prompts</h3>
        <ul className="space-y-3">
          {prompts.map((prompt, index) => (
            <li key={prompt} className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
              <span className="mr-2 font-semibold text-brand-600">0{index + 1}</span>
              {prompt}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
