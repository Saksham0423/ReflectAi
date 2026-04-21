import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { JournalForm } from '@/components/JournalForm';
import { PageHeader } from '@/components/PageHeader';
import { useJournal } from '@/hooks/useJournal';
import { useToast } from '@/hooks/useToast';

export function NewJournalEntryPage() {
  const { addEntry } = useJournal();
  const { pushToast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(values) {
    setLoading(true);
    try {
      const id = await addEntry(values);
      pushToast({
        title: 'Entry saved',
        description: 'Your journal entry was analyzed and added to your history.',
        variant: 'success',
      });
      navigate(`/app/history/${id}`);
    } catch (error) {
      pushToast({
        title: 'Save failed',
        description: error.message || 'Unable to save your entry right now.',
        variant: 'error',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="New Entry"
        title="Write a new reflection"
        description="Capture your thoughts clearly and let ReflectAI return a calm, structured analysis."
      />
      <JournalForm onSubmit={handleSubmit} loading={loading} submitLabel="Analyze and save entry" />
    </div>
  );
}
