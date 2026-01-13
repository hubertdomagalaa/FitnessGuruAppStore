import { TranslationKeys } from './types';

export const it: TranslationKeys = {
  // Welcome Screen
  'welcome.title': 'FitnessGuru',
  'welcome.subtitle': 'L\'app moderna per la gestione delle presenze e dei clienti costruita per istruttori di fitness, personal trainer e coach che vogliono concentrarsi sull\'allenamento, non sul lavoro amministrativo.',
  'welcome.sessionManagement': 'Gestione Sessioni',
  'welcome.sessionManagementDesc': 'Pianifica e gestisci tutte le tue sessioni di allenamento in un unico posto',
  'welcome.clientTracking': 'Monitoraggio Clienti',
  'welcome.clientTrackingDesc': 'Monitora presenze, progressi e dettagli dell\'abbonamento',
  'welcome.analytics': 'Analisi e Approfondimenti',
  'welcome.analyticsDesc': 'Traccia le metriche di performance e fai crescere il tuo business',
  'welcome.paymentTracking': 'Tracciamento Pagamenti',
  'welcome.paymentTrackingDesc': 'Non perdere mai un pagamento con i promemoria automatici',
  'welcome.getStarted': 'Inizia',
  'welcome.footer': 'Gratuito da usare • Nessuna carta di credito richiesta',

  // Login Screen
  'login.welcomeBack': 'Bentornato',
  'login.createAccount': 'Crea Account',
  'login.signInTo': 'Accedi per continuare',
  'login.startManaging': 'Inizia a gestire i tuoi clienti oggi',
  'login.fullName': 'Nome Completo',
  'login.email': 'Indirizzo Email',
  'login.password': 'Password',
  'login.forgotPassword': 'Password dimenticata?',
  'login.signIn': 'Accedi',
  'login.noAccount': 'Non hai un account?',
  'login.hasAccount': 'Hai già un account?',
  'login.signUp': 'Iscriviti',
  'login.terms': 'Continuando, accetti i Termini di Servizio e la Privacy Policy',
  'login.back': 'Indietro',

  // Calendar Screen
  'calendar.title': 'FitnessGuru',
  'calendar.subtitle': 'Gestisci le tue sessioni',
  'calendar.todaySessions': 'Sessioni di Oggi',
  'calendar.noSessions': 'Nessuna sessione programmata per oggi',
  'calendar.createSession': 'Crea Sessione',
  'calendar.swipeHint': 'Scorri per cambiare mese',

  // Profile Screen
  'profile.title': 'Profilo',
  'profile.subtitle': 'Gestisci il tuo account',
  'profile.sessions': 'Sessioni',
  'profile.clients': 'Clienti',
  'profile.privacySecurity': 'Privacy e Sicurezza',
  'profile.privacyDesc': 'Le tue informazioni sulla protezione dei dati e sicurezza',
  'profile.logout': 'Esci',
  'profile.appInfo': 'FitnessGuru v1.0.0',
  'profile.madeFor': 'Fatto per coach, da coach',

  // Privacy Modal
  'privacy.title': 'Privacy e Sicurezza',
  'privacy.dataProtected': '🔒 I tuoi dati sono protetti',
  'privacy.secureStorage': 'Tutti i dati archiviati in modo sicuro nel cloud',
  'privacy.rlsEnabled': 'Protocolli di sicurezza avanzati abilitati',
  'privacy.accessControl': 'Solo tu puoi accedere ai tuoi dati',
  'privacy.encryption': 'Connessioni crittografate (HTTPS)',
  'privacy.noSharing': 'Nessuna condivisione di dati con terze parti',
  'privacy.clientsPrivate': 'Le informazioni dei tuoi clienti sono private',
  'privacy.paymentsConfidential': 'I record di pagamento sono riservati',
  'privacy.dbSecurity': 'Sicurezza del Database:',
  'privacy.coachIsolation': 'Ogni coach può vedere solo i propri clienti',
  'privacy.sessionIsolation': 'Le sessioni sono isolate per coach',
  'privacy.paymentProtection': 'I dati di pagamento sono crittografati e protetti',
  'privacy.authRequired': 'Autenticazione richiesta per tutte le azioni',
  'privacy.priority': 'La tua privacy è la nostra priorità!',
  'privacy.gotIt': 'Capito',



  // Clients Screen
  'clients.title': 'Clienti',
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
  'common.cancel': 'Annulla',
  'common.save': 'Salva',
  'common.delete': 'Elimina',
  'common.edit': 'Modifica',
  'common.close': 'Chiudi',
  'common.clear': 'Pulisci',
  'common.confirm': 'Conferma',

  // Task Board
  'tasks.title': 'Bacheca Attività',
  'tasks.subtitle': '{0} attività da fare',
  'tasks.deleteTitle': 'Elimina Attività',
  'tasks.deleteConfirm': 'Sei sicuro di voler eliminare "{0}"?',
  'tasks.clearCompletedTitle': 'Pulisci Completate',
  'tasks.clearCompletedConfirm': 'Sei sicuro di voler eliminare tutte le attività completate? Non si può annullare.',
  'tasks.sectionToday': 'Oggi',
  'tasks.sectionUpcoming': 'In arrivo',
  'tasks.sectionNoDate': 'Senza Data',
  'tasks.sectionCompleted': 'Completate',
  'tasks.emptyToday': 'Tutto pulito! Aggiungi nuova attività',
  'tasks.hint': '💡 Tieni premuto per eliminare',

  // Tab Navigation
  'tab.calendar': 'Calendario',
  'tab.clients': 'Clienti',
  'tab.payments': 'Pagamenti',
  'tab.tasks': 'Compiti',
  'tab.profile': 'Profilo',

};
