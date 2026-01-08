export type Language = 'en' | 'pl' | 'de' | 'fr' | 'es' | 'it';

export interface TranslationKeys {
  // Welcome Screen
  'welcome.title': string;
  'welcome.subtitle': string;
  'welcome.sessionManagement': string;
  'welcome.sessionManagementDesc': string;
  'welcome.clientTracking': string;
  'welcome.clientTrackingDesc': string;
  'welcome.analytics': string;
  'welcome.analyticsDesc': string;
  'welcome.paymentTracking': string;
  'welcome.paymentTrackingDesc': string;
  'welcome.getStarted': string;
  'welcome.footer': string;

  // Login Screen
  'login.welcomeBack': string;
  'login.createAccount': string;
  'login.signInTo': string;
  'login.startManaging': string;
  'login.fullName': string;
  'login.email': string;
  'login.password': string;
  'login.forgotPassword': string;
  'login.signIn': string;
  'login.noAccount': string;
  'login.hasAccount': string;
  'login.signUp': string;
  'login.terms': string;
  'login.back': string;

  // Calendar Screen
  'calendar.title': string;
  'calendar.subtitle': string;
  'calendar.todaySessions': string;
  'calendar.noSessions': string;
  'calendar.createSession': string;
  'calendar.swipeHint': string;

  // Profile Screen
  'profile.title': string;
  'profile.subtitle': string;
  'profile.sessions': string;
  'profile.clients': string;
  'profile.subscription': string;
  'profile.freePlan': string;
  'profile.upgradeDesc': string;
  'profile.upgradeToPro': string;
  'profile.privacySecurity': string;
  'profile.privacyDesc': string;
  'profile.logout': string;
  'profile.appInfo': string;
  'profile.madeFor': string;

  // Privacy Modal
  'privacy.title': string;
  'privacy.dataProtected': string;
  'privacy.secureStorage': string;
  'privacy.rlsEnabled': string;
  'privacy.accessControl': string;
  'privacy.encryption': string;
  'privacy.noSharing': string;
  'privacy.clientsPrivate': string;
  'privacy.paymentsConfidential': string;
  'privacy.dbSecurity': string;
  'privacy.coachIsolation': string;
  'privacy.sessionIsolation': string;
  'privacy.paymentProtection': string;
  'privacy.authRequired': string;
  'privacy.priority': string;
  'privacy.gotIt': string;



  // Subscription Screen
  'subscription.title': string;
  'subscription.subtitle': string;
  'subscription.monthly': string;
  'subscription.annual': string;
  'subscription.month': string;
  'subscription.year': string;
  'subscription.flexible': string;
  'subscription.bestValue': string;
  'subscription.save78': string;
  'subscription.subscribeMonthly': string;
  'subscription.subscribeYearly': string;
  'subscription.included': string;
  'subscription.unlimitedClients': string;
  'subscription.analytics': string;
  'subscription.paymentTracking': string;
  'subscription.customColors': string;
  'subscription.prioritySupport': string;
  'subscription.exportData': string;
  'subscription.paymentMethods': string;
  'subscription.card': string;
  'subscription.footer': string;
  'subscription.footerRevenueCat': string;
  'subscription.restorePurchases': string;
  'subscription.restored': string;
  'subscription.restoredMessage': string;
  'subscription.noPurchases': string;
  'subscription.noPurchasesMessage': string;
  'subscription.success': string;
  'subscription.successMessage': string;
  'subscription.error': string;
  'subscription.errorMessage': string;
  'subscription.expired': string;
  'subscription.expiredMessage': string;
  'subscription.trialActive': string;
  'subscription.subscriptionActive': string;
  'subscription.daysRemaining': string;
  'subscription.renew': string;

  // Clients Screen
  'clients.title': string;
  'clients.subtitle': string; // "{0} total clients"
  'clients.searchPlaceholder': string;
  'clients.noClientsFound': string;
  'clients.noClientsYet': string;
  'clients.addFirstClient': string;
  'clients.active': string;
  'clients.noPhone': string;
  'clients.noPhoneAlertTitle': string;
  'clients.noPhoneAlertMessage': string;
  'clients.allCategories': string;
  'clients.subcategoriesTitle': string;
  'clients.clientCountSuffix': string; // "clients" or "klientów"

  // Category Actions
  'category.createError': string;
  'category.createSuccess': string;
  'category.updateError': string;
  'category.updateSuccess': string;
  'category.deleteTitle': string;
  'category.deleteConfirm': string;
  'category.deleteError': string;
  'category.deleteSuccess': string;

  // Payment Alerts
  'payment.screenTitle': string;
  'payment.screenSubtitle': string;
  'payment.totalCollected': string;
  'payment.overdue': string;
  'payment.revenueTitle': string;
  'payment.bestDay': string;
  'payment.overduePayments': string;
  'payment.noData': string;
  'payment.noDataDesc': string;
  'payment.addPayment': string;
  'payment.addPaymentDesc': string;
  'payment.addOverdue': string;
  'payment.addOverdueDesc': string;
  'payment.selectClient': string;
  'payment.amount': string;
  'payment.chooseClient': string;
  'payment.errorSelectClient': string;

  // Payments
  'payment.markPaid': string;
  'payment.markUnpaid': string;
  'payment.markConfirmTitle': string;
  'payment.markConfirmMessage': string;
  'payment.confirm': string;
  'payment.updateError': string;
  'payment.updateSuccess': string;
  'payment.statusPaid': string;
  'payment.statusUnpaid': string;



  // Common
  'common.ok': string;
  'common.cancel': string;
  'common.save': string;
  'common.delete': string;
  'common.edit': string;
  'common.close': string;
  'common.clear': string;
  'common.confirm': string;

  // Task Board
  'tasks.title': string;
  'tasks.subtitle': string; // "{0} tasks to do"
  'tasks.deleteTitle': string;
  'tasks.deleteConfirm': string;
  'tasks.clearCompletedTitle': string;
  'tasks.clearCompletedConfirm': string;
  'tasks.sectionToday': string;
  'tasks.sectionUpcoming': string;
  'tasks.sectionNoDate': string;
  'tasks.sectionCompleted': string;
  'tasks.emptyToday': string;
  'tasks.hint': string;

  // Tab Navigation
  'tab.calendar': string;
  'tab.clients': string;
  'tab.payments': string;
  'tab.tasks': string;
  'tab.profile': string;

  // Trial Banner
  'trial.endingSoon': string;
  'trial.daysLeft': string;
  'trial.tapToUpgrade': string;
  'trial.expired': string;
  'trial.subscribeNow': string;
}
