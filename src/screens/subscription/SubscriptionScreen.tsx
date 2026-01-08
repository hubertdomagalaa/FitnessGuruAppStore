import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { PurchasesPackage } from 'react-native-purchases';
import Animated, { FadeInUp } from 'react-native-reanimated';
import SuccessModal from '../../components/ui/SuccessModal';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { revenueCatService } from '../../services/revenueCatService';
import { colors } from '../../theme/colors';

export default function SubscriptionScreen({ navigation }: any) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [offerings, setOfferings] = useState<{
    monthly?: PurchasesPackage;
    yearly?: PurchasesPackage;
  }>({});
  const [loadingOfferings, setLoadingOfferings] = useState(true);

  // Fetch available subscription packages on mount
  const fetchOfferings = useCallback(async () => {
    setLoadingOfferings(true);
    try {
      // Login to RevenueCat with user ID
      if (user?.id) {
        await revenueCatService.login(user.id);
      }

      const offering = await revenueCatService.getOfferings();
      
      if (offering) {
        const packages: { monthly?: PurchasesPackage; yearly?: PurchasesPackage } = {};
        
        offering.availablePackages.forEach((pkg) => {
          if (pkg.packageType === 'MONTHLY') {
            packages.monthly = pkg;
          } else if (pkg.packageType === 'ANNUAL') {
            packages.yearly = pkg;
          }
        });
        
        setOfferings(packages);
      }
    } catch (error) {
      console.error('Error fetching offerings:', error);
    } finally {
      setLoadingOfferings(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchOfferings();
  }, [fetchOfferings]);

  const handleSubscribe = async (plan: 'monthly' | 'yearly') => {
    const pkg = plan === 'monthly' ? offerings.monthly : offerings.yearly;
    
    if (!pkg) {
      Alert.alert('Error', 'Subscription package not available');
      return;
    }

    if (!user) {
      Alert.alert('Error', 'You must be logged in to subscribe');
      return;
    }

    setLoading(true);

    try {
      const result = await revenueCatService.purchasePackage(pkg);

      if (result.success) {
        console.log('Purchase successful!');
        setShowSuccessModal(true);
      } else if (result.error && result.error !== 'Purchase cancelled') {
        Alert.alert(t('subscription.error'), result.error);
      }
    } catch (error: any) {
      console.error('Purchase error:', error);
      Alert.alert(
        t('subscription.error'),
        error.message || t('subscription.errorMessage')
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRestorePurchases = async () => {
    setRestoring(true);
    try {
      const result = await revenueCatService.restorePurchases();
      
      if (result.success && result.customerInfo) {
        const isActive = Object.keys(result.customerInfo.entitlements.active).length > 0;
        
        if (isActive) {
          Alert.alert(
            t('subscription.restored'),
            t('subscription.restoredMessage')
          );
          navigation.goBack();
        } else {
          Alert.alert(
            t('subscription.noPurchases'),
            t('subscription.noPurchasesMessage')
          );
        }
      } else {
        Alert.alert(t('subscription.error'), result.error || 'Restore failed');
      }
    } catch (error: any) {
      console.error('Restore error:', error);
      Alert.alert(t('subscription.error'), error.message || 'Restore failed');
    } finally {
      setRestoring(false);
    }
  };

  // Format price display
  const getMonthlyPrice = () => {
    if (offerings.monthly) {
      return offerings.monthly.product.priceString;
    }
    return '39 zł';
  };

  const getYearlyPrice = () => {
    if (offerings.yearly) {
      return offerings.yearly.product.priceString;
    }
    return '390 zł';
  };

  return (
    <>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.closeButton}
          >
            <Ionicons name="close" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* App Icon */}
        <Animated.View entering={FadeInUp.delay(50)} style={styles.iconContainer}>
          <Image
            source={require('../../../assets/images/icon.png')}
            style={styles.appIcon}
          />
        </Animated.View>

        {/* Title */}
        <Animated.View entering={FadeInUp.delay(100)} style={styles.titleContainer}>
          <Text style={styles.title}>{t('subscription.title')}</Text>
          <Text style={styles.subtitle}>
            {t('subscription.subtitle')}
          </Text>
        </Animated.View>

        {loadingOfferings ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.loadingText}>Loading subscription options...</Text>
          </View>
        ) : (
          <>
            {/* Monthly Plan */}
            <Animated.View entering={FadeInUp.delay(150)} style={styles.planCard}>
              <View style={styles.planHeader}>
                <View>
                  <Text style={styles.planName}>{t('subscription.monthly')}</Text>
                  <Text style={styles.planPrice}>
                    {getMonthlyPrice()}
                    <Text style={styles.planPeriod}>/{t('subscription.month')}</Text>
                  </Text>
                </View>
                <View style={styles.planBadge}>
                  <Text style={styles.planBadgeText}>⚡ {t('subscription.flexible')}</Text>
                </View>
              </View>
              <TouchableOpacity
                style={[styles.planButton, loading && styles.planButtonDisabled]}
                onPress={() => handleSubscribe('monthly')}
                disabled={loading || !offerings.monthly}
              >
                {loading ? (
                  <ActivityIndicator color={colors.background} />
                ) : (
                  <Text style={styles.planButtonText}>{t('subscription.subscribeMonthly')}</Text>
                )}
              </TouchableOpacity>
            </Animated.View>

            {/* Yearly Plan */}
            <Animated.View
              entering={FadeInUp.delay(200)}
              style={[styles.planCard, styles.planCardFeatured]}
            >
              <View style={styles.featuredBadge}>
                <Text style={styles.featuredBadgeText}>🔥 {t('subscription.bestValue')}</Text>
              </View>
              <View style={styles.planHeader}>
                <View>
                  <Text style={styles.planName}>{t('subscription.annual')}</Text>
                  <Text style={styles.planPrice}>
                    {getYearlyPrice()}
                    <Text style={styles.planPeriod}>/{t('subscription.year')}</Text>
                  </Text>
                  <Text style={styles.planSavings}>{t('subscription.save78')}</Text>
                </View>
              </View>
              <TouchableOpacity
                style={[
                  styles.planButton,
                  styles.planButtonFeatured,
                  loading && styles.planButtonDisabled,
                ]}
                onPress={() => handleSubscribe('yearly')}
                disabled={loading || !offerings.yearly}
              >
                {loading ? (
                  <ActivityIndicator color={colors.background} />
                ) : (
                  <Text style={styles.planButtonText}>{t('subscription.subscribeYearly')}</Text>
                )}
              </TouchableOpacity>
            </Animated.View>
          </>
        )}

        {/* Features List */}
        <Animated.View entering={FadeInUp.delay(250)} style={styles.features}>
          <Text style={styles.featuresTitle}>{t('subscription.included')}:</Text>

          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
            <Text style={styles.featureText}>{t('subscription.unlimitedClients')}</Text>
          </View>

          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
            <Text style={styles.featureText}>{t('subscription.analytics')}</Text>
          </View>

          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
            <Text style={styles.featureText}>{t('subscription.paymentTracking')}</Text>
          </View>

          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
            <Text style={styles.featureText}>{t('subscription.customColors')}</Text>
          </View>

          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
            <Text style={styles.featureText}>{t('subscription.prioritySupport')}</Text>
          </View>

          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
            <Text style={styles.featureText}>{t('subscription.exportData')}</Text>
          </View>
        </Animated.View>

        {/* Restore Purchases Button */}
        <Animated.View entering={FadeInUp.delay(300)}>
          <TouchableOpacity
            style={styles.restoreButton}
            onPress={handleRestorePurchases}
            disabled={restoring}
          >
            {restoring ? (
              <ActivityIndicator color={colors.primary} size="small" />
            ) : (
              <Text style={styles.restoreButtonText}>{t('subscription.restorePurchases')}</Text>
            )}
          </TouchableOpacity>
        </Animated.View>

        {/* Footer */}
        <Text style={styles.footer}>
          {t('subscription.footerRevenueCat')}
        </Text>
      </ScrollView>

      {/* Success Modal */}
      <SuccessModal
        visible={showSuccessModal}
        message="🎉 Your subscription is now active! Unlock all features and grow your fitness business!"
        onClose={() => {
          setShowSuccessModal(false);
          navigation.goBack();
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 16,
    paddingTop: 48,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    marginVertical: 24,
  },
  appIcon: {
    width: 80,
    height: 80,
    borderRadius: 20,
  },
  titleContainer: {
    alignItems: 'center',
    paddingHorizontal: 32,
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Poppins-Bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: colors.textSecondary,
    fontSize: 14,
  },
  planCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  planCardFeatured: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  featuredBadge: {
    position: 'absolute',
    top: -12,
    alignSelf: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
  },
  featuredBadgeText: {
    fontSize: 12,
    fontFamily: 'Poppins-Bold',
    color: colors.background,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  planName: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  planPrice: {
    fontSize: 32,
    fontFamily: 'Poppins-Bold',
    color: colors.primary,
  },
  planPeriod: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  planSavings: {
    fontSize: 14,
    color: colors.warning,
    marginTop: 4,
  },
  planBadge: {
    backgroundColor: colors.muted,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  planBadgeText: {
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
    color: colors.textPrimary,
  },
  planButton: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  planButtonFeatured: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  planButtonDisabled: {
    opacity: 0.6,
  },
  planButtonText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: colors.background,
  },
  features: {
    marginHorizontal: 16,
    marginVertical: 24,
    padding: 20,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  featuresTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  featureText: {
    fontSize: 15,
    color: colors.textSecondary,
  },
  restoreButton: {
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  restoreButtonText: {
    fontSize: 14,
    color: colors.primary,
    fontFamily: 'Poppins-SemiBold',
  },
  footer: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    marginHorizontal: 32,
    marginBottom: 40,
    lineHeight: 18,
  },
});
