import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { Capacitor } from '@capacitor/core';
import { ErrorCode as GoogleSignInErrorCode, GoogleSignIn } from '@capawesome/capacitor-google-sign-in';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithCredential,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { auth, GOOGLE_WEB_CLIENT_ID, googleProvider } from '../lib/firebase';

let nativeGoogleInitPromise: Promise<void> | null = null;

function ensureNativeGoogleInitialized(): Promise<void> {
  if (!nativeGoogleInitPromise) {
    nativeGoogleInitPromise = GoogleSignIn.initialize({
      clientId: GOOGLE_WEB_CLIENT_ID,
    }).catch((err) => {
      nativeGoogleInitPromise = null;
      throw err;
    });
  }
  return nativeGoogleInitPromise;
}

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  signingIn: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<User | null> => {
    setSigningIn(true);
    setAuthError(null);
    try {
      if (Capacitor.isNativePlatform()) {
        await ensureNativeGoogleInitialized();
        const result = await GoogleSignIn.signIn();
        if (!result.idToken) {
          setAuthError('Google sign-in did not return an ID token. Please try again.');
          return null;
        }
        const credential = GoogleAuthProvider.credential(result.idToken);
        const cred = await signInWithCredential(auth, credential);
        return cred.user;
      }

      const cred = await signInWithPopup(auth, googleProvider);
      return cred.user;
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code: unknown }).code)
          : '';
      const message = err instanceof Error ? err.message : String(err ?? '');

      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request' ||
        code === GoogleSignInErrorCode.SignInCanceled
      ) {
        return null;
      }

      if (code === GoogleSignInErrorCode.NoCredentialAvailable) {
        setAuthError(
          'No Google account found on this phone. Add a Gmail account in Android Settings and try again.'
        );
      } else if (
        code === GoogleSignInErrorCode.ProviderConfigurationError ||
        message.includes('reauth failed') ||
        message.includes('DEVELOPER_ERROR') ||
        message.includes('[10]') ||
        message.includes('[16]')
      ) {
        setAuthError(
          'Android Google Sign-In is not registered yet. Add package com.nobic.play and the APK SHA-1 fingerprint in Firebase / Google Cloud Console.'
        );
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Popup was blocked by your browser. Please allow popups and try again.');
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          `This domain (${window.location.hostname}) is not authorized in Firebase Auth.`
        );
      } else if (code === 'auth/network-request-failed') {
        setAuthError('Network error during sign-in. Check your internet connection.');
      } else {
        setAuthError(
          code ? `Sign-in failed (${code}).` : message ? `Sign-in failed: ${message}` : 'Sign-in failed. Please try again.'
        );
      }
      return null;
    } finally {
      setSigningIn(false);
    }
  }, []);

  const signOutUser = useCallback(async (): Promise<void> => {
    setAuthError(null);
    try {
      if (Capacitor.isNativePlatform()) {
        await GoogleSignIn.signOut().catch(() => {
          // Ignore native credential clear errors so Firebase sign-out always completes.
        });
      }
      await signOut(auth);
    } catch {
      setAuthError('Could not sign out right now.');
    }
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  return (
    <AuthContext.Provider
      value={{
        authReady,
        user,
        signingIn,
        authError,
        signInWithGoogle,
        signOutUser,
        clearAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside FirebaseProvider');
  }
  return ctx;
}
