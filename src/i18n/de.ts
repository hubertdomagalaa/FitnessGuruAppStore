import { TranslationKeys } from './types';

export const de: TranslationKeys = {
  // Welcome Screen
  'welcome.title': 'FitnessGuru',
  'welcome.subtitle': 'Die moderne App für Anwesenheits- und Kundenverwaltung für Fitnesstrainer und Coaches, die sich auf das Training konzentrieren wollen, nicht auf den Papierkram.',
  'welcome.sessionManagement': 'Sitzungsverwaltung',
  'welcome.sessionManagementDesc': 'Planen und verwalten Sie alle Trainingseinheiten an einem Ort',
  'welcome.clientTracking': 'Kundenverfolgung',
  'welcome.clientTrackingDesc': 'Überwachen Sie Anwesenheit, Fortschritt und Mitgliedschaftsdetails',
  'welcome.analytics': 'Analysen & Einblicke',
  'welcome.analyticsDesc': 'Verfolgen Sie Leistungskennzahlen und lassen Sie Ihr Geschäft wachsen',
  'welcome.paymentTracking': 'Zahlungsverfolgung',
  'welcome.paymentTrackingDesc': 'Verpassen Sie nie wieder eine Zahlung dank automatischer Erinnerungen',
  'welcome.getStarted': 'Loslegen',
  'welcome.footer': 'Kostenlos nutzbar • Keine Kreditkarte erforderlich',

  // Login Screen
  'login.welcomeBack': 'Willkommen zurück',
  'login.createAccount': 'Konto erstellen',
  'login.signInTo': 'Einloggen um fortzufahren',
  'login.startManaging': 'Beginnen Sie heute mit der Verwaltung Ihrer Kunden',
  'login.fullName': 'Vollständiger Name',
  'login.email': 'E-Mail-Adresse',
  'login.password': 'Passwort',
  'login.forgotPassword': 'Passwort vergessen?',
  'login.signIn': 'Anmelden',
  'login.noAccount': 'Kein Konto?',
  'login.hasAccount': 'Bereits ein Konto?',
  'login.signUp': 'Registrieren',
  'login.terms': 'Indem Sie fortfahren, stimmen Sie den Nutzungsbedingungen und der Datenschutzerklärung zu',
  'login.back': 'Zurück',

  // Calendar Screen
  'calendar.title': 'FitnessGuru',
  'calendar.subtitle': 'Sitzungen verwalten',
  'calendar.todaySessions': 'Heutige Sitzungen',
  'calendar.noSessions': 'Keine Sitzungen für heute geplant',
  'calendar.createSession': 'Sitzung erstellen',
  'calendar.swipeHint': 'Wischen zum Wechseln des Monats',

  // Profile Screen
  'profile.title': 'Profil',
  'profile.subtitle': 'Konto verwalten',
  'profile.sessions': 'Sitzungen',
  'profile.clients': 'Kunden',
  'profile.privacySecurity': 'Datenschutz & Sicherheit',
  'profile.privacyDesc': 'Ihre Datenschutz- und Sicherheitsinformationen',
  'profile.logout': 'Abmelden',
  'profile.appInfo': 'FitnessGuru v1.0.0',
  'profile.madeFor': 'Gemacht für Coaches, von Coaches',

  // Privacy Modal
  'privacy.title': 'Datenschutz & Sicherheit',
  'privacy.dataProtected': '🔒 Ihre Daten sind geschützt',
  'privacy.secureStorage': 'Alle Daten sicher in der Cloud gespeichert',
  'privacy.rlsEnabled': 'Erweiterte Sicherheitsprotokolle aktiviert',
  'privacy.accessControl': 'Nur Sie haben Zugriff auf Ihre Daten',
  'privacy.encryption': 'Verschlüsselte Verbindungen (HTTPS)',
  'privacy.noSharing': 'Keine Weitergabe von Daten an Dritte',
  'privacy.clientsPrivate': 'Informationen Ihrer Kunden sind privat',
  'privacy.paymentsConfidential': 'Zahlungsdatensätze sind vertraulich',
  'privacy.dbSecurity': 'Datenbanksicherheit:',
  'privacy.coachIsolation': 'Jeder Coach sieht nur seine eigenen Kunden',
  'privacy.sessionIsolation': 'Sitzungen sind pro Coach isoliert',
  'privacy.paymentProtection': 'Zahlungsdaten sind verschlüsselt und geschützt',
  'privacy.authRequired': 'Authentifizierung für alle Aktionen erforderlich',
  'privacy.priority': 'Ihre Privatsphäre ist unsere Priorität!',
  'privacy.gotIt': 'Verstanden',



  // Clients Screen
  'clients.title': 'Kunden',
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
  'common.cancel': 'Abbrechen',
  'common.save': 'Speichern',
  'common.delete': 'Löschen',
  'common.edit': 'Bearbeiten',
  'common.close': 'Schließen',
  'common.clear': 'Leeren',
  'common.confirm': 'Bestätigen',

  // Task Board
  'tasks.title': 'Aufgaben',
  'tasks.subtitle': '{0} Aufgaben zu erledigen',
  'tasks.deleteTitle': 'Aufgabe löschen',
  'tasks.deleteConfirm': 'Möchten Sie "{0}" wirklich löschen?',
  'tasks.clearCompletedTitle': 'Erledigte leeren',
  'tasks.clearCompletedConfirm': 'Möchten Sie alle erledigten Aufgaben löschen? Dies kann nicht rückgängig gemacht werden.',
  'tasks.sectionToday': 'Heute',
  'tasks.sectionUpcoming': 'Demnächst',
  'tasks.sectionNoDate': 'Ohne Datum',
  'tasks.sectionCompleted': 'Erledigt',
  'tasks.emptyToday': 'Alles erledigt! Neue Aufgabe hinzufügen',
  'tasks.hint': '💡 Halten zum Löschen',

  // Tab Navigation
  'tab.calendar': 'Kalender',
  'tab.clients': 'Kunden',
  'tab.payments': 'Zahlungen',
  'tab.tasks': 'Aufgaben',
  'tab.profile': 'Profil',

};
