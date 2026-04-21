import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  updateDoc,
  where,
  query,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

const journalsRef = collection(db, 'journalEntries');

function toMillis(timestamp) {
  if (!timestamp) return 0;
  if (typeof timestamp.toMillis === 'function') return timestamp.toMillis();
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return Number.isNaN(date?.getTime?.()) ? 0 : date.getTime();
}

export async function createJournalEntry(entry) {
  const payload = {
    ...entry,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const document = await addDoc(journalsRef, payload);
  return document.id;
}

export async function getJournalEntries(userId) {
  const journalQuery = query(journalsRef, where('userId', '==', userId));
  const snapshot = await getDocs(journalQuery);

  return snapshot.docs
    .map((item) => ({
      id: item.id,
      ...item.data(),
    }))
    .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
}

export async function getJournalEntryById(id) {
  const snapshot = await getDoc(doc(db, 'journalEntries', id));
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
}

export async function updateJournalEntry(id, updates) {
  await updateDoc(doc(db, 'journalEntries', id), {
    ...updates,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteJournalEntry(id) {
  await deleteDoc(doc(db, 'journalEntries', id));
}
