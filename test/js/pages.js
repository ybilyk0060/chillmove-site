// The two pages made from home/index.html (owner 18.12.2026: «сокращай, но никого не запутывай, сделай
// понятным… ничего не пропусти»): which blocks each of them shows, in order, and the few lines that came
// with the shorter pages. A new file on purpose (see README: new things go into new files).
//
//   home     the home page: every block once, nothing said twice.
//   mission  mission.html, a short page of its own (it used to be the whole home page plus two blocks): the
//            mission with the four values, the giving share with the money collected (the same block as on the
//            home page: js/mission.js, blocks().give), the last block with its buttons and a link home.
//            A preview: not indexed. Its «Take the quiz» buttons lead to the test quiz of the mission.
// home/mission.build.mjs turns the page's name in home/index.html from 'home' into 'mission'; the page then
// builds only the blocks listed here. Every name below must have a builder in home/index.html (BLOCK).
export const PAGE_PLAN = {
  home: {
    blocks: ['hero', 'helper', 'how', 'inside', 'choice', 'give', 'life', 'full', 'safe', 'price', 'faq', 'missionLink', 'end'],
    site: 'chill-move-home', quiz: 'quiz-mission.html',
  },
  mission: {
    blocks: ['mission', 'give', 'end'],
    site: 'chill-move-mission', quiz: 'quiz-mission.html',
  },
};

// The link from mission.html back to the home page.
export const BACK_HOME = {
  en: 'To the home page',
  de: 'Zur Startseite',
  uk: 'На головну',
  fr: 'Vers la page d’accueil',
  ar: 'إلى الصفحة الرئيسية',
  ru: 'На главную',
};

// The last block of mission.html: its quiz (quiz-mission.html) does not have 11 questions, and how many it asks
// depends on the child's age, so the line says no number.
export const MISSION_END = {
  en: 'Install the app, or take a short quiz first and get a plan for the first week.',
  de: 'Installieren Sie die App oder machen Sie zuerst ein kurzes Quiz: Sie bekommen einen Startplan für die erste Woche.',
  uk: 'Встановіть застосунок або спершу пройдіть короткий квіз і отримайте план на перший тиждень.',
  fr: 'Installez l’appli, ou faites d’abord un court quiz et recevez un plan de départ pour la première semaine.',
  ar: 'ثبّتوا التطبيق، أو أكملوا أولًا اختبارًا قصيرًا واحصلوا على خطة للأسبوع الأول.',
  ru: 'Установите приложение или сначала пройдите короткий квиз и получите план на первую неделю.',
};

const NB = '\u202f'; // French: a narrow no-break space before : ; ? ! and inside « »

// The small print under the plans of the home page. The plan cards above it already say every price and every
// number of free days, so this keeps the conditions only: when cancelling the 12-month plan takes effect,
// where to cancel, that nothing is charged when it is done at least 24 hours before the trial ends (Apple's
// rule, support page 118428), the reminder, and that the store shows the exact price. (The old quiz at /test/ has
// no plan cards and keeps its own longer line: fin.small in js/i18n.)
// The plan is named exactly as on its card (perCommit in home/index.html, without «(iPhone)») and in the app
// (familyCommitTitle).
export const PRICE_NOTE = {
  en: 'Cancelling “12 months, paid monthly” takes effect after the 12th payment. You cancel in your App Store or Google Play settings: cancel at least 24 hours before the trial ends and nothing is charged. We remind you 2 days before the first charge. The store shows the exact price and the plans for your country.',
  de: 'Bei „12 Monate, monatlich zahlen“ wirkt die Kündigung nach der 12. Zahlung. Kündbar in den Einstellungen von App Store oder Google Play: Wer mindestens 24 Stunden vor Ende der Probezeit kündigt, zahlt nichts. Wir erinnern Sie 2 Tage vor der ersten Abbuchung. Den genauen Preis und die Pläne für Ihr Land zeigt der Store.',
  uk: 'Скасування плану «12 місяців, оплата щомісяця» діє після 12-го платежу. Скасувати можна в налаштуваннях App Store чи Google Play: якщо зробити це щонайменше за 24 години до кінця пробного періоду, нічого не спишеться. Нагадаємо за 2 дні до першого списання. Точну ціну і плани для вашої країни показує магазин.',
  fr: `Pour «${NB}12 mois, paiement mensuel${NB}», la résiliation prend effet après le 12e paiement. Vous résiliez dans les réglages de l’App Store ou de Google Play${NB}: si vous résiliez au moins 24 heures avant la fin de l’essai, rien n’est prélevé. Nous vous le rappelons 2 jours avant le premier prélèvement. L’App Store ou Google Play indique le prix exact et les formules pour votre pays.`,
  ar: 'إلغاء خطة «12 شهرًا، والدفع شهري» يسري بعد الدفعة رقم 12. يمكنكم الإلغاء من إعدادات App Store أو Google Play: عند الإلغاء قبل 24 ساعة على الأقل من نهاية الفترة التجريبية لا يُخصم أي مبلغ. نذكّركم قبل أول خصم بيومين. يعرض المتجر السعر الدقيق والخطط المتاحة لبلدكم.',
  ru: 'Отмена плана «12 месяцев, оплата ежемесячно» действует после 12-го платежа. Отменить можно в настройках App Store или Google Play: если сделать это не позднее чем за 24 часа до конца пробного периода, ничего не спишется. Напомним за 2 дня до первого списания. Точную цену и планы для вашей страны показывает магазин.',
};
