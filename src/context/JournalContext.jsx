import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';
import {
  createJournalEntry,
  deleteJournalEntry,
  getJournalEntries,
  updateJournalEntry,
} from '@/services/journalService';
import { analyzeJournalEntry } from '@/services/geminiService';

const JournalContext = createContext(null);

export function JournalProvider({ children }) {
  const { user } = useAuth();
  const [entries, setEntries] = useState([]);
  const [loadingEntries, setLoadingEntries] = useState(false);
  const [entryError, setEntryError] = useState('');

  useEffect(() => {
    if (!user) {
      setEntries([]);
      return;
    }

    async function loadEntries() {
      setLoadingEntries(true);
      setEntryError('');

      try {
        const result = await getJournalEntries(user.uid);
        setEntries(result);
      } catch (error) {
        setEntryError(error.message || 'Unable to load journal entries.');
      } finally {
        setLoadingEntries(false);
      }
    }

    loadEntries();
  }, [user]);

  async function refreshEntries() {
    if (!user) return;
    const result = await getJournalEntries(user.uid);
    setEntries(result);
  }

  async function addEntry(values) {
    const analysis = await analyzeJournalEntry(values);
    const id = await createJournalEntry({
      ...values,
      userId: user.uid,
      analysis,
    });
    await refreshEntries();
    return id;
  }

  async function editEntry(id, values, rerunAnalysis = false) {
    const nextAnalysis = rerunAnalysis ? await analyzeJournalEntry(values) : values.analysis;
    await updateJournalEntry(id, {
      ...values,
      analysis: nextAnalysis,
    });
    await refreshEntries();
  }

  async function removeEntry(id) {
    await deleteJournalEntry(id);
    await refreshEntries();
  }

  const value = useMemo(
    () => ({
      entries,
      loadingEntries,
      entryError,
      refreshEntries,
      addEntry,
      editEntry,
      removeEntry,
    }),
    [entries, loadingEntries, entryError],
  );

  return <JournalContext.Provider value={value}>{children}</JournalContext.Provider>;
}

export function useJournal() {
  const context = useContext(JournalContext);
  if (!context) throw new Error('useJournal must be used within JournalProvider');
  return context;
}
