import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { JournalForm } from '@/components/JournalForm';
import { PageHeader } from '@/components/PageHeader';
import { BiasResultCard } from '@/components/ui/BiasResultCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { ReflectionPromptList } from '@/components/ui/ReflectionPromptList';
import { moodColors } from '@/data/constants';
import { useJournal } from '@/hooks/useJournal';
import { useToast } from '@/hooks/useToast';
import { formatDate } from '@/utils/date';

export function JournalDetailPage() {
  const { entryId } = useParams();
  const navigate = useNavigate();
  const { entries, editEntry, removeEntry } = useJournal();
  const { pushToast } = useToast();
  const [editing, setEditing] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const entry = useMemo(() => entries.find((item) => item.id === entryId), [entries, entryId]);

  if (!entry) {
    return (
      <EmptyState
        title="Entry not found"
        description="The journal entry you are looking for does not exist or is no longer available."
        action={
          <Link to="/app/history">
            <Button>Back to history</Button>
          </Link>
        }
      />
    );
  }

  async function handleEdit(values) {
    setSaving(true);
    try {
      await editEntry(entry.id, values, true);
      setEditing(false);
      pushToast({
        title: 'Entry updated',
        description: 'The analysis was refreshed using your latest writing.',
        variant: 'success',
      });
    } catch (error) {
      pushToast({
        title: 'Update failed',
        description: error.message || 'Unable to update this entry.',
        variant: 'error',
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await removeEntry(entry.id);
      pushToast({
        title: 'Entry deleted',
        description: 'The journal entry has been removed from your history.',
        variant: 'success',
      });
      navigate('/app/history');
    } catch (error) {
      pushToast({
        title: 'Delete failed',
        description: error.message || 'Unable to delete this entry.',
        variant: 'error',
      });
    } finally {
      setDeleting(false);
      setDeleteOpen(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Entry Detail"
        title={entry.title}
        description="Review the original writing, structured analysis, and balanced reframe in one place."
        action={
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setEditing((current) => !current)}>
              {editing ? 'Cancel edit' : 'Edit entry'}
            </Button>
            <Button variant="danger" onClick={() => setDeleteOpen(true)}>
              Delete
            </Button>
          </div>
        }
      />

      {editing ? (
        <JournalForm
          initialValues={{
            title: entry.title,
            content: entry.content,
            mood: entry.mood,
            tags: entry.tags || [],
            analysis: entry.analysis,
          }}
          onSubmit={handleEdit}
          submitLabel="Update and re-analyze"
          loading={saving}
        />
      ) : null}

      {!editing ? (
        <>
          <Card>
            <div className="flex flex-wrap items-center gap-3">
              <Badge className={moodColors[entry.mood] || ''}>{entry.mood}</Badge>
              <Badge>{formatDate(entry.createdAt)}</Badge>
              {entry.tags?.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
            <div className="mt-5 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <h2 className="text-lg font-semibold">Original entry</h2>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">{entry.content}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Summary</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">{entry.analysis?.summary}</p>
                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Emotional tone</p>
                  <p className="mt-2 text-sm text-slate-700">
                    {entry.analysis?.emotionalTone?.primary} with intensity {entry.analysis?.emotionalTone?.intensity}/5
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {entry.analysis?.emotionalTone?.secondary?.map((tone) => (
                      <Badge key={tone}>{tone}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Detected biases</h2>
            {entry.analysis?.detectedBiases?.length ? (
              entry.analysis.detectedBiases.map((bias) => <BiasResultCard key={`${entry.id}-${bias.name}`} bias={bias} />)
            ) : (
              <Card>
                <p className="text-sm leading-6 text-slate-600">
                  No strong cognitive bias pattern was detected in this entry. The writing may already be fairly balanced, or the signal may be subtle.
                </p>
              </Card>
            )}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <h3 className="text-lg font-semibold">Balanced reframe</h3>
              <div className="mt-4 space-y-4">
                {entry.analysis?.reframedThought?.original ? (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Original thought</p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{entry.analysis.reframedThought.original}</p>
                  </div>
                ) : null}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Balanced alternative</p>
                  <p className="mt-2 rounded-2xl bg-brand-50 p-4 text-sm leading-7 text-slate-700">
                    {entry.analysis?.reframedThought?.balanced}
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold">Encouraging note</h3>
              <p className="mt-4 text-sm leading-7 text-slate-700">{entry.analysis?.encouragement}</p>
              <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-xs leading-6 text-slate-500">
                ReflectAI offers reflective support for journaling. It does not diagnose mental health conditions.
              </p>
            </Card>
          </div>

          <ReflectionPromptList prompts={entry.analysis?.reflectionPrompts || []} />
        </>
      ) : null}

      <ConfirmDialog
        open={deleteOpen}
        title="Delete journal entry?"
        description="This action removes the entry and its saved analysis from Firestore."
        onCancel={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
}
