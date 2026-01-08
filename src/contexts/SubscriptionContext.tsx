import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { revenueCatService } from '../services/revenueCatService';
import { useAuth } from './AuthContext';

// Limits for FREE users
const FREE_LIMITS = {
  clients: 10,
  sessionsPerMonth: 30,
  categories: 2,
};

interface SubscriptionState {
  isPro: boolean;
  isLoading: boolean;
  
  // Usage tracking
  clientsUsed: number;
  sessionsUsed: number;
  categoriesUsed: number;
  
  // Limits
  clientsLimit: number;
  sessionsLimit: number;
  categoriesLimit: number;
  
  // Check functions
  canAddClient: () => boolean;
  canAddSession: () => boolean;
  canAddCategory: () => boolean;
  
  // Increment usage
  incrementClients: () => void;
  incrementSessions: () => void;
  incrementCategories: () => void;
  
  // Refresh subscription status
  refreshSubscription: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionState | undefined>(undefined);

export const SubscriptionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [isPro, setIsPro] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Usage counters (in production, fetch from database)
  const [clientsUsed, setClientsUsed] = useState(0);
  const [sessionsUsed, setSessionsUsed] = useState(0);
  const [categoriesUsed, setCategoriesUsed] = useState(0);

  // Check subscription status
  const refreshSubscription = useCallback(async () => {
    setIsLoading(true);
    try {
      const subscriptionInfo = await revenueCatService.getSubscriptionInfo();
      setIsPro(subscriptionInfo.isActive);
    } catch (error) {
      console.error('Error checking subscription:', error);
      setIsPro(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      refreshSubscription();
    }
  }, [user, refreshSubscription]);

  // Limits based on subscription
  const clientsLimit = isPro ? Infinity : FREE_LIMITS.clients;
  const sessionsLimit = isPro ? Infinity : FREE_LIMITS.sessionsPerMonth;
  const categoriesLimit = isPro ? Infinity : FREE_LIMITS.categories;

  // Check functions
  const canAddClient = () => clientsUsed < clientsLimit;
  const canAddSession = () => sessionsUsed < sessionsLimit;
  const canAddCategory = () => categoriesUsed < categoriesLimit;

  // Increment functions
  const incrementClients = () => setClientsUsed(prev => prev + 1);
  const incrementSessions = () => setSessionsUsed(prev => prev + 1);
  const incrementCategories = () => setCategoriesUsed(prev => prev + 1);

  return (
    <SubscriptionContext.Provider
      value={{
        isPro,
        isLoading,
        clientsUsed,
        sessionsUsed,
        categoriesUsed,
        clientsLimit,
        sessionsLimit,
        categoriesLimit,
        canAddClient,
        canAddSession,
        canAddCategory,
        incrementClients,
        incrementSessions,
        incrementCategories,
        refreshSubscription,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};
