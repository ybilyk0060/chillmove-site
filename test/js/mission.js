// The mission, the giving share and «grown-up life»: the blocks the home page and mission.html share.
//   The mission and the four things the app helps grow (self-discipline, discipline, order, kindness):
//   mission.html only (owner 16.12.2026); the home page leads there with one line.
//   Giving (blocks().give, both pages): we teach children to share with those who need help. Every child has
//   the share, at any age (owner 17.12.2026). Four causes, one card each; the help goes first of all to
//   Ukraine, said once in the lead (owner 18.12.2026); the children's cause is sport for children from
//   low-income families and children who suffered from the war. Once the exchange is out (js/features.js:
//   FEATURES.giving, on the owner's word) the same cards carry the money collected: the block asks the giving
//   function (js/give-api.js, action «public») and, as soon as it answers, every card shows «collected $…»
//   with a bar (js/give-bars.js; «$0» with a full bar while nothing is collected: all of the goal is ahead) and,
//   where the owner entered it, «passed on»; one date stands under the cards. No answer: the cards stay
//   with no number, no bar, no goal, no report button, no date and no error line. One closing line says how a
//   parent backs the child's choice (from the app, with their own payment on a monobank page; the Chilliki are
//   never money, 27.12.2026) and that Chill Move directs what is collected itself and publishes the reports;
//   nothing is said as already handed over. Owner 30.12.2026: every cause has a goal of $1,000 (js/give-bars.js),
//   the bar is what is left to it, and in small print: at the goal the money is passed on; the partners of sport
//   and of the animals are named with a button to their Instagram, the other two causes say that a partner will be
//   added later; beside them the button «Report» (until the first goal: why there is none yet). With the switch
//   off: the cards and the lead only, no closing line, the old answer about donations, and the server is not asked.
//   «Grown-up life» (blocks().life, the home page): the week's Chilliki as pay, «My week» as the child sees it,
//   and three short lines: the room, the family tax, pocket money (owner 17.12.2026). Age 8 is advice, the parent
//   decides (app: lifeParYoung); from version 1.0.10 the mode is part of the Family plan, and the block says so.
// Owner 18.12.2026 («сокращай, но никого не запутывай… ничего не пропусти»): the four causes stand on a page
// once (the separate list «How much has been collected» and the sketch of a payment are gone), the mode's
// four cards became three lines, and mission.html is a short page of its own (js/pages.js).
// Until the stores have the share and the mode (js/features.js: FEATURES.life) nothing here is said as
// already there: the «Coming soon» chips say so. The names of the mode are the app's own (app/lib/l10n:
// lifeParTitle, lifeSalary, …).
// Russian (owner 17.12.2026, as in the app): in no list; a device set to Russian gets it by itself.

import { FEATURES } from './features.js';
import { createApi, CAUSES as CAUSE_IDS } from './give-api.js';
import { usd } from './give-text.js';
// No new name is imported from a file that is out already: for some minutes after a publication a browser may
// still hold the older copy of it, and a missing name would leave the page empty (the cache incident of 08.12).
import { bars, barAttrs, fillStyle, goalsFor } from './give-bars.js';

// The partners of the causes (owner 30.12.2026), by name, with their public Instagram pages. A cause with none
// says that a partner will be added later.
const IG = 'https://www.instagram.com/';
export const PARTNERS = Object.freeze({
  kids: [['Yalos Gymnastics', IG + 'sport_center_yalos/'], ['Combat Aikido', IG + 'aikido_combat/']],
  animals: [['Big Heart UA', IG + 'big_heart_ua/']],
  elderly: [], trees: [],
});

const NB = '\u202f'; // French: before : ; ? ! and inside « »

