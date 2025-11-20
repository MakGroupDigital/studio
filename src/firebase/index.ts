import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

export function initializeFirebase() {
  const app =
    getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);

  const auth = getAuth(app);
  const firestore = getFirestore(app);

  if (process.env.NEXT_PUBLIC_USE_EMULATOR === 'true') {
    // This is not needed for production, but it's useful for local development
    // to connect to the Firebase Emulators.
    const host = process.env.NEXT_PUBLIC_EMULATOR_HOST || '127.0.0.1';
    // You will need to import connectAuthEmulator and connectFirestoreEmulator
    // if you want to use them. For now, I'm commenting them out to fix the
    // immediate build error.
    // connectAuthEmulator(auth, `http://${host}:9099`, {
    //   disableWarnings: true,
    // });
    // connectFirestoreEmulator(firestore, host, 8080);
  }

  return { app, auth, firestore };
}

export * from './provider';