import { TranslationKeys } from './types';

export const es: TranslationKeys = {
  // Welcome Screen
  'welcome.title': 'FitnessGuru',
  'welcome.subtitle': 'La aplicación moderna de gestión de asistencia y clientes creada para instructores de fitness, entrenadores personales y coaches que quieren centrarse en el entrenamiento, no en el trabajo administrativo.',
  'welcome.sessionManagement': 'Gestión de Sesiones',
  'welcome.sessionManagementDesc': 'Programe y gestione todas sus sesiones de entrenamiento en un solo lugar',
  'welcome.clientTracking': 'Seguimiento de Clientes',
  'welcome.clientTrackingDesc': 'Monitoree asistencia, progreso y detalles de membresía',
  'welcome.analytics': 'Análisis e Insights',
  'welcome.analyticsDesc': 'Rastree métricas de rendimiento y haga crecer su negocio',
  'welcome.paymentTracking': 'Seguimiento de Pagos',
  'welcome.paymentTrackingDesc': 'Nunca pierda un pago con recordatorios automáticos',
  'welcome.getStarted': 'Comenzar',
  'welcome.footer': 'Uso gratuito • No se requiere tarjeta de crédito',

  // Login Screen
  'login.welcomeBack': 'Bienvenido de nuevo',
  'login.createAccount': 'Crear Cuenta',
  'login.signInTo': 'Inicie sesión para continuar',
  'login.startManaging': 'Comience a gestionar sus clientes hoy',
  'login.fullName': 'Nombre Completo',
  'login.email': 'Correo Electrónico',
  'login.password': 'Contraseña',
  'login.forgotPassword': '¿Olvidó su contraseña?',
  'login.signIn': 'Iniciar Sesión',
  'login.noAccount': '¿No tiene una cuenta?',
  'login.hasAccount': '¿Ya tiene una cuenta?',
  'login.signUp': 'Registrarse',
  'login.terms': 'Al continuar, acepta los Términos de Servicio y la Política de Privacidad de FitnessGuru',
  'login.back': 'Atrás',

  // Calendar Screen
  'calendar.title': 'FitnessGuru',
  'calendar.subtitle': 'Gestione sus sesiones',
  'calendar.todaySessions': 'Sesiones de Hoy',
  'calendar.noSessions': 'No hay sesiones programadas para hoy',
  'calendar.createSession': 'Crear Sesión',
  'calendar.swipeHint': 'Deslize para cambiar meses',

  // Profile Screen
  'profile.title': 'Perfil',
  'profile.subtitle': 'Gestione su cuenta',
  'profile.sessions': 'Sesiones',
  'profile.clients': 'Clientes',
  'profile.privacySecurity': 'Privacidad y Seguridad',
  'profile.privacyDesc': 'Su información de protección de datos y seguridad',
  'profile.logout': 'Cerrar Sesión',
  'profile.appInfo': 'FitnessGuru v1.0.0',
  'profile.madeFor': 'Hecho para entrenadores, por entrenadores',

  // Privacy Modal
  'privacy.title': 'Privacidad y Seguridad',
  'privacy.dataProtected': '🔒 Sus datos están protegidos',
  'privacy.secureStorage': 'Todos los datos almacenados de forma segura en la nube',
  'privacy.rlsEnabled': 'Protocolos de seguridad avanzados habilitados',
  'privacy.accessControl': 'Solo usted puede acceder a sus datos',
  'privacy.encryption': 'Conexiones encriptadas (HTTPS)',
  'privacy.noSharing': 'No se comparten datos con terceros',
  'privacy.clientsPrivate': 'La información de sus clientes es privada',
  'privacy.paymentsConfidential': 'Los registros de pagos son confidenciales',
  'privacy.dbSecurity': 'Seguridad de la Base de Datos:',
  'privacy.coachIsolation': 'Cada entrenador solo puede ver a sus propios clientes',
  'privacy.sessionIsolation': 'Las sesiones están aisladas por entrenador',
  'privacy.paymentProtection': 'Los datos de pago están encriptados y protegidos',
  'privacy.authRequired': 'Autenticación requerida para todas las acciones',
  'privacy.priority': '¡Su privacidad es nuestra prioridad!',
  'privacy.gotIt': 'Entendido',



  // Clients Screen
  'clients.title': 'Clientes',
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
  'common.cancel': 'Cancelar',
  'common.save': 'Guardar',
  'common.delete': 'Eliminar',
  'common.edit': 'Editar',
  'common.close': 'Cerrar',
  'common.clear': 'Limpiar',
  'common.confirm': 'Confirmar',

  // Task Board
  'tasks.title': 'Tablero de Tareas',
  'tasks.subtitle': '{0} tareas por hacer',
  'tasks.deleteTitle': 'Eliminar Tarea',
  'tasks.deleteConfirm': '¿Estás seguro de que quieres eliminar "{0}"?',
  'tasks.clearCompletedTitle': 'Limpiar Completadas',
  'tasks.clearCompletedConfirm': '¿Estás seguro de que quieres eliminar todas las tareas completadas? Esto no se puede deshacer.',
  'tasks.sectionToday': 'Hoy',
  'tasks.sectionUpcoming': 'Próximas',
  'tasks.sectionNoDate': 'Sin Fecha',
  'tasks.sectionCompleted': 'Completadas',
  'tasks.emptyToday': '¡Todo limpio! Añadir nueva tarea',
  'tasks.hint': '💡 Mantén presionado para eliminar',

  // Tab Navigation
  'tab.calendar': 'Calendario',
  'tab.clients': 'Clientes',
  'tab.payments': 'Pagos',
  'tab.tasks': 'Tareas',
  'tab.profile': 'Perfil',

};