export const TEXT = {
  en: {
    mission: {
      kicker: 'Our mission',
      h: 'A bigger goal than screen time',
      lead: 'Our task is to help you raise an independent child: one who makes their own decisions, sets priorities and gets ready for grown-up life. With Chill Move they practise it every week, starting with screen time.',
      valuesH: 'What we help grow',
      values: [
        ['Self-discipline', 'Their own time and their own Chilliki. When to use them and what to spend them on is your child’s decision, with no daily negotiating.'],
        ['Discipline', 'The same rules every day. When time is up, it is up: the app says so, calmly.'],
        ['Order', 'Chores without bargaining: you set a task, your child does it and marks it done. You approve it, and your child earns Chilliki.'],
        ['Kindness', 'A good deed of your own: your child saves Chilliki for it, and you do it together. Soon: a share of the Chilliki for those who need help.'],
      ],
      kindLive: 'A good deed of your own: your child saves Chilliki for it, and you do it together. Plus a share of the Chilliki for those who need help.',
    },
    life: {
      chip: 'Coming soon · from age 8', chipLive: 'Advised from age 8',
      h: 'Grown-up life, in Chilliki',
      lead: 'The Chilliki of the week become pay. First what has to be paid, then the wishes: the way grown-ups do it. What is left is your child’s to manage alone. These are first lessons in handling what you have earned.',
      week: 'My week', salary: 'Chilliki for the week', room: 'My room', tax: 'Family tax', share: 'Giving share', paid: 'Paid', left: 'Left for you:', help: 'Want to help?',
      points: [
        ['The room:', 'a small, symbolic payment. No debts and no penalties: it is practice, not pressure.'],
        ['Family tax:', 'a tenth for something the whole family shares. What exactly, you decide together.'],
        ['Pocket money, if you wish:', 'Chilliki can be exchanged for pocket money at your rate. Part of Chill Move Family.'],
      ],
      note: 'You decide: it can be switched on before age 8, and off at any time.',
      plan: 'From version 1.0.10 of the app, “Grown-up life” is part of the Chill Move Family plan.', planLive: '“Grown-up life” is part of the Chill Move Family plan.',
    },
    give: {
      chip: 'Giving share',
      h: 'We teach children to share with those who need help',
      lead: 'Every child has a giving share from the start: a tenth of the week’s Chilliki, or more if you wish. Whom to help is your child’s choice, out of four causes. We help first of all in Ukraine.',
      causes: [['Children: sport', 'Training and equipment for children from low-income families and children who suffered from the war.'], ['Animals', 'Animal shelters.'], ['Older people', 'Those who need a hand.'], ['Sakura trees', 'Planting sakura, the Japanese cherry.']],
    },
    stats: {
      money: 'collected', passed: 'passed on', report: 'Report',
      goal: 'Goal: {g}. Once this goal is reached, the money will be passed on.',
      goalEach: 'The goal for each cause: {g}. Once this goal is reached, the money will be passed on.',
      goalMet: 'The goal of {g} has been reached. The money will be passed on, and the report will appear here.',
      noReport: 'We have not reached the first goal yet, so there are no reports. As soon as it is reached, the money will be passed on, and full reports on how it was spent will appear here.',
      reportSoon: 'The report is being prepared and will appear here.',
      partners: ['Sports partners', 'Animal aid partner'], later: 'A partner will be added later.',
      close: 'If you wish, back your child’s choice with real help: from the app, with your own payment on a monobank page. What is collected we direct to these causes ourselves, straight to those who need help, and we will publish the reports here.',
      updated: 'Updated {d}',
      faq: 'No. No donations are paid inside the app, and a child never sees a payment screen. A parent who wishes to can add real help of their own on the website: the payment is made on a monobank page, outside the app.',
    },
    soon: 'Coming soon',
    faqSoon: 'Both are coming in one of the next versions.',
    faq: [
      { q: 'From what age is “Grown-up life”?', a: 'We advise it from age 8, but it is your call: you can switch it on or off for each child separately. The giving share is for every child, at any age.' },
      { q: 'Does the app collect donations?', a: 'No. No donations are paid inside the app, and a child never sees a payment screen. Real help is decided and paid for by a parent, outside the app.' },
    ],
  },
  de: {
    mission: {
      kicker: 'Unsere Mission',
      h: 'Ein größeres Ziel als Bildschirmzeit',
      lead: 'Unsere Aufgabe: Ihnen zu helfen, ein selbstständiges Kind großzuziehen, das eigene Entscheidungen trifft, Prioritäten setzt und sich auf das Erwachsenenleben vorbereitet. Mit Chill Move übt es das jede Woche, angefangen bei der Bildschirmzeit.',
      valuesH: 'Was dabei wächst',
      values: [
        ['Selbstdisziplin', 'Eigene Zeit und eigene Chilliki. Wann und wofür, entscheidet Ihr Kind selbst, ohne tägliches Verhandeln.'],
        ['Disziplin', 'Jeden Tag dieselben Regeln. Ist die Zeit um, dann ist sie um: Das sagt die App, ganz ruhig.'],
        ['Ordnung', 'Aufgaben im Haushalt ohne Feilschen: Sie geben eine Aufgabe, Ihr Kind erledigt sie und hakt sie ab. Sie bestätigen, und Ihr Kind verdient Chilliki.'],
        ['Hilfsbereitschaft', 'Eine eigene gute Tat: Ihr Kind sammelt Chilliki dafür, und Sie machen sie zusammen. Bald: ein Teil der Chilliki für alle, die Hilfe brauchen.'],
      ],
      kindLive: 'Eine eigene gute Tat: Ihr Kind sammelt Chilliki dafür, und Sie machen sie zusammen. Dazu ein Teil der Chilliki für alle, die Hilfe brauchen.',
    },
    life: {
      chip: 'Bald · ab 8 Jahren', chipLive: 'Empfohlen ab 8 Jahren',
      h: 'Leben wie die Großen, in Chilliki',
      lead: 'Die Chilliki der Woche werden zum Wochenlohn. Erst das, was bezahlt werden muss, dann die Wünsche: so wie bei den Großen. Über das, was bleibt, verfügt Ihr Kind selbst. Das sind erste Lektionen im Umgang mit dem, was man verdient hat.',
      week: 'Meine Woche', salary: 'Chilliki für die Woche', room: 'Mein Zimmer', tax: 'Familiensteuer', share: 'Anteil fürs Gute', paid: 'Bezahlt', left: 'Bleibt für dich:', help: 'Möchtest du helfen?',
      points: [
        ['Das Zimmer:', 'ein kleiner, symbolischer Betrag. Ohne Schulden und ohne Strafen: Übung, kein Druck.'],
        ['Familiensteuer:', 'ein Zehntel für etwas Gemeinsames. Wofür genau, entscheiden Sie zusammen.'],
        ['Taschengeld, wenn Sie möchten:', 'Chilliki gegen Taschengeld, den Kurs bestimmen Sie. Teil von Chill Move Family.'],
      ],
      note: 'Sie entscheiden: Einschalten geht auch bei Kindern unter 8 Jahren, ausschalten jederzeit.',
      plan: 'Ab Version 1.0.10 der App gehört „Leben wie die Großen“ zum Plan Chill Move Family.', planLive: '„Leben wie die Großen“ gehört zum Plan Chill Move Family.',
    },
    give: {
      chip: 'Anteil fürs Gute',
      h: 'Wir bringen Kindern bei, mit denen zu teilen, die Hilfe brauchen',
      lead: 'Jedes Kind hat von Anfang an einen Anteil fürs Gute: ein Zehntel der Chilliki der Woche, auf Wunsch mehr. Wem geholfen wird, wählt Ihr Kind selbst, aus vier guten Zwecken. Wir helfen in erster Linie in der Ukraine.',
      causes: [['Kinder: Sport', 'Training und Ausrüstung für Kinder aus Familien mit wenig Geld und für Kinder, die unter dem Krieg gelitten haben.'], ['Tiere', 'Tierheime.'], ['Ältere Menschen', 'Wer allein nicht zurechtkommt.'], ['Sakura-Bäume', 'Pflanzung von Sakura, der japanischen Zierkirsche.']],
    },
    stats: {
      money: 'gesammelt', passed: 'weitergegeben', report: 'Bericht',
      goal: 'Ziel: {g}. Sobald dieses Ziel erreicht ist, wird das Geld weitergegeben.',
      goalEach: 'Das Ziel für jeden guten Zweck: {g}. Sobald dieses Ziel erreicht ist, wird das Geld weitergegeben.',
      goalMet: 'Das Ziel von {g} ist erreicht. Das Geld wird weitergegeben, und der Bericht erscheint hier.',
      noReport: 'Das erste Ziel ist noch nicht erreicht, deshalb gibt es noch keine Berichte. Sobald es erreicht ist, wird das Geld weitergegeben, und hier erscheinen vollständige Berichte darüber, wofür es ausgegeben wurde.',
      reportSoon: 'Der Bericht wird vorbereitet und erscheint hier.',
      partners: ['Partner im Sport', 'Partner für die Tierhilfe'], later: 'Ein Partner kommt später dazu.',
      close: 'Wenn Sie möchten, unterstützen Sie die Wahl Ihres Kindes mit echter Hilfe: aus der App heraus, mit Ihrer eigenen Zahlung auf einer Seite von monobank. Was zusammenkommt, leiten wir selbst an diese guten Zwecke weiter, direkt an die, die Hilfe brauchen, und wir werden die Berichte hier veröffentlichen.',
      updated: 'Stand vom {d}',
      faq: 'Nein. In der App wird nichts für Spenden bezahlt, und ein Kind sieht nie einen Bezahlbildschirm. Wer als Elternteil möchte, gibt auf der Website eigene, echte Hilfe dazu: Bezahlt wird auf einer Seite von monobank, außerhalb der App.',
    },
    soon: 'Bald',
    faqSoon: 'Beides kommt in einer der nächsten Versionen.',
    faq: [
      { q: 'Ab welchem Alter gibt es „Leben wie die Großen“?', a: 'Wir empfehlen es ab 8 Jahren, aber Sie entscheiden: Ein- und ausschalten lässt es sich für jedes Kind einzeln. Den Anteil fürs Gute hat jedes Kind, in jedem Alter.' },
      { q: 'Sammelt die App Spenden?', a: 'Nein. In der App wird nichts für Spenden bezahlt, und ein Kind sieht nie einen Bezahlbildschirm. Über echte Hilfe entscheidet ein Elternteil und bezahlt sie außerhalb der App.' },
    ],
  },
  uk: {
    mission: {
      kicker: 'Наша місія',
      h: 'Мета більша, ніж екранний час',
      lead: 'Наше завдання — допомогти вам виростити самостійну дитину: вона сама ухвалює рішення, розставляє пріоритети й готується до дорослого життя. У Chill Move вона тренує це щотижня, починаючи з екранного часу.',
      valuesH: 'Що ми вирощуємо',
      values: [
        ['Самодисципліна', 'Власний час і власні чіліки. Коли й на що їх витратити, дитина вирішує сама, без щоденних умовлянь.'],
        ['Дисципліна', 'Правила однакові щодня. Час вийшов — отже, вийшов: про це спокійно каже застосунок.'],
        ['Порядок', 'Хатні справи без торгу: ви даєте завдання, дитина виконує й позначає, що зробила. Ви приймаєте, і дитина заробляє чіліки.'],
        ['Доброта', 'Своя добра справа: дитина збирає на неї чіліки, а робите ви її разом. Скоро: частка чіліків тим, кому потрібна допомога.'],
      ],
      kindLive: 'Своя добра справа: дитина збирає на неї чіліки, а робите ви її разом. І частка чіліків тим, кому потрібна допомога.',
    },
    life: {
      chip: 'Скоро · з 8 років', chipLive: 'Радимо з 8 років',
      h: 'Доросле життя в чіліках',
      lead: 'Чіліки за тиждень стають зарплатою. Спочатку обов’язкове, потім бажання: як у дорослих. Тим, що лишилося, дитина розпоряджається сама. Це перші уроки поводження із заробленим.',
      week: 'Мій тиждень', salary: 'Чіліки за тиждень', room: 'Моя кімната', tax: 'Податок сім’ї', share: 'Частка добра', paid: 'Сплачено', left: 'Лишається тобі:', help: 'Хочеш допомогти?',
      points: [
        ['Кімната:', 'невелика символічна плата. Без боргів і покарань: це тренування, а не тиск.'],
        ['Податок сім’ї:', 'десята частина на спільну справу. На що саме, вирішуєте разом.'],
        ['Кишенькові гроші, якщо захочете:', 'чіліки можна обмінювати на кишенькові гроші, курс за вами. Входить у Chill Move Family.'],
      ],
      note: 'Вирішуєте ви: увімкнути можна й раніше, ніж у 8 років, а вимкнути будь-коли.',
      plan: 'З версії застосунку 1.0.10 «Доросле життя» входить у план Chill Move Family.', planLive: '«Доросле життя» входить у план Chill Move Family.',
    },
    give: {
      chip: 'Частка добра',
      h: 'Вчимо дітей ділитися з тими, кому потрібна допомога',
      lead: 'Частка добра є в кожної дитини від початку: десята частина чіліків тижня, а якщо захочете, більше. Кому допомогти, дитина обирає сама з чотирьох справ. Допомагаємо насамперед в Україні.',
      causes: [['Дітям: спорт', 'Тренування та інвентар для дітей із малозабезпечених родин і дітей, які постраждали від війни.'], ['Тваринам', 'Притулки для тварин.'], ['Літнім людям', 'Тим, кому важко самим.'], ['На сакури', 'Висаджування сакури, японської вишні.']],
    },
    stats: {
      money: 'зібрано', passed: 'передано', report: 'Звіт',
      goal: 'Ціль: {g}. Коли цієї цілі буде досягнуто, гроші буде передано.',
      goalEach: 'Ціль для кожної справи: {g}. Коли цієї цілі буде досягнуто, гроші буде передано.',
      goalMet: 'Цілі {g} досягнуто. Гроші буде передано, і тут з’явиться звіт.',
      noReport: 'Ми ще не досягли першої цілі, тому звітів поки немає. Щойно її буде досягнуто, гроші буде передано, а тут з’являться повні звіти про те, на що витрачено гроші.',
      reportSoon: 'Звіт готується і з’явиться тут.',
      partners: ['Партнери в спорті', 'Партнер у допомозі тваринам'], later: 'Партнера додамо пізніше.',
      close: 'Якщо захочете, підтримайте вибір дитини справжньою допомогою: із застосунку, власною оплатою на сторінці monobank. Зібране ми самі спрямовуємо на ці справи, напряму тим, кому потрібна допомога, і публікуватимемо звіти тут.',
      updated: 'Оновлено {d}',
      faq: 'Ні. У застосунку немає оплати пожертв, і дитина не бачить екранів оплати. Хтось із батьків, якщо захоче, додає справжню допомогу від себе на сайті: оплата проходить на сторінці monobank, поза застосунком.',
    },
    soon: 'Скоро',
    faqSoon: 'І те, і те з’явиться в одній із наступних версій.',
    faq: [
      { q: 'З якого віку «Доросле життя»?', a: 'Ми радимо з 8 років, але вирішуєте ви: увімкнути чи вимкнути його можна для кожної дитини окремо. Частка добра є в кожної дитини, у будь-якому віці.' },
      { q: 'Застосунок збирає пожертви?', a: 'Ні. У застосунку немає оплати пожертв, і дитина не бачить екранів оплати. Рішення про справжню допомогу ухвалює хтось із батьків; він і платить, поза застосунком.' },
    ],
  },
  fr: {
    mission: {
      kicker: 'Notre mission',
      h: 'Un objectif plus grand que le temps d’écran',
      lead: `Notre rôle${NB}: vous aider à élever un enfant autonome, qui prend ses décisions, fixe ses priorités et se prépare à la vie d’adulte. Avec Chill Move, il s’y exerce chaque semaine, en commençant par le temps d’écran.`,
      valuesH: 'Ce que nous faisons grandir',
      values: [
        ['Autodiscipline', 'Son temps et ses Chilliki. Quand et pour quoi, c’est votre enfant qui décide, sans négociation quotidienne.'],
        ['Discipline', `Les mêmes règles chaque jour. Quand le temps est écoulé, il est écoulé${NB}: c’est l’appli qui le dit, calmement.`],
        ['Ordre', `Les tâches de la maison sans marchandage${NB}: vous donnez une tâche, votre enfant la fait et la coche. Vous validez, et votre enfant gagne des Chilliki.`],
        ['Gentillesse', `Une bonne action de votre choix${NB}: votre enfant économise des Chilliki, et vous la faites ensemble. Bientôt${NB}: une part des Chilliki pour ceux qui ont besoin d’aide.`],
      ],
      kindLive: `Une bonne action de votre choix${NB}: votre enfant économise des Chilliki, et vous la faites ensemble. Et une part des Chilliki pour ceux qui ont besoin d’aide.`,
    },
    life: {
      chip: 'Bientôt · dès 8 ans', chipLive: 'Conseillé dès 8 ans',
      h: 'La vie de grand, en Chilliki',
      lead: `Les Chilliki de la semaine deviennent une paie. D’abord ce qu’il faut payer, ensuite les envies${NB}: comme chez les grands. Ce qui reste, votre enfant le gère seul. Ce sont les premières leçons pour gérer ce que l’on a gagné.`,
      week: 'Ma semaine', salary: 'Chilliki de la semaine', room: 'Ma chambre', tax: 'Impôt de la famille', share: 'Part solidaire', paid: 'Payé', left: `Il te reste${NB}:`, help: `Tu veux aider${NB}?`,
      points: [
        [`La chambre${NB}:`, `un petit paiement symbolique. Sans dette ni punition${NB}: un entraînement, pas une pression.`],
        [`L’impôt de la famille${NB}:`, 'un dixième pour un projet commun. À quoi il sert, vous le décidez ensemble.'],
        [`De l’argent de poche, si vous le souhaitez${NB}:`, 'votre enfant l’obtient contre des Chilliki, à votre taux. Inclus dans Chill Move Family.'],
      ],
      note: `C’est vous qui décidez${NB}: vous pouvez l’activer avant 8 ans et la désactiver à tout moment.`,
      plan: `À partir de la version 1.0.10 de l’appli, «${NB}La vie de grand${NB}» est incluse dans la formule Chill Move Family.`, planLive: `«${NB}La vie de grand${NB}» est incluse dans la formule Chill Move Family.`,
    },
    give: {
      chip: 'Part solidaire',
      h: 'Nous apprenons aux enfants à partager avec ceux qui ont besoin d’aide',
      lead: `Chaque enfant a une part solidaire dès le début${NB}: un dixième des Chilliki de la semaine, ou plus si vous le souhaitez. Votre enfant choisit qui aider, parmi quatre causes. Nous aidons en premier lieu en Ukraine.`,
      causes: [[`Les enfants${NB}: le sport`, 'Entraînements et équipement pour les enfants de familles à revenus modestes et les enfants qui ont souffert de la guerre.'], ['Les animaux', 'Refuges pour animaux.'], ['Les personnes âgées', 'Celles qui ont besoin d’aide.'], ['Les sakuras', 'Planter des sakuras, les cerisiers du Japon.']],
    },
    stats: {
      money: 'collecté', passed: 'transmis', report: 'Rapport',
      goal: `Objectif${NB}: {g}. Dès que cet objectif sera atteint, l’argent sera transmis.`,
      goalEach: `L’objectif pour chaque cause${NB}: {g}. Dès que cet objectif sera atteint, l’argent sera transmis.`,
      goalMet: 'L’objectif de {g} est atteint. L’argent sera transmis et le rapport paraîtra ici.',
      noReport: 'Le premier objectif n’est pas encore atteint, il n’y a donc pas encore de rapport. Dès que cet objectif sera atteint, l’argent sera transmis et des rapports complets sur son utilisation paraîtront ici.',
      reportSoon: 'Le rapport est en préparation et paraîtra ici.',
      partners: ['Partenaires pour le sport', 'Partenaire pour l’aide aux animaux'], later: 'Un partenaire sera ajouté plus tard.',
      close: `Si vous le souhaitez, soutenez le choix de votre enfant par une aide réelle${NB}: depuis l’appli, avec votre propre paiement sur une page de monobank. Ce qui est collecté, nous le dirigeons nous-mêmes vers ces causes, directement à ceux qui ont besoin d’aide, et nous publierons les rapports ici.`,
      updated: 'Mis à jour le {d}',
      faq: `Non. Rien n’est payé pour des dons dans l’appli, et un enfant ne voit jamais d’écran de paiement. Un parent qui le souhaite ajoute une aide réelle de sa part sur le site${NB}: le paiement se fait sur une page de monobank, en dehors de l’appli.`,
    },
    soon: 'Bientôt',
    faqSoon: 'Les deux arrivent dans l’une des prochaines versions.',
    faq: [
      { q: `À partir de quel âge, «${NB}La vie de grand${NB}»${NB}?`, a: `Nous la conseillons dès 8 ans, mais c’est vous qui décidez${NB}: vous pouvez l’activer ou la désactiver pour chaque enfant séparément. La part solidaire est pour chaque enfant, à tout âge.` },
      { q: `L’appli collecte-t-elle des dons${NB}?`, a: 'Non. Rien n’est payé pour des dons dans l’appli, et un enfant ne voit jamais d’écran de paiement. L’aide réelle est décidée et payée par un parent, en dehors de l’appli.' },
    ],
  },
  ar: {
    mission: {
      kicker: 'رسالتنا',
      h: 'هدف أكبر من وقت الشاشة',
      lead: 'دورنا أن نساعدكم على تربية طفل مستقل: يتخذ قراراته بنفسه، ويرتب أولوياته، ويستعد لحياة الكبار. مع Chill Move يتدرب على ذلك كل أسبوع، بدءًا من وقت الشاشة.',
      valuesH: 'ما نساعد على تنميته',
      values: [
        ['الانضباط الذاتي', 'لطفلكم وقته الخاص وتشيليكي خاصة به. وهو يقرر بنفسه متى يستخدمها وعلى ماذا ينفقها، دون مفاوضات كل يوم.'],
        ['الانضباط', 'القواعد نفسها كل يوم. إذا انتهى الوقت فقد انتهى: التطبيق يقول ذلك بهدوء.'],
        ['الترتيب', 'مهام منزلية دون مساومة: تحددون المهمة، وطفلكم ينجزها ويضع علامة «تم». وعندما تقبلونها يكسب طفلكم تشيليكي.'],
        ['الطيبة', 'عمل خير من اختياركم: يجمع له طفلكم تشيليكي، وتقومون به معًا. قريبًا: حصة من تشيليكي لمن يحتاج إلى المساعدة.'],
      ],
      kindLive: 'عمل خير من اختياركم: يجمع له طفلكم تشيليكي، وتقومون به معًا. وحصة من تشيليكي لمن يحتاج إلى المساعدة.',
    },
    life: {
      chip: 'قريبًا · من عمر 8 سنوات', chipLive: 'ننصح بها من عمر 8 سنوات',
      h: 'حياة الكبار مع تشيليكي',
      lead: 'تصبح تشيليكي الأسبوع مثل الراتب. أولًا ما يجب دفعه، ثم الأمنيات: كما يفعل الكبار. وما يبقى يتصرف به طفلكم بنفسه. هذه هي الدروس الأولى في التعامل مع ما نكسبه.',
      week: 'أسبوعي', salary: 'تشيليكي الأسبوع', room: 'غرفتي', tax: 'ضريبة العائلة', share: 'حصة الخير', paid: 'تم الدفع', left: 'الباقي لي:', help: 'هل نساعد؟',
      points: [
        ['الغرفة:', 'دفعة رمزية صغيرة. دون ديون ودون عقوبات: إنه تدريب لا ضغط.'],
        ['ضريبة العائلة:', 'جزء من عشرة أجزاء لشيء مشترك للعائلة كلها. وما هو بالضبط، تقررونه معًا.'],
        ['مصروف الجيب، إن أردتم:', 'يمكن مبادلة تشيليكي بمصروف الجيب بالمعدل الذي تحددونه. ضمن Chill Move Family.'],
      ],
      note: 'القرار لكم: يمكنكم تفعيلها قبل عمر 8 سنوات، وإيقافها متى شئتم.',
      plan: 'ابتداءً من الإصدار 1.0.10 من التطبيق، «حياة الكبار» جزء من خطة Chill Move Family.', planLive: '«حياة الكبار» جزء من خطة Chill Move Family.',
    },
    give: {
      chip: 'حصة الخير',
      h: 'نعلّم الأطفال المشاركة مع من يحتاج إلى المساعدة',
      lead: 'لكل طفل حصة خير منذ البداية: جزء من عشرة أجزاء من تشيليكي الأسبوع، أو أكثر إن أردتم. وطفلكم يختار بنفسه لمن يقدّم المساعدة، من بين أربعة مجالات. نساعد أولًا في أوكرانيا.',
      causes: [['الأطفال: الرياضة', 'تدريبات ومعدات لأطفال من عائلات محدودة الدخل ولأطفال عانوا من الحرب.'], ['الحيوانات', 'ملاجئ للحيوانات.'], ['كبار السن', 'من يصعب عليهم تدبير أمورهم وحدهم.'], ['أشجار الساكورا', 'زراعة الساكورا، أي الكرز الياباني.']],
    },
    stats: {
      money: 'ما جُمع', passed: 'ما سُلّم', report: 'التقرير',
      goal: 'الهدف: {g}. وعند بلوغ هذا الهدف ستُسلَّم الأموال.',
      goalEach: 'الهدف لكل مجال: {g}. وعند بلوغ هذا الهدف ستُسلَّم الأموال.',
      goalMet: 'تم بلوغ الهدف: {g}. ستُسلَّم الأموال، وسيظهر التقرير هنا.',
      noReport: 'لم نبلغ الهدف الأول بعد، لذلك لا توجد تقارير حتى الآن. وفور بلوغه ستُسلَّم الأموال، وستظهر هنا تقارير كاملة توضح أوجه إنفاق هذه الأموال.',
      reportSoon: 'التقرير قيد الإعداد وسيظهر هنا.',
      partners: ['شركاؤنا في الرياضة', 'شريكنا في مساعدة الحيوانات'], later: 'سيُضاف شريك لاحقًا.',
      close: 'إن أردتم، ادعموا اختيار طفلكم بمساعدة حقيقية: من التطبيق، بدفعة منكم على صفحة monobank. وما يُجمع نوجّهه بأنفسنا إلى هذه المجالات، مباشرة إلى من يحتاج إلى المساعدة، وسننشر التقارير هنا.',
      updated: 'آخر تحديث: {d}',
      faq: 'لا. لا تُدفع أي تبرعات داخل التطبيق، ولا يرى الطفل شاشة دفع أبدًا. ويمكن لأحد الوالدين، عند الرغبة، إضافة مساعدة حقيقية من عنده على الموقع: يتم الدفع على صفحة monobank، خارج التطبيق.',
    },
    soon: 'قريبًا',
    faqSoon: 'ستتوفر كلتاهما في أحد الإصدارات القادمة.',
    faq: [
      { q: 'من أي عمر تبدأ «حياة الكبار»؟', a: 'ننصح بها من عمر 8 سنوات، لكن القرار لكم: يمكنكم تفعيلها أو إيقافها لكل طفل على حدة. أما حصة الخير فهي لكل طفل، في أي عمر.' },
      { q: 'هل يجمع التطبيق تبرعات؟', a: 'لا. لا تُدفع أي تبرعات داخل التطبيق، ولا يرى الطفل شاشة دفع أبدًا. المساعدة الحقيقية يقررها أحد الوالدين، وهو من يدفع، خارج التطبيق.' },
    ],
  },
  ru: {
    mission: {
      kicker: 'Наша миссия',
      h: 'Цель больше, чем экранное время',
      lead: 'Наша задача — помочь вам вырастить самостоятельного ребёнка: он сам принимает решения, расставляет приоритеты и готовится к взрослой жизни. В Chill Move он тренирует это каждую неделю, начиная с экранного времени.',
      valuesH: 'Что мы выращиваем',
      values: [
        ['Самодисциплина', 'Своё время и свои чилики. Когда и на что их потратить, ребёнок решает сам, без ежедневных уговоров.'],
        ['Дисциплина', 'Правила одни на каждый день. Время вышло — значит, вышло: об этом спокойно говорит приложение.'],
        ['Порядок', 'Дела по дому без торга: вы даёте задание, ребёнок делает и отмечает. Вы принимаете, и ребёнок зарабатывает чилики.'],
        ['Доброта', 'Своё доброе дело: ребёнок копит на него чилики, а делаете вы его вместе. Скоро: доля чиликов тем, кому нужна помощь.'],
      ],
      kindLive: 'Своё доброе дело: ребёнок копит на него чилики, а делаете вы его вместе. И доля чиликов тем, кому нужна помощь.',
    },
    life: {
      chip: 'Скоро · с 8 лет', chipLive: 'Советуем с 8 лет',
      h: 'Взрослая жизнь в чиликах',
      lead: 'Чилики за неделю становятся зарплатой. Сначала обязательное, потом желания: как у взрослых. Тем, что осталось, ребёнок распоряжается сам. Это первые уроки обращения с заработанным.',
      week: 'Моя неделя', salary: 'Чилики за неделю', room: 'Моя комната', tax: 'Налог семьи', share: 'Доля добра', paid: 'Оплачено', left: 'Остаётся тебе:', help: 'Хочешь помочь?',
      points: [
        ['Комната:', 'небольшая символическая плата. Без долгов и наказаний: это тренировка, а не давление.'],
        ['Налог семьи:', 'десятая часть на общее дело. На что именно, решаете вместе.'],
        ['Карманные деньги, если захотите:', 'чилики можно менять на карманные деньги, курс за вами. Входит в Chill Move Family.'],
      ],
      note: 'Решаете вы: включить можно и раньше 8 лет, а выключить в любой момент.',
      plan: 'С версии приложения 1.0.10 «Взрослая жизнь» входит в план Chill Move Family.', planLive: '«Взрослая жизнь» входит в план Chill Move Family.',
    },
    give: {
      chip: 'Доля добра',
      h: 'Учим детей делиться с теми, кому нужна помощь',
      lead: 'Доля добра есть у каждого ребёнка с самого начала: десятая часть чиликов недели, а если захотите, больше. Кому помочь, ребёнок выбирает сам из четырёх дел. Помогаем в первую очередь в Украине.',
      causes: [['Детям: спорт', 'Тренировки и инвентарь для детей из малообеспеченных семей и детей, пострадавших от войны.'], ['Животным', 'Приюты для животных.'], ['Пожилым людям', 'Тем, кому трудно одним.'], ['На сакуры', 'Посадка сакуры, японской вишни.']],
    },
    stats: {
      money: 'собрано', passed: 'передано', report: 'Отчёт',
      goal: 'Цель: {g}. При достижении этой цели деньги будут переданы.',
      goalEach: 'Цель для каждого дела: {g}. При достижении этой цели деньги будут переданы.',
      goalMet: 'Цель {g} достигнута. Деньги будут переданы, и здесь появится отчёт.',
      noReport: 'Мы пока не достигли первой цели, поэтому отчётов ещё нет. Как только она будет достигнута, деньги будут переданы, а здесь появятся полные отчёты о том, на что потрачены деньги.',
      reportSoon: 'Отчёт готовится и появится здесь.',
      partners: ['Партнёры по спорту', 'Партнёр по помощи животным'], later: 'Партнёр будет добавлен позже.',
      close: 'Если захотите, поддержите выбор ребёнка настоящей помощью: из приложения, своей оплатой на странице monobank. Собранное мы сами направляем на эти дела, напрямую тем, кому нужна помощь, и будем публиковать отчёты здесь.',
      updated: 'Обновлено {d}',
      faq: 'Нет. В приложении нет оплаты пожертвований, и ребёнок не видит экранов оплаты. Родитель, если захочет, добавляет настоящую помощь от себя на сайте: оплата проходит на странице monobank, вне приложения.',
    },
    soon: 'Скоро',
    faqSoon: 'И то, и другое появится в одной из следующих версий.',
    faq: [
      { q: 'С какого возраста «Взрослая жизнь»?', a: 'Мы советуем с 8 лет, но решаете вы: включить или выключить её можно для каждого ребёнка отдельно. Доля добра есть у каждого ребёнка, в любом возрасте.' },
      { q: 'Приложение собирает пожертвования?', a: 'Нет. В приложении нет оплаты пожертвований, и ребёнок не видит экранов оплаты. Решение о настоящей помощи принимает родитель; он же и платит, вне приложения.' },
    ],
  },
};


