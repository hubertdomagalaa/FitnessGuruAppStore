// RevenueCat Types for FitnessGuru

export type SubscriptionStatus = 'trial' | 'active' | 'expired' | 'cancelled';

export interface SubscriptionInfo {
  isActive: boolean;
  status: SubscriptionStatus;
  expirationDate: Date | null;
  productIdentifier: string | null;
  willRenew: boolean;
}

export interface Product {
  identifier: string;
  title: string;
  description: string;
  price: number;
  priceString: string;
  currencyCode: string;
  subscriptionPeriod: 'monthly' | 'yearly';
}

// RevenueCat Product Identifiers (configured in App Store Connect + RevenueCat dashboard)
export const PRODUCT_IDENTIFIERS = {
  MONTHLY: 'fitnessguru_pro_monthly',
  YEARLY: 'fitnessguru_pro_yearly',
} as const;

// RevenueCat Entitlement Identifier
export const ENTITLEMENT_ID = 'pro';
