import { TranslationKeys } from './types';

export const en: TranslationKeys = {
  // Welcome Screen
  'welcome.title': 'FitnessGuru',
  'welcome.subtitle': 'The modern attendance and client management app built for fitness instructors, personal trainers, and coaches who want to focus on training, not admin work.',
  'welcome.sessionManagement': 'Session Management',
  'welcome.sessionManagementDesc': 'Schedule and manage all your training sessions in one place',
  'welcome.clientTracking': 'Client Tracking',
  'welcome.clientTrackingDesc': 'Monitor attendance, progress, and membership details',
  'welcome.analytics': 'Analytics & Insights',
  'welcome.analyticsDesc': 'Track performance metrics and grow your business',
  'welcome.paymentTracking': 'Payment Tracking',
  'welcome.paymentTrackingDesc': 'Never miss a payment with automated reminders',
  'welcome.getStarted': 'Get Started',
  'welcome.footer': 'Free to use • No credit card required',

  // Login Screen
  'login.welcomeBack': 'Welcome Back',
  'login.createAccount': 'Create Account',
  'login.signInTo': 'Sign in to continue to FitnessGuru',
  'login.startManaging': 'Start managing your clients today',
  'login.fullName': 'Full Name',
  'login.email': 'Email Address',
  'login.password': 'Password',
  'login.forgotPassword': 'Forgot password?',
  'login.signIn': 'Sign In',
  'login.noAccount': "Don't have an account?",
  'login.hasAccount': 'Already have an account?',
  'login.signUp': 'Sign up',
  'login.terms': "By continuing, you agree to FitnessGuru's Terms of Service and Privacy Policy",
  'login.back': 'Back',

  // Calendar Screen
  'calendar.title': 'FitnessGuru',
  'calendar.subtitle': 'Manage your sessions',
  'calendar.todaySessions': "Today's Sessions",
  'calendar.noSessions': 'No sessions scheduled for today',
  'calendar.createSession': 'Create Session',
  'calendar.swipeHint': 'Swipe to change months',

  // Profile Screen
  'profile.title': 'Profile',
  'profile.subtitle': 'Manage your account',
  'profile.sessions': 'Sessions',
  'profile.clients': 'Clients',
  'profile.privacySecurity': 'Privacy & Security',
  'profile.privacyDesc': 'Your data protection & security info',
  'profile.logout': 'Log Out',
  'profile.appInfo': 'FitnessGuru v1.0.0',
  'profile.madeFor': 'Made for coaches, by coaches',

  // Privacy Modal
  'privacy.title': 'Privacy & Security',
  'privacy.dataProtected': '🔒 Your Data is Protected',
  'privacy.secureStorage': 'All data stored securely in the cloud',
  'privacy.rlsEnabled': 'Advanced security protocols enabled',
  'privacy.accessControl': 'Only you can access your data',
  'privacy.encryption': 'Encrypted connections (HTTPS)',
  'privacy.noSharing': 'No data sharing with third parties',
  'privacy.clientsPrivate': "Your clients' information is private",
  'privacy.paymentsConfidential': 'Payment records are confidential',
  'privacy.dbSecurity': 'Database Security:',
  'privacy.coachIsolation': 'Each coach can only see their own clients',
  'privacy.sessionIsolation': 'Sessions are isolated per coach',
  'privacy.paymentProtection': 'Payment data is encrypted and protected',
  'privacy.authRequired': 'Authentication required for all actions',
  'privacy.priority': 'Your privacy is our priority!',
  'privacy.gotIt': 'Got it',



  // Clients Screen
  'clients.title': 'Clients',
  'clients.subtitle': '{0} total clients',
  'clients.searchPlaceholder': 'Search clients...',
  'clients.noClientsFound': 'No clients found',
  'clients.noClientsYet': 'No clients yet',
  'clients.addFirstClient': 'Add Your First Client',
  'clients.active': 'Active',
  'clients.noPhone': 'No phone number',
  'clients.noPhoneAlertTitle': 'No Phone',
  'clients.noPhoneAlertMessage': 'This client does not have a phone number.',
  'clients.allCategories': 'All',
  'clients.subcategoriesTitle': 'Groups in this category:',
  'clients.clientCountSuffix': 'clients',

  // Category Actions
  'category.createError': 'Failed to create category',
  'category.createSuccess': 'Category created!',
  'category.updateError': 'Failed to update category',
  'category.updateSuccess': 'Category updated!',
  'category.deleteTitle': 'Delete Category',
  'category.deleteConfirm': 'Are you sure you want to delete "{0}"?',
  'category.deleteError': 'Failed to delete category',
  'category.deleteSuccess': 'Category deleted',

  // Payment Alerts
  'payment.screenTitle': 'Payments',
  'payment.screenSubtitle': 'Track your revenue',
  'payment.totalCollected': 'Total Collected',
  'payment.overdue': 'Overdue',
  'payment.revenueTitle': 'Revenue (Last 2 Weeks)',
  'payment.bestDay': 'Best day: {0}',
  'payment.overduePayments': 'Overdue Payments',
  'payment.noData': 'No payment data yet',
  'payment.noDataDesc': 'Record your first payment to see stats',
  'payment.addPayment': 'Add Payment',
  'payment.addPaymentDesc': 'Record a payment received',
  'payment.addOverdue': 'Add Overdue',
  'payment.addOverdueDesc': 'Add amount owed by client',
  'payment.selectClient': 'Select Client',
  'payment.amount': 'Amount',
  'payment.chooseClient': 'Choose client...',
  'payment.errorSelectClient': 'Please select a client and enter an amount',

  // Payments
  'payment.markPaid': 'Mark Paid',
  'payment.markUnpaid': 'Mark as Unpaid',
  'payment.markConfirmTitle': 'Update Payment Status',
  'payment.markConfirmMessage': 'Are you sure you want to mark {0} as {1} for {2}?',
  'payment.confirm': 'Confirm',
  'payment.updateError': 'Failed to update payment status',
  'payment.updateSuccess': '{0} has been marked as {1}',
  'payment.statusPaid': 'paid',
  'payment.statusUnpaid': 'unpaid',



  // Common
  'common.ok': 'OK',
  'common.cancel': 'Cancel',
  'common.save': 'Save',
  'common.delete': 'Delete',
  'common.edit': 'Edit',
  'common.close': 'Close',
  'common.clear': 'Clear',
  'common.confirm': 'Confirm',

  // Task Board
  'tasks.title': 'Task Board',
  'tasks.subtitle': '{0} tasks to do',
  'tasks.deleteTitle': 'Delete Task',
  'tasks.deleteConfirm': 'Are you sure you want to delete "{0}"?',
  'tasks.clearCompletedTitle': 'Clear Completed',
  'tasks.clearCompletedConfirm': 'Are you sure you want to delete all completed tasks? This cannot be undone.',
  'tasks.sectionToday': 'Today',
  'tasks.sectionUpcoming': 'Upcoming',
  'tasks.sectionNoDate': 'No Date',
  'tasks.sectionCompleted': 'Completed',
  'tasks.emptyToday': 'All clear! Add a new task',
  'tasks.hint': '💡 Hold a task to delete',

  // Tab Navigation
  'tab.calendar': 'Calendar',
  'tab.clients': 'Clients',
  'tab.payments': 'Payments',
  'tab.tasks': 'Tasks',
  'tab.profile': 'Profile',

};