// The home page's own lines (OWN in home/index.html) in Russian, so that ?lang=ru reads in one language.
export { default as OWN_RU } from './i18n/home-ru.js';

const VALUE_ICONS = ['🧭', '⏱️', '🧹', '💚'];
// Owner 16.12.2026, late: the site leans on sport, so the children's cause is sport and it comes first.
// Owner 18.12.2026: it is for children from low-income families and children who suffered from the war
// (training, equipment), and every cause helps first of all in Ukraine.
// The trees are of one kind, the sakura: the share goes only to planting them (owner 16.12.2026).
// The other signs are the app's own (app/lib/features/life/domain/life.dart).
const CAUSE_ICONS = ['🤸', '🐶', '👵', '🌸'];
// The app's own defaults: the room is 10, the tax and the share are a tenth of the week's Chilliki each.
export const RENT = 10;
export const shareOf = (allowance) => Math.round(allowance / 10);
export const taxOf = shareOf;

export const CSS = `
.ms .eyebrow{margin-bottom:12px}
.ms-chip{display:inline-flex;align-items:center;font-size:13px;font-weight:600;letter-spacing:.02em;padding:6px 12px;border-radius:999px;margin-bottom:12px;color:#FFE9A6;background:rgba(251,205,67,.12);border:1px solid rgba(251,205,67,.35)}
.ms-chip.plan{color:#CFF5DD;background:rgba(66,205,117,.1);border-color:rgba(95,217,139,.3)}
.ms h3.ms-sub{font-size:18px;font-weight:700;margin-top:28px;letter-spacing:-.01em}
.ms-grid{display:grid;grid-template-columns:1fr;gap:12px;margin-top:14px}
.ms-card{padding:18px 18px 20px}
.ms-ico{display:flex;align-items:center;justify-content:center;flex:none;width:44px;height:44px;border-radius:14px;font-size:24px;line-height:1;background:rgba(255,255,255,.07)}
.ms-card b{display:block;margin-top:12px;font-size:19px;line-height:1.2;letter-spacing:-.015em;font-weight:700}
.ms-card p{margin-top:6px;color:var(--cm-body);font-size:15px;line-height:1.4}
.ms-life{display:grid;gap:14px;margin-top:20px}
.ms-week{padding:16px 18px}
.ms-week>b{font-size:18px;font-weight:700}
.ms-row{display:flex;align-items:center;gap:12px;min-height:52px}
.ms-e{flex:none;width:32px;font-size:24px;text-align:center}
.ms-t{flex:1;min-width:0}
.ms-t b{display:block;font-size:16px;font-weight:600;line-height:1.2}
.ms-t span{display:inline-flex;align-items:center;gap:5px;margin-top:3px;color:var(--cm-body);font-size:14px}
.ms-v{flex:none;display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:16px;white-space:nowrap}
.ms-ok{color:var(--cm-green-text);font-size:15px}.ms-ok svg{width:16px;height:16px}.ms-ok span{display:flex}
.ms-week .c{width:18px;height:18px}
.ms-left{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:6px;padding-top:12px;border-top:1px solid rgba(255,255,255,.1);font-weight:700;font-size:16px}
.ms-help{margin-top:14px;padding:12px 14px 6px;border-radius:14px;background:rgba(66,205,117,.1)}
.ms-help>b{font-size:16px;font-weight:700}
.ms-list{list-style:none;margin:0;padding:0 2px;display:grid;gap:10px}
.ms-list li{position:relative;padding-inline-start:18px;color:var(--cm-body);font-size:15px;line-height:1.4;text-wrap:pretty}
.ms-list li:before{content:"";position:absolute;inset-inline-start:2px;top:.55em;width:6px;height:6px;border-radius:50%;background:var(--cm-green)}
.ms-list b{color:var(--cm-text);font-weight:700}
.ms .small{text-align:start;margin-top:14px;text-wrap:pretty}
.ms .small+.small{margin-top:6px}
.ms-close{margin-top:14px;color:var(--cm-body);font-size:14px;line-height:1.45;max-width:46em;text-wrap:pretty}
.ms-causes{display:grid;gap:10px;margin-top:18px}
.ms-cause{display:grid;grid-template-columns:44px minmax(0,1fr);column-gap:14px;align-items:start;align-content:start;padding:14px 16px}
.ms-cause h3{font-size:17px;line-height:1.2;letter-spacing:-.015em;font-weight:700;text-wrap:balance}
.ms-cause p{margin-top:4px;color:var(--cm-body);font-size:14.5px;line-height:1.4;text-wrap:pretty}
.ms-sum{grid-column:1 / -1;display:grid;gap:7px;margin-top:12px}
.ms-sum:empty{display:none}
.ms-got{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.ms-got span{color:var(--cm-body);font-size:14.5px;line-height:1.3}
.ms-got b{flex:none;font-size:16px;line-height:1.2;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.ms-got{flex-wrap:wrap;row-gap:2px}
.ms-got .ms-left2{font-size:13.5px;color:var(--cm-text);font-variant-numeric:tabular-nums}
.ms-got .ms-sum1{display:inline-flex;align-items:baseline;gap:8px}
.ms-got .ms-sum1 b{color:var(--cm-text)}
.ms-cause .ms-goal{margin:0;color:var(--cm-gray);font-size:12.5px;line-height:1.35}
.ms-foot{grid-column:1 / -1;margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,.08)}
.ms-cause .ms-who{margin:0 0 8px;font-size:13.5px;color:var(--cm-body)}
.ms-acts{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.ms-acts .ms-later{flex:1 1 0;min-width:9em;color:var(--cm-body);font-size:13.5px;line-height:1.35}
.ms-btn{display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);color:var(--cm-text);font:inherit;font-size:14px;font-weight:600;line-height:1.2;text-decoration:none;cursor:pointer}
.ms-btn:hover{background:rgba(255,255,255,.13)}
.ms-btn.ig:before{content:"";flex:none;width:17px;height:17px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2'%3E%3Crect x='3' y='3' width='18' height='18' rx='5.5'/%3E%3Ccircle cx='12' cy='12' r='4.2'/%3E%3Ccircle cx='17.2' cy='6.8' r='.7' fill='%23fff'/%3E%3C/svg%3E") center/contain no-repeat}
.ms-btn.rep{background:transparent;margin-inline-start:auto}
.ms-btn[aria-expanded]:after{content:"";width:7px;height:7px;margin:-3px 1px 0;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .2s}
.ms-btn[aria-expanded=true]:after{transform:rotate(225deg);margin-top:4px}
.ms-cause .ms-rep{margin:10px 0 0;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.05);font-size:13.5px;line-height:1.45}
.ms-cause .ms-rep[hidden]{display:none}
.ms-track{display:block;height:10px;border-radius:999px;background:rgba(255,255,255,.08);overflow:hidden}
.ms-track i{display:block;height:100%;border-radius:inherit;transform-origin:left center}
.rv.in .ms-track i{animation:ms-grow .9s cubic-bezier(.2,.7,.2,1) .15s both}
@keyframes ms-grow{from{transform:scaleX(0)}}
.rv.in .ms-track.to-goal i{animation-name:ms-shrink}
@keyframes ms-shrink{from{width:100%}}
[dir=rtl] .ms-track i{transform-origin:right center}
html:lang(ar) .ms-card b,html:lang(ar) .ms-t b{line-height:1.4}
@media (prefers-reduced-motion:reduce){.rv.in .ms-track i,.rv.in .ms-track.to-goal i{animation:none}.ms-btn[aria-expanded]:after{transition:none}}
.ms-upd{margin-top:10px;color:var(--cm-gray);font-size:13px}
.ms-upd:empty{display:none}
@media (min-width:760px){
  .ms-grid{grid-template-columns:repeat(4,1fr);gap:16px;margin-top:20px}
  .ms-life{grid-template-columns:1fr 1fr;gap:28px;align-items:center;margin-top:28px}
  .ms-week{padding:24px}
  .ms-list{gap:16px}.ms-list li{font-size:17px}
  .ms-causes{grid-template-columns:1fr 1fr;gap:16px;margin-top:28px}
  .ms-cause{padding:20px 22px}
  .ms-cause h3{font-size:19px}.ms-cause p{font-size:15px}
}`;

