import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const localConfigs = import.meta.glob('../firebase-applet-config.json', { eager: true });
const appletConfig = Object.values(localConfigs)[0]?.default || {};

const hasEnvConfig = Boolean(
  import.meta.env.VITE_FIRESTORE_API_KEY && import.meta.env.VITE_FIRESTORE_PROJECT_ID
);

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIRESTORE_API_KEY || appletConfig.apiKey,
  authDomain: import.meta.env.VITE_FIRESTORE_AUTH_DOMAIN || appletConfig.authDomain,
  projectId: import.meta.env.VITE_FIRESTORE_PROJECT_ID || appletConfig.projectId,
  storageBucket: import.meta.env.VITE_FIRESTORE_STORAGE_BUCKET || appletConfig.storageBucket,
  messagingSenderId:
    import.meta.env.VITE_FIRESTORE_MESSAGING_SENDER_ID || appletConfig.messagingSenderId,
  appId: import.meta.env.VITE_FIRESTORE_APP_ID || appletConfig.appId,
  measurementId: import.meta.env.VITE_FIRESTORE_MEASUREMENT_ID || appletConfig.measurementId,
};

const databaseId = hasEnvConfig
  ? import.meta.env.VITE_FIRESTORE_DATABASE_ID || '(default)'
  : import.meta.env.VITE_FIRESTORE_DATABASE_ID || appletConfig.firestoreDatabaseId || '(default)';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db =
  databaseId && databaseId !== '(default)' ? getFirestore(app, databaseId) : getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
