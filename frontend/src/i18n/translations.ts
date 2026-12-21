export type Locale = 'de' | 'en';

export const LOCALE_OPTIONS: { value: Locale; label: string; flag: string }[] = [
  { value: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { value: 'en', label: 'English', flag: '🇬🇧' },
];

type TranslationKeys = {
  'nav.dashboard': string;
  'nav.recipes': string;
  'nav.mealPlanner': string;
  'nav.shoppingList': string;
  'nav.profile': string;
  'nav.logout': string;
  'nav.favorites': string;
  'nav.statistics': string;
  'nav.shortcuts': string;

  'auth.login': string;
  'auth.register': string;
  'auth.username': string;
  'auth.email': string;
  'auth.password': string;
  'auth.confirmPassword': string;
  'auth.loginTitle': string;
  'auth.registerTitle': string;
  'auth.noAccount': string;
  'auth.hasAccount': string;
  'auth.welcomeBack': string;
  'auth.createAccount': string;

  'dashboard.welcome': string;
  'dashboard.todaysPlan': string;
  'dashboard.quickStats': string;
  'dashboard.totalRecipes': string;
  'dashboard.mealPlans': string;
  'dashboard.avgCalories': string;
  'dashboard.recentRecipes': string;
  'dashboard.recommendations': string;
  'dashboard.basedOnYour': string;
  'dashboard.noPlanToday': string;
  'dashboard.noPlanDesc': string;
  'dashboard.generatePlan': string;
  'dashboard.remainingKcal': string;
  'dashboard.adjustGoals': string;
  'dashboard.hideGoals': string;
  'dashboard.tipOfDay': string;
  'dashboard.viewList': string;
  'dashboard.ofKcal': string;
  'dashboard.goodMorning': string;
  'dashboard.goodAfternoon': string;
  'dashboard.goodEvening': string;
  'dashboard.overview': string;
  'dashboard.viewAll': string;
  'dashboard.noPlanHint': string;
  'dashboard.gettingStarted': string;
  'dashboard.step1': string;
  'dashboard.step2': string;
  'dashboard.step3': string;
  'dashboard.startNow': string;

  'recipes.title': string;
  'recipes.addRecipe': string;
  'recipes.editRecipe': string;
  'recipes.newRecipe': string;
  'recipes.searchPlaceholder': string;
  'recipes.allCategories': string;
  'recipes.allTypes': string;
  'recipes.noRecipes': string;
  'recipes.noMatch': string;
  'recipes.name': string;
  'recipes.description': string;
  'recipes.instructions': string;
  'recipes.instructionsPlaceholder': string;
  'recipes.category': string;
  'recipes.mealType': string;
  'recipes.servings': string;
  'recipes.calories': string;
  'recipes.protein': string;
  'recipes.fat': string;
  'recipes.carbs': string;
  'recipes.ingredients': string;
  'recipes.addIngredient': string;
  'recipes.save': string;
  'recipes.cancel': string;
  'recipes.delete': string;
  'recipes.edit': string;
  'recipes.uploadImage': string;
  'recipes.importFromApi': string;
  'recipes.perServing': string;
  'recipes.discover': string;
  'recipes.showDetails': string;
  'recipes.showLess': string;
  'recipes.preparation': string;
  'recipes.step': string;
  'recipes.addedToBook': string;
  'recipes.nutritionAuto': string;
  'recipes.nutritionLoaded': string;
  'recipes.nutritionManual': string;
  'recipes.creating': string;
  'recipes.updating': string;
  'recipes.removeFav': string;
  'recipes.addFav': string;
  'recipes.highProtein': string;
  'recipes.lowCalorie': string;
  'recipes.lowCarb': string;
  'recipes.lowFat': string;
  'recipes.fitness': string;

  'macroFilter.title': string;
  'macroFilter.minProtein': string;
  'macroFilter.maxProtein': string;
  'macroFilter.minCalories': string;
  'macroFilter.maxCalories': string;
  'macroFilter.macros': string;
  'macroFilter.reset': string;

  'mealPlanner.title': string;
  'mealPlanner.generate': string;
  'mealPlanner.generating': string;
  'mealPlanner.macroGoals': string;
  'mealPlanner.dateRange': string;
  'mealPlanner.history': string;
  'mealPlanner.noPlan': string;
  'mealPlanner.breakfast': string;
  'mealPlanner.lunch': string;
  'mealPlanner.dinner': string;
  'mealPlanner.snack': string;
  'mealPlanner.dayView': string;
  'mealPlanner.weekView': string;
  'mealPlanner.thisWeek': string;
  'mealPlanner.noPlanForDay': string;
  'mealPlanner.generateForDay': string;
  'mealPlanner.weekSummary': string;
  'mealPlanner.planSubtitle': string;
  'mealPlanner.dailyPlan': string;
  'mealPlanner.planGenerated': string;
  'mealPlanner.deletePlan': string;
  'mealPlanner.deleteConfirm': string;
  'mealPlanner.planDeleted': string;
  'mealPlanner.settings': string;
  'mealPlanner.date': string;
  'mealPlanner.categoryFilter': string;
  'mealPlanner.categoryHint': string;
  'mealPlanner.algorithmDesc': string;
  'mealPlanner.builtinHint': string;
  'mealPlanner.availableRecipes': string;
  'mealPlanner.savedPlans': string;
  'mealPlanner.targetCalories': string;
  'mealPlanner.previousPlans': string;
  'mealPlanner.noPlanYet': string;
  'mealPlanner.household': string;
  'mealPlanner.householdPlans': string;
  'mealPlanner.householdDesc': string;
  'mealPlanner.loadingPlans': string;
  'mealPlanner.noHouseholdPlans': string;
  'mealPlanner.noHouseholdHint': string;
  'mealPlanner.morePlans': string;
  'mealPlanner.pastDayHint': string;
  'mealPlanner.noMeals': string;
  'mealPlanner.day': string;
  'mealPlanner.week': string;
  'mealPlanner.toCurrentWeek': string;
  'mealPlanner.share': string;
  'mealPlanner.linkCopied': string;
  'mealPlanner.shareError': string;
  'mealPlanner.sharedPlan': string;
  'mealPlanner.slotBreakfast': string;
  'mealPlanner.slotLunch': string;
  'mealPlanner.slotDinner': string;
  'mealPlanner.slotSnack': string;
  'mealPlanner.shareDisabled': string;
  'mealPlanner.stopSharing': string;

  'shoppingList.title': string;
  'shoppingList.export': string;
  'shoppingList.exportPDF': string;
  'shoppingList.exportCSV': string;
  'shoppingList.progress': string;
  'shoppingList.allDone': string;
  'shoppingList.empty': string;
  'shoppingList.created': string;
  'shoppingList.selectRange': string;
  'shoppingList.ingredient': string;
  'shoppingList.amount': string;

  'profile.title': string;
  'profile.settings': string;
  'profile.language': string;
  'profile.theme': string;
  'profile.themeDark': string;
  'profile.themeLight': string;
  'profile.themeSystem': string;
  'profile.account': string;
  'profile.memberSince': string;
  'profile.recipesCreated': string;
  'profile.plansGenerated': string;
  'profile.changePassword': string;
  'profile.household': string;
  'profile.allergies': string;
  'profile.dietType': string;
  'profile.bodyData': string;
  'profile.noRestriction': string;

  'goals.title': string;
  'goals.subtitle': string;
  'goals.saved': string;
  'goals.reset': string;
  'goals.saveGoals': string;

  'premium.title': string;
  'premium.comingSoon': string;
  'premium.subtitle': string;
  'premium.upgrade': string;

  'confirm.delete': string;
  'confirm.deleteMessage': string;
  'confirm.yes': string;
  'confirm.no': string;
  'confirm.cancel': string;

  'general.loading': string;
  'general.error': string;
  'general.success': string;
  'general.save': string;
  'general.close': string;
  'general.search': string;
  'general.filter': string;
  'general.from': string;
  'general.to': string;
  'general.all': string;
  'general.add': string;
  'general.added': string;
  'general.portion': string;
  'general.portions': string;
  'general.searchIngredient': string;
  'general.amount': string;
  'general.copied': string;
  'general.notFound': string;
  'general.manualEntry': string;
  'general.results': string;
  'general.per100g': string;
  'general.lightMode': string;
  'general.darkMode': string;

  'unit.g': string;
  'unit.ml': string;
  'unit.stk': string;
  'unit.el': string;
  'unit.tl': string;
  'unit.prise': string;
  'unit.scheibe': string;
  'unit.tasse': string;
  'unit.bund': string;
  'unit.dose': string;
  'unit.pkg': string;
  'unit.kg': string;
  'unit.l': string;
  // ── Redesign ──
  'nav.today': string;
  'nav.week': string;
  'nav.shopping': string;
  'nav.main': string;
  'today.title': string;
  'today.replanTitle': string;
  'today.replanText': string;
  'today.replan': string;
  'today.replanShort': string;
  'today.planned': string;
  'today.emptyTitle': string;
  'today.emptyText': string;
  'today.planDay': string;
  'today.toWeek': string;
  'today.portions': string;
  'today.toList': string;
  'today.openRecipe': string;
  'today.rest': string;
  'today.done': string;
  'today.goal': string;
  'today.ofKcal': string;
  'slot.frühstück': string;
  'slot.mittagessen': string;
  'slot.snack': string;
  'slot.abendessen': string;
  'slot.short.mittagessen': string;
  'slot.short.abendessen': string;
  'week.title': string;
  'week.prev': string;
  'week.next': string;
  'week.filled': string;
  'week.deleteTitle': string;
  'week.deleteText': string;
  'week.delete': string;
  'week.linkCopied': string;
  'week.nothingPlanned': string;
  'week.planThis': string;
  'week.fillFree': string;
  'week.allPlanned': string;
  'week.share': string;
  'week.dayTotal': string;
  'shop.title': string;
  'shop.copied': string;
  'shop.open': string;
  'shop.subtitle': string;
  'shop.share': string;
  'shop.range': string;
  'shop.range.this': string;
  'shop.range.next': string;
  'shop.addLabel': string;
  'shop.addPlaceholder': string;
  'shop.add': string;
  'shop.emptyTitle': string;
  'shop.emptyText': string;
  'shop.remove': string;
  'shop.clearDone': string;
  'aisle.produce': string;
  'aisle.fridge': string;
  'aisle.meat': string;
  'aisle.pantry': string;
  'aisle.own': string;
  'recipes.new': string;
  'recipes.search': string;
  'recipes.source': string;
  'recipes.tab.mine': string;
  'recipes.tab.favorites': string;
  'recipes.tab.discover': string;
  'recipes.filter': string;
  'recipes.all': string;
  'recipes.empty.mine': string;
  'recipes.empty.favorites': string;
  'recipes.empty.discover': string;
  'recipes.toDiscover': string;
  'recipes.favorite': string;
  'recipes.inMine': string;
  'recipes.addToMine': string;
  'recipes.saved': string;
  'recipes.created': string;
  'recipes.deleteTitle': string;
  'recipes.deleteText': string;
  'recipes.deleted': string;
  'recipes.added': string;
  'recipes.countDiscover': string;
  'recipes.countMine': string;
  'category.vegan': string;
  'category.vegetarisch': string;
  'category.fleisch': string;
  'category.fisch': string;
  'macro.protein': string;
  'macro.carbs': string;
  'macro.fat': string;
  'recipe.ingredients': string;
  'recipe.steps': string;
  'landing.cta': string;
  'shared.notFound': string;
  'shared.notFoundText': string;
  'shared.eyebrow': string;
  'auth.loginSubtitle': string;
  'auth.registerSubtitle': string;
  'auth.usernamePlaceholder': string;
  'auth.usernameHint': string;
  'auth.emailPlaceholder': string;
  'auth.showPassword': string;
  'auth.hidePassword': string;
  'auth.rules': string;
  'auth.rule.length': string;
  'auth.rule.upper': string;
  'auth.rule.number': string;
  'auth.rule.match': string;
  'auth.loggingIn': string;
  'auth.creating': string;
  'auth.toRegister': string;
  'auth.toLogin': string;
  'auth.welcome': string;
  'auth.loginFailed': string;
  'auth.registerFailed': string;
  'auth.backHome': string;
  'auth.show': string;
  'auth.hide': string;
  'body.gender': string;
  'body.gender.male': string;
  'body.gender.female': string;
  'body.gender.other': string;
  'body.age': string;
  'body.height': string;
  'body.weight': string;
  'body.years': string;
  'body.activity': string;
  'body.activity.sedentary': string;
  'body.activity.sedentary.desc': string;
  'body.activity.light': string;
  'body.activity.light.desc': string;
  'body.activity.moderate': string;
  'body.activity.moderate.desc': string;
  'body.activity.active': string;
  'body.activity.active.desc': string;
  'body.activity.very_active': string;
  'body.activity.very_active.desc': string;
  'body.goal': string;
  'body.goal.lose': string;
  'body.goal.maintain': string;
  'body.goal.gain': string;
  'onb.skip': string;
  'onb.step': string;
  'onb.aboutTitle': string;
  'onb.aboutText': string;
  'onb.dayTitle': string;
  'onb.resultTitle': string;
  'onb.resultText': string;
  'onb.back': string;
  'onb.next': string;
  'onb.finish': string;
  'onb.perDay': string;
  'onb.error': string;
  'profile.logout': string;
  'profile.goalTitle': string;
  'profile.goalEdit': string;
  'profile.goalEmpty': string;
  'profile.goalSet': string;
  'profile.goalSaved': string;
  'profile.yearsShort': string;
  'profile.food': string;
  'profile.diet': string;
  'profile.allergiesLabel': string;
  'profile.none': string;
  'profile.foodSaved': string;
  'profile.householdTitle': string;
  'profile.householdText': string;
  'profile.householdCreate': string;
  'profile.householdJoin': string;
  'profile.householdName': string;
  'profile.householdNamePlaceholder': string;
  'profile.inviteCode': string;
  'profile.inviteCopy': string;
  'profile.inviteNew': string;
  'profile.inviteValid': string;
  'profile.inviteExpired': string;
  'profile.members': string;
  'profile.admin': string;
  'profile.you': string;
  'profile.removeMember': string;
  'profile.removeMemberText': string;
  'profile.leave': string;
  'profile.leaveText': string;
  'profile.householdCreated': string;
  'profile.householdJoined': string;
  'profile.householdLeft': string;
  'profile.codeRenewed': string;
  'profile.app': string;
  'profile.pro': string;
  'profile.proActive': string;
  'profile.proInfo': string;
  'profile.accountTitle': string;
  'profile.oldPassword': string;
  'profile.newPassword': string;
  'profile.passwordHint': string;
  'profile.passwordChanged': string;
  'profile.deleteAccount': string;
  'profile.deleteText': string;
  'profile.deleteConfirm': string;
  'profile.deleteButton': string;
  'profile.deleted': string;
  'general.cancel': string;
  'allergy.gluten': string;
  'allergy.laktose': string;
  'allergy.nüsse': string;
  'allergy.erdnüsse': string;
  'allergy.soja': string;
  'allergy.ei': string;
  'allergy.fisch': string;
  'allergy.schalentiere': string;
  'allergy.sellerie': string;
  'allergy.senf': string;
  'allergy.sesam': string;
  'allergy.fructose': string;
  'diet.keine': string;
  'diet.vegetarisch': string;
  'diet.vegan': string;
  'diet.pescetarisch': string;
  'diet.keto': string;
  'diet.paleo': string;
  'body.yearsUnit': string;
  'landing.login': string;
  'landing.eyebrow': string;
  'landing.title': string;
  'landing.text': string;
  'landing.secondary': string;
  'landing.note': string;
  'landing.howTitle': string;
  'landing.f.today': string;
  'landing.f.todayText': string;
  'landing.f.week': string;
  'landing.f.weekText': string;
  'landing.f.shop': string;
  'landing.f.shopText': string;
  'landing.f.recipes': string;
  'landing.f.recipesText': string;
  'landing.soonEyebrow': string;
  'landing.soonTitle': string;
  'landing.soonText': string;
  'landing.ctaTitle': string;
  'landing.footer': string;
  'landing.demo.slot': string;
  'landing.demo.name': string;
  'landing.demo.meta': string;
  'landing.demo.ingredients': string;
  'landing.demo.later': string;
  'landing.demo.laterName': string;
  'landing.demo.label': string;
};

const de: TranslationKeys = {
  'nav.dashboard': 'Dashboard',
  'nav.recipes': 'Rezepte',
  'nav.mealPlanner': 'Essensplaner',
  'nav.shoppingList': 'Einkaufsliste',
  'nav.profile': 'Profil',
  'nav.logout': 'Abmelden',
  'nav.favorites': 'Favoriten',
  'nav.statistics': 'Statistiken',
  'nav.shortcuts': 'Schnellzugriff',

  'auth.login': 'Anmelden',
  'auth.register': 'Registrieren',
  'auth.username': 'Benutzername',
  'auth.email': 'E-Mail',
  'auth.password': 'Passwort',
  'auth.confirmPassword': 'Passwort bestätigen',
  'auth.loginTitle': 'Willkommen zurück',
  'auth.registerTitle': 'Konto erstellen',
  'auth.noAccount': 'Noch kein Konto?',
  'auth.hasAccount': 'Bereits ein Konto?',
  'auth.welcomeBack': 'Schön, dich wieder zu sehen.',
  'auth.createAccount': 'In zwei Minuten startklar.',

  'dashboard.welcome': 'Willkommen zurück',
  'dashboard.todaysPlan': 'Heutiger Plan',
  'dashboard.quickStats': 'Schnellübersicht',
  'dashboard.totalRecipes': 'Rezepte gesamt',
  'dashboard.mealPlans': 'Essenspläne',
  'dashboard.avgCalories': 'Ø Kalorien',
  'dashboard.recentRecipes': 'Neueste Rezepte',
  'dashboard.recommendations': 'Empfehlungen für dich',
  'dashboard.basedOnYour': 'Basierend auf deinen bisherigen Rezepten',
  'dashboard.noPlanToday': 'Kein Plan für heute',
  'dashboard.noPlanDesc': 'Erstelle einen nutri-optimierten Tagesplan basierend auf deinen Makrozielen.',
  'dashboard.generatePlan': 'Tagesplan generieren',
  'dashboard.remainingKcal': 'Noch übrig heute',
  'dashboard.adjustGoals': 'Ziele anpassen',
  'dashboard.hideGoals': 'Ziele ausblenden',
  'dashboard.tipOfDay': 'Tipp des Tages',
  'dashboard.viewList': 'Anzeigen',
  'dashboard.ofKcal': 'von',
  'dashboard.goodMorning': 'Guten Morgen',
  'dashboard.goodAfternoon': 'Guten Tag',
  'dashboard.goodEvening': 'Guten Abend',
  'dashboard.overview': 'Übersicht',
  'dashboard.viewAll': 'Alle',
  'dashboard.noPlanHint': 'Erstelle einen nutri-optimierten Tagesplan basierend auf deinen Makrozielen.',
  'dashboard.gettingStarted': 'So startest du durch',
  'dashboard.step1': 'Setze deine Makroziele im Profil',
  'dashboard.step2': 'Füge eigene Rezepte hinzu oder entdecke Vorlagen',
  'dashboard.step3': 'Generiere deinen ersten Tagesplan',
  'dashboard.startNow': 'Profil einrichten',

  'recipes.title': 'Rezepte',
  'recipes.addRecipe': 'Rezept hinzufügen',
  'recipes.editRecipe': 'Rezept bearbeiten',
  'recipes.newRecipe': 'Neues Rezept',
  'recipes.searchPlaceholder': 'Rezepte durchsuchen...',
  'recipes.allCategories': 'Alle Kategorien',
  'recipes.allTypes': 'Alle Typen',
  'recipes.noRecipes': 'Noch keine Rezepte. Erstelle dein erstes!',
  'recipes.noMatch': 'Keine passenden Rezepte',
  'recipes.name': 'Name',
  'recipes.description': 'Beschreibung',
  'recipes.instructions': 'Zubereitung / Anleitung',
  'recipes.instructionsPlaceholder': 'Schritt-für-Schritt Anleitung...',
  'recipes.category': 'Kategorie',
  'recipes.mealType': 'Mahlzeit',
  'recipes.servings': 'Portionen',
  'recipes.calories': 'Kalorien',
  'recipes.protein': 'Protein',
  'recipes.fat': 'Fett',
  'recipes.carbs': 'Kohlenhydrate',
  'recipes.ingredients': 'Zutaten',
  'recipes.addIngredient': 'Zutat hinzufügen',
  'recipes.save': 'Speichern',
  'recipes.cancel': 'Abbrechen',
  'recipes.delete': 'Löschen',
  'recipes.edit': 'Bearbeiten',
  'recipes.uploadImage': 'Bild/Datei hochladen',
  'recipes.importFromApi': 'Rezept importieren',
  'recipes.perServing': 'pro Portion',
  'recipes.discover': 'Rezepte entdecken',
  'recipes.showDetails': 'Details anzeigen',
  'recipes.showLess': 'Weniger anzeigen',
  'recipes.preparation': 'Zubereitung',
  'recipes.step': 'Schritt',
  'recipes.addedToBook': 'Zu deinem Kochbuch hinzugefügt!',
  'recipes.nutritionAuto': 'Nährwerte werden automatisch aus den Zutaten berechnet',
  'recipes.nutritionLoaded': 'Nährwerte werden beim Auswählen automatisch geladen',
  'recipes.nutritionManual': 'Nährwerte pro 100g — manuell anpassbar',
  'recipes.creating': 'Erstellen...',
  'recipes.updating': 'Aktualisieren',
  'recipes.removeFav': 'Favorit entfernen',
  'recipes.addFav': 'Als Favorit markieren',
  'recipes.highProtein': 'High Protein',
  'recipes.lowCalorie': 'Low Calorie',
  'recipes.lowCarb': 'Low Carb',
  'recipes.lowFat': 'Low Fat',
  'recipes.fitness': 'Fitness',

  'macroFilter.title': 'Makro-Filter',
  'macroFilter.minProtein': 'Min. Protein',
  'macroFilter.maxProtein': 'Max. Protein',
  'macroFilter.minCalories': 'Min. Kalorien',
  'macroFilter.maxCalories': 'Max. Kalorien',
  'macroFilter.macros': 'Makros',
  'macroFilter.reset': 'Filter zurücksetzen',

  'mealPlanner.title': 'Essensplaner',
  'mealPlanner.generate': 'Plan generieren',
  'mealPlanner.generating': 'Wird generiert...',
  'mealPlanner.macroGoals': 'Makro-Ziele',
  'mealPlanner.dateRange': 'Zeitraum',
  'mealPlanner.history': 'Verlauf',
  'mealPlanner.noPlan': 'Kein Plan vorhanden',
  'mealPlanner.breakfast': 'Frühstück',
  'mealPlanner.lunch': 'Mittagessen',
  'mealPlanner.dinner': 'Abendessen',
  'mealPlanner.snack': 'Snack',
  'mealPlanner.dayView': 'Tagesansicht',
  'mealPlanner.weekView': 'Wochenansicht',
  'mealPlanner.thisWeek': 'Diese Woche',
  'mealPlanner.noPlanForDay': 'Kein Plan für diesen Tag',
  'mealPlanner.generateForDay': 'Plan generieren',
  'mealPlanner.weekSummary': 'Wochenübersicht',
  'mealPlanner.planSubtitle': 'Plane deine Mahlzeiten für den Tag oder die ganze Woche',
  'mealPlanner.dailyPlan': 'Tagesplan generieren',
  'mealPlanner.planGenerated': 'Tagesplan generiert!',
  'mealPlanner.deletePlan': 'Plan löschen?',
  'mealPlanner.deleteConfirm': 'Möchtest du diesen Tagesplan wirklich löschen? Das kann nicht rückgängig gemacht werden.',
  'mealPlanner.planDeleted': 'Plan gelöscht',
  'mealPlanner.settings': 'Plan-Einstellungen',
  'mealPlanner.date': 'Datum',
  'mealPlanner.categoryFilter': 'Kategorien filtern (optional)',
  'mealPlanner.categoryHint': 'Nur Rezepte aus gewählten Kategorien werden berücksichtigt',
  'mealPlanner.algorithmDesc': 'Der Algorithmus wählt die besten Rezepte für deine Makroziele aus und berechnet optimale Portionsgrößen.',
  'mealPlanner.builtinHint': 'Wir nutzen vorgefertigte Rezepte für deinen Plan',
  'mealPlanner.availableRecipes': 'Verfügbare Rezepte',
  'mealPlanner.savedPlans': 'Gespeicherte Pläne',
  'mealPlanner.targetCalories': 'Ziel-Kalorien',
  'mealPlanner.previousPlans': 'Bisherige Pläne',
  'mealPlanner.noPlanYet': 'Noch keine Pläne generiert.',
  'mealPlanner.household': 'Haushalt',
  'mealPlanner.householdPlans': 'Pläne',
  'mealPlanner.householdDesc': 'Übersicht der Ernährungspläne aller Haushaltsmitglieder',
  'mealPlanner.loadingPlans': 'Pläne werden geladen...',
  'mealPlanner.noHouseholdPlans': 'Noch keine Pläne im Haushalt vorhanden.',
  'mealPlanner.noHouseholdHint': 'Erstelle einen Plan und deine Mitbewohner sehen ihn hier.',
  'mealPlanner.morePlans': 'weitere Pläne',
  'mealPlanner.pastDayHint': 'Für vergangene Tage kann kein Plan erstellt werden.',
  'mealPlanner.noMeals': 'Keine Mahlzeiten in diesem Plan.',
  'mealPlanner.day': 'Tag',
  'mealPlanner.week': 'Woche',
  'mealPlanner.toCurrentWeek': 'Zur aktuellen Woche',
  'mealPlanner.share': 'Teilen',
  'mealPlanner.linkCopied': 'Link kopiert!',
  'mealPlanner.shareError': 'Fehler beim Teilen',
  'mealPlanner.sharedPlan': 'Geteilter Plan',
  'mealPlanner.slotBreakfast': 'Frühstück',
  'mealPlanner.slotLunch': 'Mittagessen',
  'mealPlanner.slotDinner': 'Abendessen',
  'mealPlanner.slotSnack': 'Snack',
  'mealPlanner.shareDisabled': 'Sharing deaktiviert',
  'mealPlanner.stopSharing': 'Sharing beenden',

  'shoppingList.title': 'Einkaufsliste',
  'shoppingList.export': 'Exportieren',
  'shoppingList.exportPDF': 'Als PDF exportieren',
  'shoppingList.exportCSV': 'Als CSV exportieren',
  'shoppingList.progress': 'Fortschritt',
  'shoppingList.allDone': 'Alles erledigt!',
  'shoppingList.empty': 'Keine Einträge',
  'shoppingList.created': 'Einkaufsliste erstellt!',
  'shoppingList.selectRange': 'Wähle einen Zeitraum und erstelle eine Einkaufsliste.',
  'shoppingList.ingredient': 'Zutat',
  'shoppingList.amount': 'Menge',

  'profile.title': 'Mein Profil',
  'profile.settings': 'Einstellungen',
  'profile.language': 'Sprache',
  'profile.theme': 'Darstellung',
  'profile.themeDark': 'Dunkel',
  'profile.themeLight': 'Hell',
  'profile.themeSystem': 'System',
  'profile.account': 'Konto',
  'profile.memberSince': 'Mitglied seit',
  'profile.recipesCreated': 'Rezepte erstellt',
  'profile.plansGenerated': 'Pläne generiert',
  'profile.changePassword': 'Passwort ändern',
  'profile.household': 'Haushalt',
  'profile.allergies': 'Allergien & Ernährung',
  'profile.dietType': 'Ernährungsform',
  'profile.bodyData': 'Deine Körperdaten',
  'profile.noRestriction': 'Keine Einschränkung',

  'goals.title': 'Tagesziele',
  'goals.subtitle': 'Passe deine Makronährstoffziele an',
  'goals.saved': 'Ziele gespeichert!',
  'goals.reset': 'Ziele zurückgesetzt',
  'goals.saveGoals': 'Ziele speichern',

  'premium.title': 'MacroMate Premium',
  'premium.comingSoon': 'Demnächst verfügbar',
  'premium.subtitle': 'Schalte alle Features frei und erreiche deine Ziele schneller',
  'premium.upgrade': 'Mehr erfahren',

  'confirm.delete': 'Löschen bestätigen',
  'confirm.deleteMessage': 'Bist du sicher? Das kann nicht rückgängig gemacht werden.',
  'confirm.yes': 'Ja, löschen',
  'confirm.no': 'Nein',
  'confirm.cancel': 'Abbrechen',

  'general.loading': 'Laden...',
  'general.error': 'Fehler',
  'general.success': 'Erfolg',
  'general.save': 'Speichern',
  'general.close': 'Schließen',
  'general.search': 'Suchen',
  'general.filter': 'Filtern',
  'general.from': 'Von',
  'general.to': 'Bis',
  'general.all': 'Alle',
  'general.add': 'Hinzufügen',
  'general.added': 'Hinzugefügt',
  'general.portion': 'Portion',
  'general.portions': 'Portionen',
  'general.searchIngredient': 'Zutat suchen...',
  'general.amount': 'Menge',
  'general.copied': 'Kopiert!',
  'general.notFound': 'Nicht gefunden',
  'general.manualEntry': 'Manuell eingeben',
  'general.results': 'Ergebnisse',
  'general.per100g': 'pro 100g',
  'general.lightMode': 'Light Mode',
  'general.darkMode': 'Dark Mode',

  'unit.g': 'g',
  'unit.ml': 'ml',
  'unit.stk': 'Stück',
  'unit.el': 'EL',
  'unit.tl': 'TL',
  'unit.prise': 'Prise',
  'unit.scheibe': 'Scheibe(n)',
  'unit.tasse': 'Tasse(n)',
  'unit.bund': 'Bund',
  'unit.dose': 'Dose(n)',
  'unit.pkg': 'Packung(en)',
  'unit.kg': 'kg',
  'unit.l': 'l',
  // ── Redesign ──
  'nav.today': 'Heute',
  'nav.week': 'Woche',
  'nav.shopping': 'Einkauf',
  'nav.main': 'Hauptnavigation',
  'today.title': 'Was gibt\'s heute?',
  'today.replanTitle': 'Tag neu planen?',
  'today.replanText': 'Die Gerichte für diesen Tag werden durch einen neuen Vorschlag ersetzt.',
  'today.replan': 'Neu planen',
  'today.replanShort': 'Neu planen',
  'today.planned': 'Tag geplant',
  'today.emptyTitle': 'Für heute ist noch nichts geplant',
  'today.emptyText': 'Mit einem Klick bekommst du einen Tagesplan, der zu deinen Zielen passt. Jedes Gericht kannst du danach tauschen.',
  'today.planDay': 'Tag planen',
  'today.toWeek': 'Zur Woche',
  'today.portions': 'Portionen: {n}',
  'today.toList': 'Zur Liste',
  'today.openRecipe': 'Rezept öffnen',
  'today.rest': 'Der restliche Tag',
  'today.done': 'Erledigt',
  'today.goal': 'Tagesziel',
  'today.ofKcal': 'von {n} kcal geplant',
  'slot.frühstück': 'Frühstück',
  'slot.mittagessen': 'Mittagessen',
  'slot.snack': 'Snack',
  'slot.abendessen': 'Abendessen',
  'slot.short.mittagessen': 'Mittag',
  'slot.short.abendessen': 'Abend',
  'week.title': 'Wochenplan',
  'week.prev': 'Vorherige Woche',
  'week.next': 'Nächste Woche',
  'week.filled': '{n} Tage geplant',
  'week.deleteTitle': 'Plan für diesen Tag löschen?',
  'week.deleteText': 'Alle Gerichte dieses Tages werden entfernt.',
  'week.delete': 'Löschen',
  'week.linkCopied': 'Link kopiert',
  'week.nothingPlanned': 'Nichts geplant',
  'week.planThis': '+ Planen',
  'week.fillFree': 'Freie Tage füllen ({n})',
  'week.allPlanned': 'Alle Tage sind geplant',
  'week.share': 'Teilen',
  'week.dayTotal': '{n} von {goal} kcal',
  'shop.title': 'Einkaufsliste',
  'shop.copied': 'Liste kopiert',
  'shop.open': '{n} von {total} noch offen',
  'shop.subtitle': 'Aus deinem Wochenplan',
  'shop.share': 'Teilen',
  'shop.range': 'Zeitraum',
  'shop.range.this': 'Diese Woche',
  'shop.range.next': 'Nächste Woche',
  'shop.addLabel': 'Eigenen Artikel hinzufügen',
  'shop.addPlaceholder': 'z. B. Spülmittel',
  'shop.add': 'Hinzufügen',
  'shop.emptyTitle': 'Die Liste ist leer',
  'shop.emptyText': 'Sobald du Tage planst, landen die Zutaten automatisch hier.',
  'shop.remove': '{name} entfernen',
  'shop.clearDone': 'Erledigte entfernen',
  'aisle.produce': 'Obst & Gemüse',
  'aisle.fridge': 'Kühlregal',
  'aisle.meat': 'Fleisch & Fisch',
  'aisle.pantry': 'Vorrat',
  'aisle.own': 'Eigene Artikel',
  'recipes.new': 'Neues Rezept',
  'recipes.search': 'Rezepte durchsuchen',
  'recipes.source': 'Quelle',
  'recipes.tab.mine': 'Meine',
  'recipes.tab.favorites': 'Favoriten',
  'recipes.tab.discover': 'Entdecken',
  'recipes.filter': 'Nach Kategorie filtern',
  'recipes.all': 'Alle',
  'recipes.empty.mine': 'Noch keine eigenen Rezepte',
  'recipes.empty.favorites': 'Noch keine Favoriten',
  'recipes.empty.discover': 'Nichts gefunden',
  'recipes.toDiscover': 'Rezepte entdecken',
  'recipes.favorite': 'Favorit',
  'recipes.inMine': 'In deinen Rezepten',
  'recipes.addToMine': 'Zu meinen Rezepten',
  'recipes.saved': 'Rezept gespeichert',
  'recipes.created': 'Rezept angelegt',
  'recipes.deleteTitle': 'Rezept löschen?',
  'recipes.deleteText': '„{name}“ wird endgültig gelöscht.',
  'recipes.deleted': 'Rezept gelöscht',
  'recipes.added': '„{name}“ hinzugefügt',
  'recipes.countDiscover': '{n} Rezepte zum Entdecken',
  'recipes.countMine': '{n} Rezepte',
  'category.vegan': 'Vegan',
  'category.vegetarisch': 'Vegetarisch',
  'category.fleisch': 'Fleisch',
  'category.fisch': 'Fisch',
  'macro.protein': 'Eiweiß',
  'macro.carbs': 'Kohlenhydrate',
  'macro.fat': 'Fett',
  'recipe.ingredients': 'Zutaten',
  'recipe.steps': 'Zubereitung',
  'landing.cta': 'Kostenlos starten',
  'shared.notFound': 'Plan nicht gefunden',
  'shared.notFoundText': 'Der Link ist abgelaufen oder ungültig.',
  'shared.eyebrow': 'Geteilter Tagesplan',
  'auth.loginSubtitle': 'Melde dich an, um deinen Plan zu sehen.',
  'auth.registerSubtitle': 'Kostenlos. Ohne Kreditkarte.',
  'auth.usernamePlaceholder': 'Dein Benutzername',
  'auth.usernameHint': 'Mindestens 3 Zeichen',
  'auth.emailPlaceholder': 'du@beispiel.at',
  'auth.showPassword': 'Passwort anzeigen',
  'auth.hidePassword': 'Passwort verbergen',
  'auth.rules': 'Passwort-Regeln',
  'auth.rule.length': 'Mindestens 8 Zeichen',
  'auth.rule.upper': 'Ein Großbuchstabe',
  'auth.rule.number': 'Eine Zahl',
  'auth.rule.match': 'Beide Passwörter gleich',
  'auth.loggingIn': 'Anmelden …',
  'auth.creating': 'Konto wird erstellt …',
  'auth.toRegister': 'Kostenlos registrieren',
  'auth.toLogin': 'Zur Anmeldung',
  'auth.welcome': 'Willkommen bei MacroMate',
  'auth.loginFailed': 'Anmeldung fehlgeschlagen',
  'auth.registerFailed': 'Registrierung fehlgeschlagen',
  'auth.backHome': 'Zur Startseite',
  'auth.show': 'Zeigen',
  'auth.hide': 'Verbergen',
  'body.gender': 'Geschlecht',
  'body.gender.male': 'Männlich',
  'body.gender.female': 'Weiblich',
  'body.gender.other': 'Divers',
  'body.age': 'Alter',
  'body.height': 'Größe',
  'body.weight': 'Gewicht',
  'body.years': 'Jahre',
  'body.activity': 'Wie aktiv bist du?',
  'body.activity.sedentary': 'Wenig aktiv',
  'body.activity.sedentary.desc': 'Schreibtisch, kaum Sport',
  'body.activity.light': 'Leicht aktiv',
  'body.activity.light.desc': '1–2× Sport pro Woche',
  'body.activity.moderate': 'Mittel aktiv',
  'body.activity.moderate.desc': '3–4× Sport pro Woche',
  'body.activity.active': 'Sehr aktiv',
  'body.activity.active.desc': '5–6× Sport pro Woche',
  'body.activity.very_active': 'Extrem aktiv',
  'body.activity.very_active.desc': 'Täglich hartes Training',
  'body.goal': 'Was ist dein Ziel?',
  'body.goal.lose': 'Abnehmen',
  'body.goal.maintain': 'Gewicht halten',
  'body.goal.gain': 'Muskeln aufbauen',
  'onb.skip': 'Später',
  'onb.step': 'Schritt {n} von {total}',
  'onb.aboutTitle': 'Erzähl uns kurz von dir',
  'onb.aboutText': 'Damit wir Portionen und Kalorien passend für dich planen.',
  'onb.dayTitle': 'Dein Alltag und dein Ziel',
  'onb.resultTitle': 'Dein Tagesziel',
  'onb.resultText': 'Danach planen wir deine Tage. Du kannst es jederzeit im Profil ändern.',
  'onb.back': 'Zurück',
  'onb.next': 'Weiter',
  'onb.finish': 'Los geht\'s',
  'onb.perDay': 'kcal pro Tag',
  'onb.error': 'Konnte nicht berechnet werden. Bitte prüfe deine Angaben.',
  'profile.logout': 'Abmelden',
  'profile.goalTitle': 'Dein Ziel',
  'profile.goalEdit': 'Anpassen',
  'profile.goalEmpty': 'Noch kein Ziel festgelegt. Wir planen vorerst mit 2.000 kcal.',
  'profile.goalSet': 'Ziel festlegen',
  'profile.goalSaved': 'Ziel aktualisiert',
  'profile.yearsShort': '{n} J.',
  'profile.food': 'Essen',
  'profile.diet': 'Ernährungsform',
  'profile.allergiesLabel': 'Allergien',
  'profile.none': 'Keine',
  'profile.foodSaved': 'Gespeichert',
  'profile.householdTitle': 'Haushalt',
  'profile.householdText': 'Lade Familie oder Mitbewohner ein. Gemeinsame Wochenpläne kommen als Nächstes.',
  'profile.householdCreate': 'Haushalt gründen',
  'profile.householdJoin': 'Mit Code beitreten',
  'profile.householdName': 'Name des Haushalts',
  'profile.householdNamePlaceholder': 'z. B. Familie Huber',
  'profile.inviteCode': 'Einladungscode',
  'profile.inviteCopy': 'Code kopieren',
  'profile.inviteNew': 'Neuer Code',
  'profile.inviteValid': 'Gültig bis {date}',
  'profile.inviteExpired': 'Abgelaufen',
  'profile.members': 'Mitglieder ({n}/{max})',
  'profile.admin': 'Verwaltet',
  'profile.you': 'du',
  'profile.removeMember': '{name} entfernen',
  'profile.removeMemberText': '{name} wird aus dem Haushalt entfernt.',
  'profile.leave': 'Haushalt verlassen',
  'profile.leaveText': 'Du siehst danach die gemeinsamen Pläne nicht mehr.',
  'profile.householdCreated': 'Haushalt gegründet',
  'profile.householdJoined': 'Beigetreten',
  'profile.householdLeft': 'Haushalt verlassen',
  'profile.codeRenewed': 'Neuer Code erstellt',
  'profile.app': 'App',
  'profile.pro': 'MacroMate Pro',
  'profile.proActive': 'Aktiv',
  'profile.proInfo': 'Mehr erfahren',
  'profile.accountTitle': 'Konto',
  'profile.oldPassword': 'Aktuelles Passwort',
  'profile.newPassword': 'Neues Passwort',
  'profile.passwordHint': 'Mindestens 8 Zeichen, ein Großbuchstabe und eine Zahl.',
  'profile.passwordChanged': 'Passwort geändert',
  'profile.deleteAccount': 'Konto löschen',
  'profile.deleteText': 'Dein Konto, deine Rezepte und alle Pläne werden endgültig gelöscht. Das lässt sich nicht rückgängig machen.',
  'profile.deleteConfirm': 'Zur Bestätigung dein Passwort',
  'profile.deleteButton': 'Endgültig löschen',
  'profile.deleted': 'Konto gelöscht',
  'general.cancel': 'Abbrechen',
  'allergy.gluten': 'Gluten',
  'allergy.laktose': 'Laktose',
  'allergy.nüsse': 'Nüsse',
  'allergy.erdnüsse': 'Erdnüsse',
  'allergy.soja': 'Soja',
  'allergy.ei': 'Eier',
  'allergy.fisch': 'Fisch',
  'allergy.schalentiere': 'Schalentiere',
  'allergy.sellerie': 'Sellerie',
  'allergy.senf': 'Senf',
  'allergy.sesam': 'Sesam',
  'allergy.fructose': 'Fruktose',
  'diet.keine': 'Keine Einschränkung',
  'diet.vegetarisch': 'Vegetarisch',
  'diet.vegan': 'Vegan',
  'diet.pescetarisch': 'Pescetarisch',
  'diet.keto': 'Keto',
  'diet.paleo': 'Paleo',
  'body.yearsUnit': 'J.',
  'landing.login': 'Anmelden',
  'landing.eyebrow': 'Essen planen, ohne lange nachzudenken',
  'landing.title': 'Was gibt\'s heute? Steht schon fest.',
  'landing.text': 'MacroMate plant deine Woche passend zu deinen Zielen, schreibt die Einkaufsliste und sammelt deine Rezepte. Für dich allein oder die ganze Familie.',
  'landing.secondary': 'Ich habe schon ein Konto',
  'landing.note': 'Kostenlos. Keine Kreditkarte.',
  'landing.howTitle': 'Vier Bereiche. Mehr braucht es nicht.',
  'landing.f.today': 'Heute',
  'landing.f.todayText': 'Ein Blick genügt: was es als Nächstes gibt, mit Rezept und Zutaten.',
  'landing.f.week': 'Woche',
  'landing.f.weekText': 'Freie Tage mit einem Klick füllen. Gefällt dir ein Tag nicht, plan ihn neu.',
  'landing.f.shop': 'Einkauf',
  'landing.f.shopText': 'Die Liste entsteht aus deinem Plan, sortiert nach Regal. Abhaken, fertig.',
  'landing.f.recipes': 'Rezepte',
  'landing.f.recipesText': 'Eigene Rezepte speichern, Favoriten merken, Neues entdecken. Nährwerte rechnet MacroMate.',
  'landing.soonEyebrow': 'Als Nächstes',
  'landing.soonTitle': 'Gemeinsam kochen und planen',
  'landing.soonText': 'Familienrezepte teilen, sehen was es bei den anderen heute gibt und die Woche für den ganzen Haushalt planen.',
  'landing.ctaTitle': 'Plane deine erste Woche in zwei Minuten.',
  'landing.footer': 'MacroMate',
  'landing.demo.slot': 'Abendessen',
  'landing.demo.name': 'Ofengemüse mit Feta',
  'landing.demo.meta': '2 Portionen · 540 kcal',
  'landing.demo.ingredients': 'Paprika, Zucchini, Feta, Kichererbsen …',
  'landing.demo.later': 'Morgen',
  'landing.demo.laterName': 'Linsensalat mit Ei',
  'landing.demo.label': 'Beispiel aus der App',
};

const en: TranslationKeys = {
  'nav.dashboard': 'Dashboard',
  'nav.recipes': 'Recipes',
  'nav.mealPlanner': 'Meal Planner',
  'nav.shoppingList': 'Shopping List',
  'nav.profile': 'Profile',
  'nav.logout': 'Logout',
  'nav.favorites': 'Favorites',
  'nav.statistics': 'Statistics',
  'nav.shortcuts': 'Shortcuts',

  'auth.login': 'Login',
  'auth.register': 'Register',
  'auth.username': 'Username',
  'auth.email': 'Email',
  'auth.password': 'Password',
  'auth.confirmPassword': 'Confirm Password',
  'auth.loginTitle': 'Welcome Back',
  'auth.registerTitle': 'Create Account',
  'auth.noAccount': "Don't have an account?",
  'auth.hasAccount': 'Already have an account?',
  'auth.welcomeBack': 'Good to see you again.',
  'auth.createAccount': 'Ready in two minutes.',

  'dashboard.welcome': 'Welcome back',
  'dashboard.todaysPlan': "Today's Plan",
  'dashboard.quickStats': 'Quick Stats',
  'dashboard.totalRecipes': 'Total Recipes',
  'dashboard.mealPlans': 'Meal Plans',
  'dashboard.avgCalories': 'Avg Calories',
  'dashboard.recentRecipes': 'Recent Recipes',
  'dashboard.recommendations': 'Recommended for you',
  'dashboard.basedOnYour': 'Based on your existing recipes',
  'dashboard.noPlanToday': 'No plan for today',
  'dashboard.noPlanDesc': 'Create a nutrition-optimized daily plan based on your macro goals.',
  'dashboard.generatePlan': 'Generate Daily Plan',
  'dashboard.remainingKcal': 'Remaining today',
  'dashboard.adjustGoals': 'Adjust Goals',
  'dashboard.hideGoals': 'Hide Goals',
  'dashboard.tipOfDay': 'Tip of the Day',
  'dashboard.viewList': 'View',
  'dashboard.ofKcal': 'of',
  'dashboard.goodMorning': 'Good Morning',
  'dashboard.goodAfternoon': 'Good Afternoon',
  'dashboard.goodEvening': 'Good Evening',
  'dashboard.overview': 'Overview',
  'dashboard.viewAll': 'View All',
  'dashboard.noPlanHint': 'Create a nutri-optimized daily plan based on your macro goals.',
  'dashboard.gettingStarted': 'Get started',
  'dashboard.step1': 'Set your macro goals in your profile',
  'dashboard.step2': 'Add your own recipes or browse templates',
  'dashboard.step3': 'Generate your first daily plan',
  'dashboard.startNow': 'Set up profile',

  'recipes.title': 'Recipes',
  'recipes.addRecipe': 'Add Recipe',
  'recipes.editRecipe': 'Edit Recipe',
  'recipes.newRecipe': 'New Recipe',
  'recipes.searchPlaceholder': 'Search recipes...',
  'recipes.allCategories': 'All Categories',
  'recipes.allTypes': 'All Types',
  'recipes.noRecipes': 'No recipes yet. Create your first!',
  'recipes.noMatch': 'No matching recipes',
  'recipes.name': 'Name',
  'recipes.description': 'Description',
  'recipes.instructions': 'Instructions',
  'recipes.instructionsPlaceholder': 'Step-by-step instructions...',
  'recipes.category': 'Category',
  'recipes.mealType': 'Meal Type',
  'recipes.servings': 'Servings',
  'recipes.calories': 'Calories',
  'recipes.protein': 'Protein',
  'recipes.fat': 'Fat',
  'recipes.carbs': 'Carbs',
  'recipes.ingredients': 'Ingredients',
  'recipes.addIngredient': 'Add Ingredient',
  'recipes.save': 'Save',
  'recipes.cancel': 'Cancel',
  'recipes.delete': 'Delete',
  'recipes.edit': 'Edit',
  'recipes.uploadImage': 'Upload Image/File',
  'recipes.importFromApi': 'Import Recipe',
  'recipes.perServing': 'per serving',
  'recipes.discover': 'Discover Recipes',
  'recipes.showDetails': 'Show Details',
  'recipes.showLess': 'Show Less',
  'recipes.preparation': 'Preparation',
  'recipes.step': 'Step',
  'recipes.addedToBook': 'Added to your cookbook!',
  'recipes.nutritionAuto': 'Nutrition values are calculated automatically from ingredients',
  'recipes.nutritionLoaded': 'Nutrition values are loaded automatically when selecting',
  'recipes.nutritionManual': 'Nutrition per 100g — manually adjustable',
  'recipes.creating': 'Creating...',
  'recipes.updating': 'Update',
  'recipes.removeFav': 'Remove favorite',
  'recipes.addFav': 'Add to favorites',
  'recipes.highProtein': 'High Protein',
  'recipes.lowCalorie': 'Low Calorie',
  'recipes.lowCarb': 'Low Carb',
  'recipes.lowFat': 'Low Fat',
  'recipes.fitness': 'Fitness',

  'macroFilter.title': 'Macro Filter',
  'macroFilter.minProtein': 'Min Protein',
  'macroFilter.maxProtein': 'Max Protein',
  'macroFilter.minCalories': 'Min Calories',
  'macroFilter.maxCalories': 'Max Calories',
  'macroFilter.macros': 'Macros',
  'macroFilter.reset': 'Reset Filters',

  'mealPlanner.title': 'Meal Planner',
  'mealPlanner.generate': 'Generate Plan',
  'mealPlanner.generating': 'Generating...',
  'mealPlanner.macroGoals': 'Macro Goals',
  'mealPlanner.dateRange': 'Date Range',
  'mealPlanner.history': 'History',
  'mealPlanner.noPlan': 'No plan available',
  'mealPlanner.breakfast': 'Breakfast',
  'mealPlanner.lunch': 'Lunch',
  'mealPlanner.dinner': 'Dinner',
  'mealPlanner.snack': 'Snack',
  'mealPlanner.dayView': 'Day View',
  'mealPlanner.weekView': 'Week View',
  'mealPlanner.thisWeek': 'This Week',
  'mealPlanner.noPlanForDay': 'No plan for this day',
  'mealPlanner.generateForDay': 'Generate Plan',
  'mealPlanner.weekSummary': 'Week Summary',
  'mealPlanner.planSubtitle': 'Plan your meals for the day or the entire week',
  'mealPlanner.dailyPlan': 'Generate Daily Plan',
  'mealPlanner.planGenerated': 'Daily plan generated!',
  'mealPlanner.deletePlan': 'Delete plan?',
  'mealPlanner.deleteConfirm': 'Do you really want to delete this daily plan? This cannot be undone.',
  'mealPlanner.planDeleted': 'Plan deleted',
  'mealPlanner.settings': 'Plan Settings',
  'mealPlanner.date': 'Date',
  'mealPlanner.categoryFilter': 'Filter categories (optional)',
  'mealPlanner.categoryHint': 'Only recipes from selected categories will be considered',
  'mealPlanner.algorithmDesc': 'The algorithm selects the best recipes for your macro goals and calculates optimal portion sizes.',
  'mealPlanner.builtinHint': 'We use pre-built recipes for your plan',
  'mealPlanner.availableRecipes': 'Available Recipes',
  'mealPlanner.savedPlans': 'Saved Plans',
  'mealPlanner.targetCalories': 'Target Calories',
  'mealPlanner.previousPlans': 'Previous Plans',
  'mealPlanner.noPlanYet': 'No plans generated yet.',
  'mealPlanner.household': 'Household',
  'mealPlanner.householdPlans': 'Plans',
  'mealPlanner.householdDesc': 'Overview of meal plans from all household members',
  'mealPlanner.loadingPlans': 'Loading plans...',
  'mealPlanner.noHouseholdPlans': 'No plans in the household yet.',
  'mealPlanner.noHouseholdHint': 'Create a plan and your roommates will see it here.',
  'mealPlanner.morePlans': 'more plans',
  'mealPlanner.pastDayHint': 'Plans cannot be created for past days.',
  'mealPlanner.noMeals': 'No meals in this plan.',
  'mealPlanner.day': 'Day',
  'mealPlanner.week': 'Week',
  'mealPlanner.toCurrentWeek': 'Go to current week',
  'mealPlanner.share': 'Share',
  'mealPlanner.linkCopied': 'Link copied!',
  'mealPlanner.shareError': 'Error sharing',
  'mealPlanner.sharedPlan': 'Shared Plan',
  'mealPlanner.slotBreakfast': 'Breakfast',
  'mealPlanner.slotLunch': 'Lunch',
  'mealPlanner.slotDinner': 'Dinner',
  'mealPlanner.slotSnack': 'Snack',
  'mealPlanner.shareDisabled': 'Sharing disabled',
  'mealPlanner.stopSharing': 'Stop sharing',

  'shoppingList.title': 'Shopping List',
  'shoppingList.export': 'Export',
  'shoppingList.exportPDF': 'Export as PDF',
  'shoppingList.exportCSV': 'Export as CSV',
  'shoppingList.progress': 'Progress',
  'shoppingList.allDone': 'All done!',
  'shoppingList.empty': 'No items',
  'shoppingList.created': 'Shopping list created!',
  'shoppingList.selectRange': 'Select a date range and create a shopping list.',
  'shoppingList.ingredient': 'Ingredient',
  'shoppingList.amount': 'Amount',

  'profile.title': 'My Profile',
  'profile.settings': 'Settings',
  'profile.language': 'Language',
  'profile.theme': 'Appearance',
  'profile.themeDark': 'Dark',
  'profile.themeLight': 'Light',
  'profile.themeSystem': 'System',
  'profile.account': 'Account',
  'profile.memberSince': 'Member since',
  'profile.recipesCreated': 'Recipes created',
  'profile.plansGenerated': 'Plans generated',
  'profile.changePassword': 'Change Password',
  'profile.household': 'Household',
  'profile.allergies': 'Allergies & Diet',
  'profile.dietType': 'Diet type',
  'profile.bodyData': 'Your Body Data',
  'profile.noRestriction': 'No restriction',

  'goals.title': 'Daily Goals',
  'goals.subtitle': 'Adjust your macronutrient goals',
  'goals.saved': 'Goals saved!',
  'goals.reset': 'Goals reset',
  'goals.saveGoals': 'Save Goals',

  'premium.title': 'MacroMate Premium',
  'premium.comingSoon': 'Coming Soon',
  'premium.subtitle': 'Unlock all features and reach your goals faster',
  'premium.upgrade': 'Learn More',

  'confirm.delete': 'Confirm Deletion',
  'confirm.deleteMessage': 'Are you sure? This cannot be undone.',
  'confirm.yes': 'Yes, delete',
  'confirm.no': 'No',
  'confirm.cancel': 'Cancel',

  'general.loading': 'Loading...',
  'general.error': 'Error',
  'general.success': 'Success',
  'general.save': 'Save',
  'general.close': 'Close',
  'general.search': 'Search',
  'general.filter': 'Filter',
  'general.from': 'From',
  'general.to': 'To',
  'general.all': 'All',
  'general.add': 'Add',
  'general.added': 'Added',
  'general.portion': 'Serving',
  'general.portions': 'Servings',
  'general.searchIngredient': 'Search ingredient...',
  'general.amount': 'Amount',
  'general.copied': 'Copied!',
  'general.notFound': 'Not found',
  'general.manualEntry': 'Enter manually',
  'general.results': 'Results',
  'general.per100g': 'per 100g',
  'general.lightMode': 'Light Mode',
  'general.darkMode': 'Dark Mode',

  'unit.g': 'g',
  'unit.ml': 'ml',
  'unit.stk': 'pcs',
  'unit.el': 'tbsp',
  'unit.tl': 'tsp',
  'unit.prise': 'pinch',
  'unit.scheibe': 'slice(s)',
  'unit.tasse': 'cup(s)',
  'unit.bund': 'bunch',
  'unit.dose': 'can(s)',
  'unit.pkg': 'package(s)',
  'unit.kg': 'kg',
  'unit.l': 'l',
  // ── Redesign ──
  'nav.today': 'Today',
  'nav.week': 'Week',
  'nav.shopping': 'Shopping',
  'nav.main': 'Main navigation',
  'today.title': 'What\'s for today?',
  'today.replanTitle': 'Replan this day?',
  'today.replanText': 'The meals for this day will be replaced with a new suggestion.',
  'today.replan': 'Replan',
  'today.replanShort': 'Replan',
  'today.planned': 'Day planned',
  'today.emptyTitle': 'Nothing planned for today yet',
  'today.emptyText': 'One click gets you a day plan that fits your goals. You can swap any meal afterwards.',
  'today.planDay': 'Plan today',
  'today.toWeek': 'Go to week',
  'today.portions': 'Servings: {n}',
  'today.toList': 'To list',
  'today.openRecipe': 'Open recipe',
  'today.rest': 'Rest of the day',
  'today.done': 'Done',
  'today.goal': 'Daily goal',
  'today.ofKcal': 'of {n} kcal planned',
  'slot.frühstück': 'Breakfast',
  'slot.mittagessen': 'Lunch',
  'slot.snack': 'Snack',
  'slot.abendessen': 'Dinner',
  'slot.short.mittagessen': 'Lunch',
  'slot.short.abendessen': 'Dinner',
  'week.title': 'Week plan',
  'week.prev': 'Previous week',
  'week.next': 'Next week',
  'week.filled': '{n} days planned',
  'week.deleteTitle': 'Delete this day\'s plan?',
  'week.deleteText': 'All meals for this day will be removed.',
  'week.delete': 'Delete',
  'week.linkCopied': 'Link copied',
  'week.nothingPlanned': 'Nothing planned',
  'week.planThis': '+ Plan',
  'week.fillFree': 'Fill free days ({n})',
  'week.allPlanned': 'Every day is planned',
  'week.share': 'Share',
  'week.dayTotal': '{n} of {goal} kcal',
  'shop.title': 'Shopping list',
  'shop.copied': 'List copied',
  'shop.open': '{n} of {total} left',
  'shop.subtitle': 'From your week plan',
  'shop.share': 'Share',
  'shop.range': 'Range',
  'shop.range.this': 'This week',
  'shop.range.next': 'Next week',
  'shop.addLabel': 'Add your own item',
  'shop.addPlaceholder': 'e.g. dish soap',
  'shop.add': 'Add',
  'shop.emptyTitle': 'Your list is empty',
  'shop.emptyText': 'As soon as you plan days, the ingredients show up here.',
  'shop.remove': 'Remove {name}',
  'shop.clearDone': 'Clear checked items',
  'aisle.produce': 'Fruit & vegetables',
  'aisle.fridge': 'Dairy & chilled',
  'aisle.meat': 'Meat & fish',
  'aisle.pantry': 'Pantry',
  'aisle.own': 'Your items',
  'recipes.new': 'New recipe',
  'recipes.search': 'Search recipes',
  'recipes.source': 'Source',
  'recipes.tab.mine': 'Mine',
  'recipes.tab.favorites': 'Favorites',
  'recipes.tab.discover': 'Discover',
  'recipes.filter': 'Filter by category',
  'recipes.all': 'All',
  'recipes.empty.mine': 'No recipes of your own yet',
  'recipes.empty.favorites': 'No favorites yet',
  'recipes.empty.discover': 'Nothing found',
  'recipes.toDiscover': 'Discover recipes',
  'recipes.favorite': 'Favorite',
  'recipes.inMine': 'In your recipes',
  'recipes.addToMine': 'Add to my recipes',
  'recipes.saved': 'Recipe saved',
  'recipes.created': 'Recipe created',
  'recipes.deleteTitle': 'Delete recipe?',
  'recipes.deleteText': '"{name}" will be deleted for good.',
  'recipes.deleted': 'Recipe deleted',
  'recipes.added': '"{name}" added',
  'recipes.countDiscover': '{n} recipes to discover',
  'recipes.countMine': '{n} recipes',
  'category.vegan': 'Vegan',
  'category.vegetarisch': 'Vegetarian',
  'category.fleisch': 'Meat',
  'category.fisch': 'Fish',
  'macro.protein': 'Protein',
  'macro.carbs': 'Carbs',
  'macro.fat': 'Fat',
  'recipe.ingredients': 'Ingredients',
  'recipe.steps': 'Steps',
  'landing.cta': 'Start for free',
  'shared.notFound': 'Plan not found',
  'shared.notFoundText': 'This link has expired or is invalid.',
  'shared.eyebrow': 'Shared day plan',
  'auth.loginSubtitle': 'Sign in to see your plan.',
  'auth.registerSubtitle': 'Free. No credit card.',
  'auth.usernamePlaceholder': 'Your username',
  'auth.usernameHint': 'At least 3 characters',
  'auth.emailPlaceholder': 'you@example.com',
  'auth.showPassword': 'Show password',
  'auth.hidePassword': 'Hide password',
  'auth.rules': 'Password rules',
  'auth.rule.length': 'At least 8 characters',
  'auth.rule.upper': 'One uppercase letter',
  'auth.rule.number': 'One number',
  'auth.rule.match': 'Both passwords match',
  'auth.loggingIn': 'Signing in …',
  'auth.creating': 'Creating account …',
  'auth.toRegister': 'Sign up for free',
  'auth.toLogin': 'Go to sign in',
  'auth.welcome': 'Welcome to MacroMate',
  'auth.loginFailed': 'Sign-in failed',
  'auth.registerFailed': 'Sign-up failed',
  'auth.backHome': 'Back to home',
  'auth.show': 'Show',
  'auth.hide': 'Hide',
  'body.gender': 'Sex',
  'body.gender.male': 'Male',
  'body.gender.female': 'Female',
  'body.gender.other': 'Other',
  'body.age': 'Age',
  'body.height': 'Height',
  'body.weight': 'Weight',
  'body.years': 'years',
  'body.activity': 'How active are you?',
  'body.activity.sedentary': 'Mostly sitting',
  'body.activity.sedentary.desc': 'Desk job, little exercise',
  'body.activity.light': 'Lightly active',
  'body.activity.light.desc': 'Exercise 1–2× a week',
  'body.activity.moderate': 'Moderately active',
  'body.activity.moderate.desc': 'Exercise 3–4× a week',
  'body.activity.active': 'Very active',
  'body.activity.active.desc': 'Exercise 5–6× a week',
  'body.activity.very_active': 'Extremely active',
  'body.activity.very_active.desc': 'Hard training every day',
  'body.goal': 'What is your goal?',
  'body.goal.lose': 'Lose weight',
  'body.goal.maintain': 'Maintain',
  'body.goal.gain': 'Build muscle',
  'onb.skip': 'Later',
  'onb.step': 'Step {n} of {total}',
  'onb.aboutTitle': 'Tell us a bit about you',
  'onb.aboutText': 'So we can plan portions and calories that fit you.',
  'onb.dayTitle': 'Your routine and your goal',
  'onb.resultTitle': 'Your daily goal',
  'onb.resultText': 'We plan your days around this. You can change it in your profile anytime.',
  'onb.back': 'Back',
  'onb.next': 'Next',
  'onb.finish': 'Let\'s go',
  'onb.perDay': 'kcal per day',
  'onb.error': 'Could not calculate. Please check your details.',
  'profile.logout': 'Sign out',
  'profile.goalTitle': 'Your goal',
  'profile.goalEdit': 'Adjust',
  'profile.goalEmpty': 'No goal set yet. We plan with 2,000 kcal for now.',
  'profile.goalSet': 'Set goal',
  'profile.goalSaved': 'Goal updated',
  'profile.yearsShort': '{n} y',
  'profile.food': 'Food',
  'profile.diet': 'Diet',
  'profile.allergiesLabel': 'Allergies',
  'profile.none': 'None',
  'profile.foodSaved': 'Saved',
  'profile.householdTitle': 'Household',
  'profile.householdText': 'Invite family or flatmates. Shared week plans are coming next.',
  'profile.householdCreate': 'Create household',
  'profile.householdJoin': 'Join with code',
  'profile.householdName': 'Household name',
  'profile.householdNamePlaceholder': 'e.g. The Smiths',
  'profile.inviteCode': 'Invite code',
  'profile.inviteCopy': 'Copy code',
  'profile.inviteNew': 'New code',
  'profile.inviteValid': 'Valid until {date}',
  'profile.inviteExpired': 'Expired',
  'profile.members': 'Members ({n}/{max})',
  'profile.admin': 'Admin',
  'profile.you': 'you',
  'profile.removeMember': 'Remove {name}',
  'profile.removeMemberText': '{name} will be removed from the household.',
  'profile.leave': 'Leave household',
  'profile.leaveText': 'You will no longer see the shared plans.',
  'profile.householdCreated': 'Household created',
  'profile.householdJoined': 'Joined',
  'profile.householdLeft': 'Left household',
  'profile.codeRenewed': 'New code created',
  'profile.app': 'App',
  'profile.pro': 'MacroMate Pro',
  'profile.proActive': 'Active',
  'profile.proInfo': 'Learn more',
  'profile.accountTitle': 'Account',
  'profile.oldPassword': 'Current password',
  'profile.newPassword': 'New password',
  'profile.passwordHint': 'At least 8 characters, one uppercase letter and one number.',
  'profile.passwordChanged': 'Password changed',
  'profile.deleteAccount': 'Delete account',
  'profile.deleteText': 'Your account, your recipes and all plans will be deleted for good. This cannot be undone.',
  'profile.deleteConfirm': 'Enter your password to confirm',
  'profile.deleteButton': 'Delete for good',
  'profile.deleted': 'Account deleted',
  'general.cancel': 'Cancel',
  'allergy.gluten': 'Gluten',
  'allergy.laktose': 'Lactose',
  'allergy.nüsse': 'Tree nuts',
  'allergy.erdnüsse': 'Peanuts',
  'allergy.soja': 'Soy',
  'allergy.ei': 'Eggs',
  'allergy.fisch': 'Fish',
  'allergy.schalentiere': 'Shellfish',
  'allergy.sellerie': 'Celery',
  'allergy.senf': 'Mustard',
  'allergy.sesam': 'Sesame',
  'allergy.fructose': 'Fructose',
  'diet.keine': 'No restriction',
  'diet.vegetarisch': 'Vegetarian',
  'diet.vegan': 'Vegan',
  'diet.pescetarisch': 'Pescatarian',
  'diet.keto': 'Keto',
  'diet.paleo': 'Paleo',
  'body.yearsUnit': 'y',
  'landing.login': 'Sign in',
  'landing.eyebrow': 'Meal planning without the overthinking',
  'landing.title': 'What\'s for dinner? Already sorted.',
  'landing.text': 'MacroMate plans your week around your goals, writes the shopping list and keeps your recipes in one place. For just you or the whole family.',
  'landing.secondary': 'I already have an account',
  'landing.note': 'Free. No credit card.',
  'landing.howTitle': 'Four places. That\'s all you need.',
  'landing.f.today': 'Today',
  'landing.f.todayText': 'One glance: what\'s next, with recipe and ingredients.',
  'landing.f.week': 'Week',
  'landing.f.weekText': 'Fill free days in one click. Don\'t like a day? Replan it.',
  'landing.f.shop': 'Shopping',
  'landing.f.shopText': 'The list comes from your plan, sorted by aisle. Tick off, done.',
  'landing.f.recipes': 'Recipes',
  'landing.f.recipesText': 'Save your own recipes, keep favorites, discover new ones. MacroMate does the nutrition maths.',
  'landing.soonEyebrow': 'Coming next',
  'landing.soonTitle': 'Cook and plan together',
  'landing.soonText': 'Share family recipes, see what everyone is having today and plan the week for the whole household.',
  'landing.ctaTitle': 'Plan your first week in two minutes.',
  'landing.footer': 'MacroMate',
  'landing.demo.slot': 'Dinner',
  'landing.demo.name': 'Roast vegetables with feta',
  'landing.demo.meta': '2 servings · 540 kcal',
  'landing.demo.ingredients': 'Peppers, courgette, feta, chickpeas …',
  'landing.demo.later': 'Tomorrow',
  'landing.demo.laterName': 'Lentil salad with egg',
  'landing.demo.label': 'Example from the app',
};

const translations: Record<Locale, TranslationKeys> = { de, en };

export default translations;
