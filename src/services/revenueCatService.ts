import { Platform } from 'react-native';
import Purchases, {
    CustomerInfo,
    PurchasesOffering,
    PurchasesPackage,
} from 'react-native-purchases';
import { ENTITLEMENT_ID, SubscriptionInfo, SubscriptionStatus } from '../types/subscription';

// RevenueCat API Keys - configure these in App Store Connect and RevenueCat dashboard
const REVENUECAT_API_KEY_IOS = process.env.EXPO_PUBLIC_REVENUECAT_API_KEY_IOS || '';
const REVENUECAT_API_KEY_ANDROID = process.env.EXPO_PUBLIC_REVENUECAT_API_KEY_ANDROID || '';

class RevenueCatService {
  private initialized = false;

  /**
   * Initialize RevenueCat SDK
   * Must be called before any other RevenueCat methods
   */
  async initialize(): Promise<void> {
    if (this.initialized) return;

    const apiKey = Platform.OS === 'ios' ? REVENUECAT_API_KEY_IOS : REVENUECAT_API_KEY_ANDROID;

    if (!apiKey) {
      console.warn('RevenueCat API key not configured');
      return;
    }

    try {
      Purchases.configure({ apiKey });
      this.initialized = true;
      console.log('RevenueCat initialized successfully');
    } catch (error) {
      console.error('Failed to initialize RevenueCat:', error);
    }
  }

  /**
   * Set the user ID for RevenueCat (called after login)
   */
  async login(userId: string): Promise<CustomerInfo | null> {
    try {
      const { customerInfo } = await Purchases.logIn(userId);
      return customerInfo;
    } catch (error) {
      console.error('RevenueCat login error:', error);
      return null;
    }
  }

  /**
   * Log out the current user from RevenueCat
   */
  async logout(): Promise<void> {
    try {
      await Purchases.logOut();
    } catch (error) {
      console.error('RevenueCat logout error:', error);
    }
  }

  /**
   * Get available subscription offerings
   */
  async getOfferings(): Promise<PurchasesOffering | null> {
    try {
      const offerings = await Purchases.getOfferings();
      return offerings.current;
    } catch (error) {
      console.error('Error fetching offerings:', error);
      return null;
    }
  }

  /**
   * Purchase a subscription package
   */
  async purchasePackage(pkg: PurchasesPackage): Promise<{
    success: boolean;
    customerInfo?: CustomerInfo;
    error?: string;
  }> {
    try {
      const { customerInfo } = await Purchases.purchasePackage(pkg);
      return { success: true, customerInfo };
    } catch (error: any) {
      if (error.userCancelled) {
        return { success: false, error: 'Purchase cancelled' };
      }
      console.error('Purchase error:', error);
      return { success: false, error: error.message || 'Purchase failed' };
    }
  }

  /**
   * Restore previous purchases
   */
  async restorePurchases(): Promise<{
    success: boolean;
    customerInfo?: CustomerInfo;
    error?: string;
  }> {
    try {
      const customerInfo = await Purchases.restorePurchases();
      return { success: true, customerInfo };
    } catch (error: any) {
      console.error('Restore error:', error);
      return { success: false, error: error.message || 'Restore failed' };
    }
  }

  /**
   * Get current subscription status
   */
  async getSubscriptionInfo(): Promise<SubscriptionInfo> {
    try {
      const customerInfo = await Purchases.getCustomerInfo();
      const entitlement = customerInfo.entitlements.active[ENTITLEMENT_ID];

      if (!entitlement) {
        return {
          isActive: false,
          status: 'expired',
          expirationDate: null,
          productIdentifier: null,
          willRenew: false,
        };
      }

      let status: SubscriptionStatus = 'active';
      if (entitlement.periodType === 'trial') {
        status = 'trial';
      }

      return {
        isActive: true,
        status,
        expirationDate: entitlement.expirationDate
          ? new Date(entitlement.expirationDate)
          : null,
        productIdentifier: entitlement.productIdentifier,
        willRenew: entitlement.willRenew,
      };
    } catch (error) {
      console.error('Error getting subscription info:', error);
      return {
        isActive: false,
        status: 'expired',
        expirationDate: null,
        productIdentifier: null,
        willRenew: false,
      };
    }
  }

  /**
   * Check if user has active subscription
   */
  async isSubscriptionActive(): Promise<boolean> {
    const info = await this.getSubscriptionInfo();
    return info.isActive;
  }

  /**
   * Add listener for customer info changes
   */
  addCustomerInfoUpdateListener(
    listener: (customerInfo: CustomerInfo) => void
  ): () => void {
    Purchases.addCustomerInfoUpdateListener(listener);
    return () => {
      // RevenueCat SDK handles cleanup internally
    };
  }
}

export const revenueCatService = new RevenueCatService();
