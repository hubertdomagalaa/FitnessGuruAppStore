import { AuthError, Session, User } from '@supabase/supabase-js';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

// Custom error class for better error handling
export class AuthenticationError extends Error {
  code: string;
  isNetworkError: boolean;

  constructor(message: string, code: string, isNetworkError: boolean = false) {
    super(message);
    this.code = code;
    this.isNetworkError = isNetworkError;
    this.name = 'AuthenticationError';
  }
}

// Retry configuration
const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 2000;
const REQUEST_TIMEOUT_MS = 10000;

// Helper function to check if error is a network error
const isNetworkError = (error: unknown): boolean => {
  if (error instanceof Error) {
    const message = error.message.toLowerCase();
    return (
      message.includes('network request failed') ||
      message.includes('fetch failed') ||
      message.includes('network error') ||
      message.includes('timeout') ||
      message.includes('aborted')
    );
  }
  return false;
};

// Helper function to delay execution
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Retry wrapper for async operations
async function withRetry<T>(
  operation: () => Promise<T>,
  maxRetries: number = MAX_RETRIES
): Promise<T> {
  let lastError: unknown;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      // Create a timeout promise
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('Request timeout')), REQUEST_TIMEOUT_MS);
      });
      
      // Race between the operation and timeout
      const result = await Promise.race([operation(), timeoutPromise]);
      return result;
    } catch (error) {
      lastError = error;
      
      // Only retry on network errors
      if (isNetworkError(error) && attempt < maxRetries) {
        console.log(`Network error on attempt ${attempt}/${maxRetries}, retrying in ${RETRY_DELAY_MS}ms...`);
        await delay(RETRY_DELAY_MS);
        continue;
      }
      
      // Don't retry for auth errors (wrong password, etc.)
      throw error;
    }
  }
  
  throw lastError;
}

// Parse Supabase error into user-friendly message
function parseAuthError(error: AuthError | Error): AuthenticationError {
  const message = error.message.toLowerCase();
  
  if (isNetworkError(error)) {
    return new AuthenticationError(
      'Unable to connect. Please check your internet connection and try again.',
      'NETWORK_ERROR',
      true
    );
  }
  
  if (message.includes('invalid login credentials') || message.includes('invalid email or password')) {
    return new AuthenticationError(
      'Invalid email or password. Please try again.',
      'INVALID_CREDENTIALS'
    );
  }
  
  if (message.includes('email not confirmed')) {
    return new AuthenticationError(
      'Please confirm your email address before signing in.',
      'EMAIL_NOT_CONFIRMED'
    );
  }
  
  if (message.includes('user already registered') || message.includes('already exists')) {
    return new AuthenticationError(
      'An account with this email already exists.',
      'USER_EXISTS'
    );
  }
  
  if (message.includes('password') && message.includes('weak')) {
    return new AuthenticationError(
      'Password is too weak. Please use at least 6 characters.',
      'WEAK_PASSWORD'
    );
  }
  
  // Default error
  return new AuthenticationError(
    error.message || 'An unexpected error occurred. Please try again.',
    'UNKNOWN_ERROR'
  );
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await withRetry(async () => {
        return supabase.auth.signInWithPassword({
          email,
          password,
        });
      });
      
      if (error) throw parseAuthError(error);
    } catch (error) {
      if (error instanceof AuthenticationError) {
        throw error;
      }
      throw parseAuthError(error as Error);
    }
  };

  const signUp = async (email: string, password: string, name: string) => {
    try {
      const { data, error } = await withRetry(async () => {
        return supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              name,
            },
          },
        });
      });
      
      if (error) throw parseAuthError(error);
      
      // Create coach record after successful signup
      if (data.user) {
        const { error: insertError } = await withRetry(async () => {
          return supabase
            .from('coaches')
            .insert({
              id: data.user!.id,
              email: data.user!.email!,
              name: name,
            });
        });
        
        if (insertError) {
          console.error('Error creating coach record:', insertError);
          throw parseAuthError(insertError);
        }
      }
    } catch (error) {
      if (error instanceof AuthenticationError) {
        throw error;
      }
      throw parseAuthError(error as Error);
    }
  };

  const signOut = async () => {
    try {
      const { error } = await withRetry(async () => {
        return supabase.auth.signOut();
      });
      if (error) throw parseAuthError(error);
    } catch (error) {
      if (error instanceof AuthenticationError) {
        throw error;
      }
      throw parseAuthError(error as Error);
    }
  };

  const value = {
    user,
    session,
    loading,
    signIn,
    signUp,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}


