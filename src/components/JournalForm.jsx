import { useMemo, useState } from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { MoodSelector } from './ui/MoodSelector';
import { TagInput } from './ui/TagInput';
import { Textarea } from './ui/Textarea';

export function JournalForm({
  initialValues = {
    title: '',
    content: '',
    mood: '',
    tags: [],
    analysis: null,
  },
  onSubmit,
  submitLabel = 'Save entry',
  loading = false,
}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const wordCount = useMemo(
    () => values.content.trim().split(/\s+/).filter(Boolean).length,
    [values.content],
  );

  function validate() {
    const nextErrors = {};
    if (!values.title.trim()) nextErrors.title = 'A short title helps you revisit this entry later.';
    if (values.content.trim().length < 30) nextErrors.content = 'Write at least 30 characters for meaningful analysis.';
    if (!values.mood) nextErrors.mood = 'Select a mood to save the entry.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;
    onSubmit(values);
  }

  return (
    <Card>
      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          label="Entry title"
          placeholder="What feels most present right now?"
          value={values.title}
          error={errors.title}
          onChange={(event) => setValues((current) => ({ ...current, title: event.target.value }))}
        />
        <Textarea
          label="Journal entry"
          placeholder="Write openly about what happened, what you felt, what you noticed, and what thoughts keep repeating."
          value={values.content}
          error={errors.content}
          onChange={(event) => setValues((current) => ({ ...current, content: event.target.value }))}
        />
        <div className="flex justify-between text-xs text-slate-500">
          <span>ReflectAI uses Gemini to extract patterns and balanced reframes.</span>
          <span>{wordCount} words</span>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <MoodSelector
            value={values.mood}
            error={errors.mood}
            onChange={(event) => setValues((current) => ({ ...current, mood: event.target.value }))}
          />
          <div className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            ReflectAI highlights possible thinking patterns for reflection. It does not diagnose mental health conditions.
          </div>
        </div>
        <TagInput
          tags={values.tags}
          setTags={(tags) => setValues((current) => ({ ...current, tags }))}
        />
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </form>
    </Card>
  );
}