// The rows of the money collected: the four causes in the app's order, with what the server said about each.
// A cause the server left out is a zero, not a gap; with no answer there are no rows at all.
export function statRows(data) {
  if (!data || !data.causes) return null;
  return CAUSE_IDS.map((id) => {
    const c = data.causes[id] || {};
    return { id, chiliki: c.chiliki || 0, receivedCents: c.receivedCents || 0, passedCents: c.passedCents || 0, reportUrl: c.reportUrl || null };
  });
}
// «17.12.2026» from the server's time stamp; nothing when it is not a date.
export function statDate(iso) {
  const d = new Date(iso || NaN);
  if (Number.isNaN(d.getTime())) return '';
  const two = (n) => String(n).padStart(2, '0');
  return two(d.getDate()) + '.' + two(d.getMonth() + 1) + '.' + d.getFullYear();
}

// The blocks, built with the page's own helpers (el, rv, coin, svg) and numbers (vars).
// page: 'mission' makes the mission's heading the page's own first heading (mission.html).
// loadStats, giving and goals: only for tests, in place of the call to the server, the switch and GOALS.
export function blocks({ el, rv, coin, svg, vars, lang, live = false, page = 'home', loadStats, giving, goals, lifeInFamily = FEATURES.lifeInFamily }) {
  const M = TEXT[lang] || TEXT.en;
  // The switch of the exchange (owner 17.12.2026): until FEATURES.giving is true no page names the bank or
  // any money, both pages keep the old answer about donations, and the server is not asked.
  // (On a developer's machine ?demo=… shows the numbers without the switch.)
  const api = createApi();
  const on = giving ?? (FEATURES.giving === true || !!api.demo);
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
  const head = (chip, t, tag = 'h2') => [
    rv(el('div', {}, chip)),
    rv(el(tag, {}, t.h)),
    rv(el('p', { cls: 'lead' }, t.lead)),
  ];
  const chip = (cls, t) => el('span', { cls: 'ms-chip ' + cls }, t);
  const cards = (list, icons) => rv(el('div', { cls: 'ms-grid' }, list.map(([t, d], i) => el('div', { cls: 'ms-card glass' },
    el('span', { cls: 'ms-ico', 'aria-hidden': 'true' }, icons[i]), el('b', {}, t), el('p', {}, d)))));

  const mission = el('section', { cls: 'sec ms', id: 'mission' },
    head(el('span', { cls: 'eyebrow' }, M.mission.kicker), M.mission, page === 'mission' ? 'h1' : 'h2'),
    rv(el('h3', { cls: 'ms-sub' }, M.mission.valuesH)),
    cards(live ? [...M.mission.values.slice(0, 3), [M.mission.values[3][0], M.mission.kindLive]] : M.mission.values, VALUE_ICONS));

  // «My week» as the child sees it in the app (life_week_card.dart): the pay, the room, the tax, what is left;
  // under it, on its own, the giving share. The share is a wish, so it is not taken off beforehand.
  // Beside it, three short lines: the room, the family tax, pocket money.
  const pay0 = Number(vars.allowance), share = shareOf(pay0), tax = taxOf(pay0);
  const row = (e, t, price, right) => el('div', { cls: 'ms-row' },
    el('span', { cls: 'ms-e', 'aria-hidden': 'true' }, e),
    el('div', { cls: 'ms-t' }, el('b', {}, t), price != null && el('span', {}, coin(), String(price))),
    right);
  const done = (t) => el('span', { cls: 'ms-v ms-ok' }, svg('check', 'span'), t);
  const week = el('div', { cls: 'ms-week glass' },
    el('b', {}, M.life.week),
    row('💰', M.life.salary, null, el('span', { cls: 'ms-v' }, (lang === 'ar' ? '\u200e' : '') + '+' + pay0, coin())),
    row('🏠', M.life.room, RENT, done(M.life.paid)),
    row('🤝', M.life.tax, tax, done(M.life.paid)),
    el('div', { cls: 'ms-left' }, M.life.left + ' ' + (pay0 - RENT - tax), coin()),
    el('div', { cls: 'ms-help' }, el('b', {}, M.life.help),
      row('💚', M.life.share, null, el('span', { cls: 'ms-v' }, String(share), coin()))));
  const life = el('section', { cls: 'sec ms', id: 'life' },
    head(chip('soon', live ? M.life.chipLive : M.life.chip), M.life),
    el('div', { cls: 'ms-life' },
      rv(week),
      rv(el('div', {},
        el('ul', { cls: 'ms-list' }, M.life.points.map(([t, d]) => el('li', {}, el('b', {}, t), ' ', d))),
        el('p', { cls: 'small' }, M.life.note),
        live && el('p', { cls: 'small' }, lifeInFamily ? M.life.planLive : M.life.plan)))));

  // The giving share: the four causes, one card each (icon, name, one line). With the exchange out the block
  // asks the server once; as soon as it answers (zeros too), every card gets
  // «collected $…» and what is left to the goal, a bar in the cause's colour (js/give-bars.js: what is left to
  // the goal), the goal in small print and, where the owner entered it, «passed on»; one date goes under the
  // cards. Under a line, the partners (named without the server too) and, beside them, «Report»: a link once the
  // owner entered one, else a button that opens the reason why there is none yet. No answer: no number, no bar,
  // no goal, no report button (what it says depends on the money), no date and no error line.
  const cells = M.give.causes.map(([t, d], i) => {
    const sum = el('div', { cls: 'ms-sum' });
    const partners = PARTNERS[CAUSE_IDS[i]];
    const who = partners.length
      ? partners.map(([name, href]) => el('a', { cls: 'ms-btn ig', href, target: '_blank', rel: 'noopener noreferrer', dir: 'ltr', 'aria-label': name + ' (Instagram)' }, name))
      : [el('span', { cls: 'ms-later' }, M.stats.later)];
    const acts = el('div', { cls: 'ms-acts' }, who);
    const why = el('div', { cls: 'ms-why' });
    const foot = on && el('div', { cls: 'ms-foot' }, partners.length ? el('p', { cls: 'ms-who' }, M.stats.partners[i]) : null, acts, why);
    return { sum, who, acts, why, card: el('div', { cls: 'ms-cause glass' },
      el('span', { cls: 'ms-ico', 'aria-hidden': 'true' }, CAUSE_ICONS[i]),
      el('div', {}, el('h3', {}, t), el('p', {}, d)),
      sum, foot) };
  });
  // «Report»: the owner's link, or a button that opens and closes one line under it.
  const reportOf = (r, b, i) => {
    if (r.reportUrl) return [el('a', { cls: 'ms-btn rep', href: r.reportUrl, rel: 'noopener' }, M.stats.report)];
    const id = 'ms-rep-' + CAUSE_IDS[i];
    const line = el('p', { cls: 'ms-rep', id, hidden: '' }, r.passedCents || b.left === 0 ? M.stats.reportSoon : M.stats.noReport);
    const btn = el('button', { cls: 'ms-btn rep', type: 'button', 'aria-expanded': 'false', 'aria-controls': id, onclick: () => {
      line.hidden = !line.hidden;
      btn.setAttribute('aria-expanded', String(!line.hidden));
    } }, M.stats.report);
    return [btn, line];
  };
  const upd = el('p', { cls: 'ms-upd' });
  const load = on && (loadStats || api.publicStats);
  if (load) Promise.resolve().then(load).then((data) => {
    const rows = statRows(data);
    // Owner 18.12.2026: «почему там нет полосы… у каждого направления сколько собрано»: the sums and the bars
    // show as soon as the server answers, «$0» with a full bar too. No answer: no rows.
    if (!rows) return;
    const title = (c) => M.give.causes[CAUSE_IDS.indexOf(c)][0];
    const by = (k) => Object.fromEntries(rows.map((r) => [r.id, r[k]]));
    const bs = bars(by('receivedCents'), lang, title, goals || goalsFor(api.demo), by('passedCents'));
    rows.forEach((r, i) => {
      const b = bs[r.id];
      const goal = b.goal && (b.left === 0 ? M.stats.goalMet : M.stats.goal).replace('{g}', usd(b.goal, lang));
      cells[i].sum.replaceChildren(...[
        el('div', { cls: 'ms-got' }, el('span', { cls: 'ms-sum1' }, M.stats.money, el('b', {}, b.sum ?? b.text)), b.togo && el('span', { cls: 'ms-left2' }, b.togo)),
        el('span', { cls: 'ms-track' + (b.goal ? ' to-goal' : ''), ...barAttrs(b) }, el('i', { style: fillStyle(b) })),
        goal && el('p', { cls: 'ms-goal' }, goal),
        r.passedCents ? el('div', { cls: 'ms-got' }, el('span', {}, M.stats.passed), el('b', {}, usd(r.passedCents, lang))) : null,
      ].filter(Boolean));
      const [btn, ...line] = reportOf(r, b, i);
      cells[i].acts.replaceChildren(...cells[i].who, btn);
      cells[i].why.replaceChildren(...line);
    });
    const date = statDate(data.updatedAt);
    if (date) upd.replaceChildren(M.stats.updated.replace('{d}', date));
  }).catch(() => { /* the causes stay without numbers */ });
  const give = el('section', { cls: 'sec ms', id: 'give' },
    head(chip('plan', live ? M.give.chip : M.soon + ' · ' + M.give.chip), M.give),
    rv(el('div', {}, el('div', { cls: 'ms-causes' }, cells.map((c) => c.card)), upd)),
    on && rv(el('p', { cls: 'ms-close' }, M.stats.close)));

  // The answer about the age says «in one of the next versions» only until the stores have both. The answer
  // about donations names the website and monobank only once the exchange is out.
  const list = on ? M.faq.map((f, i) => (i === 1 ? { q: f.q, a: M.stats.faq } : f)) : M.faq;
  // (That the mode is part of the Family plan, owner 22.12.2026, stands in the block itself: with the version's
  // number until both stores have it, FEATURES.lifeInFamily.)
  const age = [list[0].a, !live && M.faqSoon].filter(Boolean).join(' ');
  const faq = [{ q: list[0].q, a: age }, ...list.slice(1)];
  return { mission, life, give, faq };
}
