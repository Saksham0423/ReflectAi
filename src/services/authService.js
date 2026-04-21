import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';

export async function initAuthPersistence() {
  await setPersistence(auth, browserLocalPersistence);
}

export async function signup({ email, password, displayName }) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);

  if (displayName) {
    await updateProfile(credential.user, { displayName });
  }

  return credential.user;
}

export async function login({ email, password }) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

export async function logout() {
  await signOut(auth);
}

export async function updateDisplayName(displayName) {
  if (!auth.currentUser) return;
  await updateProfile(auth.currentUser, { displayName });
}
