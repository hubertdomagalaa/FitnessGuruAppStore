import { TranslationKeys } from './types';

export const fr: TranslationKeys = {
  // Welcome Screen
  'welcome.title': 'FitnessGuru',
  'welcome.subtitle': 'L\'application moderne de gestion des présences et des clients conçue pour les instructeurs de fitness, les entraîneurs personnels et les coachs qui veulent se concentrer sur l\'entraînement, pas sur l\'administration.',
  'welcome.sessionManagement': 'Gestion des Sessions',
  'welcome.sessionManagementDesc': 'Planifiez et gérez toutes vos sessions d\'entraînement en un seul endroit',
  'welcome.clientTracking': 'Suivi des Clients',
  'welcome.clientTrackingDesc': 'Surveillez la présence, les progrès et les détails de l\'adhésion',
  'welcome.analytics': 'Analyses et Informations',
  'welcome.analyticsDesc': 'Suivez les indicateurs de performance et développez votre activité',
  'welcome.paymentTracking': 'Suivi des Paiements',
  'welcome.paymentTrackingDesc': 'Ne manquez jamais un paiement grâce aux rappels automatisés',
  'welcome.getStarted': 'Commencer',
  'welcome.footer': 'Gratuit à utiliser • Aucune carte de crédit requise',

  // Login Screen
  'login.welcomeBack': 'Bon retour',
  'login.createAccount': 'Créer un Compte',
  'login.signInTo': 'Connectez-vous pour continuer',
  'login.startManaging': 'Commencez à gérer vos clients aujourd\'hui',
  'login.fullName': 'Nom Complet',
  'login.email': 'Adresse Email',
  'login.password': 'Mot de passe',
  'login.forgotPassword': 'Mot de passe oublié ?',
  'login.signIn': 'Se connecter',
  'login.noAccount': 'Pas de compte ?',
  'login.hasAccount': 'Vous avez déjà un compte ?',
  'login.signUp': 'S\'inscrire',
  'login.terms': 'En continuant, vous acceptez les Conditions d\'Utilisation et la Politique de Confidentialité',
  'login.back': 'Retour',

  // Calendar Screen
  'calendar.title': 'FitnessGuru',
  'calendar.subtitle': 'Gérez vos sessions',
  'calendar.todaySessions': 'Sessions du Jour',
  'calendar.noSessions': 'Aucune session prévue pour aujourd\'hui',
  'calendar.createSession': 'Créer une Session',
  'calendar.swipeHint': 'Glissez pour changer de mois',

  // Profile Screen
  'profile.title': 'Profil',
  'profile.subtitle': 'Gérez votre compte',
  'profile.sessions': 'Sessions',
  'profile.clients': 'Clients',
  'profile.privacySecurity': 'Confidentialité et Sécurité',
  'profile.privacyDesc': 'Vos informations de protection des données et de sécurité',
  'profile.logout': 'Se déconnecter',
  'profile.appInfo': 'FitnessGuru v1.0.0',
  'profile.madeFor': 'Fait pour les coachs, par des coachs',

  // Privacy Modal
  'privacy.title': 'Confidentialité et Sécurité',
  'privacy.dataProtected': '🔒 Vos données sont protégées',
  'privacy.secureStorage': 'Toutes les données stockées en toute sécurité dans le cloud',
  'privacy.rlsEnabled': 'Protocoles de sécurité avancés activés',
  'privacy.accessControl': 'Seul vous pouvez accéder à vos données',
  'privacy.encryption': 'Connexions chiffrées (HTTPS)',
  'privacy.noSharing': 'Aucun partage de données avec des tiers',
  'privacy.clientsPrivate': 'Les informations de vos clients sont privées',
  'privacy.paymentsConfidential': 'Les enregistrements de paiement sont confidentiels',
  'privacy.dbSecurity': 'Sécurité de la Base de Données :',
  'privacy.coachIsolation': 'Chaque coach ne peut voir que ses propres clients',
  'privacy.sessionIsolation': 'Les sessions sont isolées par coach',
  'privacy.paymentProtection': 'Les données de paiement sont chiffrées et protégées',
  'privacy.authRequired': 'Authentification requise pour toutes les actions',
  'privacy.priority': 'Votre vie privée est notre priorité !',
  'privacy.gotIt': 'Compris',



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
  'payment.markPaid': 'Mark as Paid',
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
  'common.cancel': 'Annuler',
  'common.save': 'Enregistrer',
  'common.delete': 'Supprimer',
  'common.edit': 'Modifier',
  'common.close': 'Fermer',
  'common.clear': 'Effacer',
  'common.confirm': 'Confirmer',

  // Task Board
  'tasks.title': 'Tableau des Tâches',
  'tasks.subtitle': '{0} tâches à faire',
  'tasks.deleteTitle': 'Supprimer la Tâche',
  'tasks.deleteConfirm': 'Êtes-vous sûr de vouloir supprimer "{0}" ?',
  'tasks.clearCompletedTitle': 'Effacer les terminées',
  'tasks.clearCompletedConfirm': 'Êtes-vous sûr de vouloir supprimer toutes les tâches terminées ? Ceci est irréversible.',
  'tasks.sectionToday': 'Aujourd\'hui',
  'tasks.sectionUpcoming': 'À venir',
  'tasks.sectionNoDate': 'Pas de date',
  'tasks.sectionCompleted': 'Terminé',
  'tasks.emptyToday': 'Tout est propre! Ajouter une nouvelle tâche',
  'tasks.hint': '💡 Maintenir pour supprimer',

  // Tab Navigation
  'tab.calendar': 'Calendrier',
  'tab.clients': 'Clients',
  'tab.payments': 'Paiements',
  'tab.tasks': 'Tâches',
  'tab.profile': 'Profil',

};
