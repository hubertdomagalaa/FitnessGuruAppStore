import { TranslationKeys } from './types';

export const pl: TranslationKeys = {
  // Welcome Screen
  'welcome.title': 'FitnessGuru',
  'welcome.subtitle': 'Nowoczesna aplikacja do zarządzania frekwencją i klientami stworzona dla instruktorów fitness, trenerów personalnych i trenerów, którzy chcą skupić się na treningu, a nie na pracy administracyjnej.',
  'welcome.sessionManagement': 'Zarządzanie Sesjami',
  'welcome.sessionManagementDesc': 'Planuj i zarządzaj wszystkimi sesjami treningowymi w jednym miejscu',
  'welcome.clientTracking': 'Śledzenie Klientów',
  'welcome.clientTrackingDesc': 'Monitoruj frekwencję, postępy i szczegóły członkostwa',
  'welcome.analytics': 'Analityka i Statystyki',
  'welcome.analyticsDesc': 'Śledź metryki wydajności i rozwijaj swój biznes',
  'welcome.paymentTracking': 'Śledzenie Płatności',
  'welcome.paymentTrackingDesc': 'Nigdy nie przegap płatności dzięki automatycznym przypomnieniom',
  'welcome.getStarted': 'Rozpocznij',
  'welcome.footer': 'Darmowe • Nie wymaga karty kredytowej',

  // Login Screen
  'login.welcomeBack': 'Witaj Ponownie',
  'login.createAccount': 'Utwórz Konto',
  'login.signInTo': 'Zaloguj się, aby kontynuować do FitnessGuru',
  'login.startManaging': 'Zacznij zarządzać swoimi klientami już dziś',
  'login.fullName': 'Imię i Nazwisko',
  'login.email': 'Adres Email',
  'login.password': 'Hasło',
  'login.forgotPassword': 'Zapomniałeś hasła?',
  'login.signIn': 'Zaloguj się',
  'login.noAccount': 'Nie masz konta?',
  'login.hasAccount': 'Masz już konto?',
  'login.signUp': 'Zarejestruj się',
  'login.terms': 'Kontynuując, akceptujesz Warunki Świadczenia Usług i Politykę Prywatności FitnessGuru',
  'login.back': 'Wstecz',

  // Calendar Screen
  'calendar.title': 'FitnessGuru',
  'calendar.subtitle': 'Zarządzaj swoimi sesjami',
  'calendar.todaySessions': 'Dzisiejsze Sesje',
  'calendar.noSessions': 'Brak sesji zaplanowanych na dziś',
  'calendar.createSession': 'Utwórz Sesję',
  'calendar.swipeHint': 'Przesuń, aby zmienić miesiące',

  // Profile Screen
  'profile.title': 'Profil',
  'profile.subtitle': 'Zarządzaj swoim kontem',
  'profile.sessions': 'Sesje',
  'profile.clients': 'Klienci',
  'profile.privacySecurity': 'Prywatność i Bezpieczeństwo',
  'profile.privacyDesc': 'Ochrona danych i informacje o bezpieczeństwie',
  'profile.logout': 'Wyloguj się',
  'profile.appInfo': 'FitnessGuru v1.0.0',
  'profile.madeFor': 'Stworzone dla trenerów, przez trenerów',

  // Privacy Modal
  'privacy.title': 'Prywatność i Bezpieczeństwo',
  'privacy.dataProtected': '🔒 Twoje Dane są Chronione',
  'privacy.secureStorage': 'Wszystkie dane przechowywane bezpiecznie w chmurze',
  'privacy.rlsEnabled': 'Włączone zaawansowane protokoły bezpieczeństwa',
  'privacy.accessControl': 'Tylko Ty masz dostęp do swoich danych',
  'privacy.encryption': 'Szyfrowane połączenia (HTTPS)',
  'privacy.noSharing': 'Brak udostępniania danych stronom trzecim',
  'privacy.clientsPrivate': 'Informacje o Twoich klientach są prywatne',
  'privacy.paymentsConfidential': 'Zapisy płatności są poufne',
  'privacy.dbSecurity': 'Bezpieczeństwo Bazy Danych:',
  'privacy.coachIsolation': 'Każdy trener widzi tylko swoich klientów',
  'privacy.sessionIsolation': 'Sesje są odizolowane dla każdego trenera',
  'privacy.paymentProtection': 'Dane płatności są szyfrowane i chronione',
  'privacy.authRequired': 'Uwierzytelnianie wymagane dla wszystkich działań',
  'privacy.priority': 'Twoja prywatność jest naszym priorytetem!',
  'privacy.gotIt': 'Rozumiem',



  // Clients Screen
  'clients.title': 'Klienci',
  'clients.subtitle': 'Łącznie {0} klientów',
  'clients.searchPlaceholder': 'Szukaj klientów...',
  'clients.noClientsFound': 'Nie znaleziono klientów',
  'clients.noClientsYet': 'Brak klientów',
  'clients.addFirstClient': 'Dodaj pierwszego klienta',
  'clients.active': 'Aktywny',
  'clients.noPhone': 'Brak numeru telefonu',
  'clients.noPhoneAlertTitle': 'Brak Telefonu',
  'clients.noPhoneAlertMessage': 'Ten klient nie ma podanego numeru telefonu.',
  'clients.allCategories': 'Wszystkie',
  'clients.subcategoriesTitle': 'Grupy w tej kategorii:',
  'clients.clientCountSuffix': 'klientów',

  // Category Actions
  'category.createError': 'Nie udało się utworzyć kategorii',
  'category.createSuccess': 'Kategoria utworzona!',
  'category.updateError': 'Nie udało się zaktualizować kategorii',
  'category.updateSuccess': 'Kategoria zaktualizowana!',
  'category.deleteTitle': 'Usuń kategorię',
  'category.deleteConfirm': 'Czy na pewno chcesz usunąć "{0}"?',
  'category.deleteError': 'Nie udało się usunąć kategorii',
  'category.deleteSuccess': 'Kategoria usunięta',

  // Payment Alerts
  'payment.screenTitle': 'Płatności',
  'payment.screenSubtitle': 'Śledź swoje przychody',
  'payment.totalCollected': 'Łącznie zebrane',
  'payment.overdue': 'Zaległe',
  'payment.revenueTitle': 'Przychód (Ostatnie 2 tygodnie)',
  'payment.bestDay': 'Najlepszy dzień: {0}',
  'payment.overduePayments': 'Zaległe Płatności',
  'payment.noData': 'Brak danych o płatnościach',
  'payment.noDataDesc': 'Zarejestruj pierwszą płatność, aby zobaczyć statystyki',
  'payment.addPayment': 'Dodaj Płatność',
  'payment.addPaymentDesc': 'Zarejestruj otrzymaną płatność',
  'payment.addOverdue': 'Dodaj Zaległość',
  'payment.addOverdueDesc': 'Dodaj kwotę należną od klienta',
  'payment.selectClient': 'Wybierz Klienta',
  'payment.amount': 'Kwota',
  'payment.chooseClient': 'Wybierz klienta...',
  'payment.errorSelectClient': 'Wybierz klienta i wprowadź kwotę',

  // Payments
  'payment.markPaid': 'Zapłacone',
  'payment.markUnpaid': 'Oznacz jako nieopłacone',
  'payment.markConfirmTitle': 'Status płatności',
  'payment.markConfirmMessage': 'Czy na pewno chcesz oznaczyć {0} jako {1} za {2}?',
  'payment.confirm': 'Potwierdź',
  'payment.updateError': 'Nie udało się zaktualizować statusu płatności',
  'payment.updateSuccess': '{0} został oznaczony jako {1}',
  'payment.statusPaid': 'zapłacony',
  'payment.statusUnpaid': 'nieopłacony',




  // Common
  'common.ok': 'OK',
  'common.cancel': 'Anuluj',
  'common.save': 'Zapisz',
  'common.delete': 'Usuń',
  'common.edit': 'Edytuj',
  'common.close': 'Zamknij',
  'common.clear': 'Wyczyść',
  'common.confirm': 'Potwierdź',

  // Task Board
  'tasks.title': 'Tablica Zadań',
  'tasks.subtitle': '{0} zadań do zrobienia',
  'tasks.deleteTitle': 'Usuń zadanie',
  'tasks.deleteConfirm': 'Czy na pewno chcesz usunąć "{0}"?',
  'tasks.clearCompletedTitle': 'Wyczyść ukończone',
  'tasks.clearCompletedConfirm': 'Czy na pewno chcesz usunąć wszystkie ukończone zadania? Tej operacji nie można cofnąć.',
  'tasks.sectionToday': 'Dziś',
  'tasks.sectionUpcoming': 'Nadchodzące',
  'tasks.sectionNoDate': 'Bez daty',
  'tasks.sectionCompleted': 'Ukończone',
  'tasks.emptyToday': 'Czysto! Dodaj nowe zadanie',
  'tasks.hint': '💡 Przytrzymaj zadanie aby usunąć',

  // Tab Navigation
  'tab.calendar': 'Kalendarz',
  'tab.clients': 'Klienci',
  'tab.payments': 'Płatności',
  'tab.tasks': 'Zadania',
  'tab.profile': 'Profil',

};
