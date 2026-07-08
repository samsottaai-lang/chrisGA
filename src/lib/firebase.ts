import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "gen-lang-client-0239971039",
  appId: "1:964097649000:web:a5cbf829f9fb4c2dde0edd",
  apiKey: "AIzaSyDMAXK-z3oQn89fljFDYAIimCHI0FRHimw",
  authDomain: "gen-lang-client-0239971039.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-7202ccb5-b015-4b9d-89b5-346362f0c446",
  storageBucket: "gen-lang-client-0239971039.firebasestorage.app",
  messagingSenderId: "964097649000"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
