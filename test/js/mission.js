// The mission page (owner 16.12.2026): the home page with what Chill Move is for said out loud. It adds
//   the mission and the four things the app helps grow (self-discipline, discipline, order, kindness),
//   giving: we teach children to share with those who need help, and the four directions we chose for
//   it. Every child has the share, at any age (owner 17.12.2026). The block is about the child's own
//   share and says nothing about anybody else's money,
//   the «grown-up life» mode (from 8; so far only in test builds of the app): the week's Chilliki as
//   pay, the room and a tax for something the whole family shares (owner 17.12.2026),
//   a sketch of turning a child's share into money on the website (nothing is connected). It stands until
//   the exchange is out (js/features.js: FEATURES.giving, on the owner's word). Then its place is taken by
//   «How much has been collected» (owner 17.12.2026, changed 18.12.2026): the public counter of the giving
//   share. For each cause: the money collected, in dollars («$0» while it is nothing), the Chilliki that
//   became help, and what was passed on with its report once the owner enters it. The numbers come from the
//   giving function (js/give-api.js, action «public»); when it does not answer the four causes stand
//   without numbers and without an error line. A parent pays on give.html. The answer about donations
//   changes with the same switch (stats.faq). Until the switch the sketch and that answer stay as they were.
//   The four causes (owner 18.12.2026): the help goes first of all to Ukraine; the children's cause is sport
//   for children from low-income families and children who suffered from the war. What is collected Chill
//   Move directs itself, straight to those who need help: no organisation in between is named or promised,
//   and nothing is said as already handed over.
// home/mission.build.mjs makes mission.html out of home/index.html and this file, so the page follows
// the home page by itself. A preview: not linked from anywhere, not indexed.
// Until the stores have the share and the mode (js/features.js: FEATURES.life) nothing here is said as
// already there: the «Coming soon» and «Sketch» chips say what each block is. Since 17.12.2026 the home page
// shows the share and the mode too (blocks().give and .life); the mission and the sketch (later the counter) stay here. The names of the mode are the app's own (app/lib/l10n: lifeParTitle, lifeSalary, …).
// Russian (owner 17.12.2026, as in the app): in no list; a device set to Russian gets it by itself.

import { FEATURES } from './features.js';
import { createApi, CAUSES as CAUSE_IDS } from './give-api.js';
import { usd, fmtInt } from './give-text.js';

const NB = ' '; // French: before : ; ? ! and inside « »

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
        ['Order', 'Chores without bargaining: you set a task once, your child does it and marks it done.'],
        ['Kindness', 'Good deeds the whole family does together. Soon: a share of the Chilliki for those who need help.'],
      ],
      kindLive: 'Good deeds the whole family does together, and a share of the Chilliki for those who need help.',
    },
    life: {
      chip: 'Coming soon · from age 8', chipLive: 'From age 8',
      h: 'Grown-up life, in Chilliki',
      lead: 'From age 8 the Chilliki of the week become pay. First what has to be paid, then the wishes: the way grown-ups do it. These are first lessons in handling what you have earned.',
      week: 'My week', salary: 'Weekly pay', room: 'My room', tax: 'Family tax', share: 'Giving share', paid: 'Paid', given: 'Given', left: 'Left for wishes:',
      points: [
        ['Pay, not a gift', 'Your child manages the Chilliki of the week alone. Nobody says what to spend them on.'],
        ['The room comes first', 'A small, symbolic payment for their own room. No debts and no penalties: it is practice, not pressure.'],
        ['A tax for the family', 'A tenth goes to something the whole family shares. What to spend it on, you decide together.'],
        ['Pocket money, if you wish', 'Chilliki can be exchanged for pocket money. The rate and the decision are yours.'],
      ],
      note: 'You switch it on yourself for each child. Children under 8 never see it.',
    },
    give: {
      chip: 'Giving share',
      h: 'We teach children to share with those who need help',
      lead: 'Every child has a giving share from the start: a tenth of the week’s Chilliki, or more if you wish. Whom to help is your child’s choice. We picked four causes; the first is sport for children who could not take it up otherwise.',
      causes: [['Children: sport', 'Training and equipment for children from low-income families and children who suffered from the war. First of all in Ukraine.'], ['Animals', 'Animal shelters. First of all in Ukraine.'], ['Older people', 'Those who need a hand. First of all in Ukraine.'], ['Sakura trees', 'We chose one tree: the sakura, the Japanese cherry. This share will go only to planting them. First of all in Ukraine.']],
    },
    pay: {
      chip: 'Sketch',
      h: 'Chilliki turn into real help',
      lead: 'Your child gives a share in the app. You exchange it for money here on the website, at a rate you set yourself, and it goes to the cause your child chose.',
      steps: ['Your child gives a share in the app', 'You pay here on the website, by card', 'We publish where the money went'],
      whom: 'Whom to help', sum: 'How much', btn: 'Soon',
      note: 'This is a sketch: payment is not connected and nothing is charged. Donations are never paid inside the app.',
    },
    stats: {
      h: 'How much has been collected',
      lead: 'Children give Chilliki, parents turn them into money. Here you can see how much has been collected for each cause.',
      steps: ['Your child gives a share in the app', 'A parent pays on a monobank page', 'We publish the reports here'],
      money: 'collected', given: 'Chilliki turned into help', passed: 'passed on', report: 'Report',
      note: 'What is collected we direct to these good deeds ourselves: straight to those who need help, first of all in Ukraine. We publish the reports here.',
      updated: 'Updated {d}',
      faq: 'No. No donations are paid inside the app, and a child never sees a payment screen. A parent who wishes to can turn the giving share into money on the website: the payment is made on a monobank page, outside the app.',
    },
    soon: 'Coming soon',
    faqSoon: 'Both are coming in one of the next versions.',
    faq: [
      { q: 'From what age is “Grown-up life”?', a: 'From age 8, and you switch it on yourself for each child. The giving share is for every child, at any age.' },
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
        ['Ordnung', 'Aufgaben im Haushalt ohne Feilschen: Sie legen eine Aufgabe einmal fest, Ihr Kind erledigt sie und hakt sie ab.'],
        ['Hilfsbereitschaft', 'Gute Taten der ganzen Familie. Bald: ein Teil der Chilliki für alle, die Hilfe brauchen.'],
      ],
      kindLive: 'Gute Taten der ganzen Familie und ein Teil der Chilliki für alle, die Hilfe brauchen.',
    },
    life: {
      chip: 'Bald · ab 8 Jahren', chipLive: 'Ab 8 Jahren',
      h: 'Leben wie die Großen, in Chilliki',
      lead: 'Ab 8 Jahren werden die Chilliki der Woche zum Wochenlohn. Erst das, was bezahlt werden muss, dann die Wünsche: so wie bei den Großen. Das sind erste Lektionen im Umgang mit dem, was man verdient hat.',
      week: 'Meine Woche', salary: 'Wochenlohn', room: 'Mein Zimmer', tax: 'Familiensteuer', share: 'Anteil fürs Gute', paid: 'Bezahlt', given: 'Gegeben', left: 'Bleibt für Wünsche:',
      points: [
        ['Ein Lohn, kein Geschenk', 'Über die Chilliki der Woche verfügt Ihr Kind selbst. Niemand sagt ihm, wofür es sie ausgibt.'],
        ['Zuerst das Zimmer', 'Ein kleiner, symbolischer Betrag für das eigene Zimmer. Ohne Schulden und ohne Strafen: Es ist Übung, kein Druck.'],
        ['Eine Steuer für die Familie', 'Ein Zehntel geht an etwas Gemeinsames für die ganze Familie. Wofür, entscheiden Sie zusammen.'],
        ['Taschengeld, wenn Sie möchten', 'Chilliki lassen sich gegen Taschengeld tauschen. Kurs und Entscheidung liegen bei Ihnen.'],
      ],
      note: 'Sie schalten es selbst für jedes Kind ein. Kinder unter 8 Jahren sehen es nie.',
    },
    give: {
      chip: 'Anteil fürs Gute',
      h: 'Wir bringen Kindern bei, mit denen zu teilen, die Hilfe brauchen',
      lead: 'Jedes Kind hat von Anfang an einen Anteil fürs Gute: ein Zehntel der Chilliki der Woche, auf Wunsch mehr. Wem geholfen wird, wählt Ihr Kind selbst. Wir haben vier Bereiche ausgewählt; der erste ist Sport für Kinder, die ihn sich sonst nicht leisten könnten.',
      causes: [['Kinder: Sport', 'Training und Ausrüstung für Kinder aus Familien mit wenig Geld und für Kinder, die unter dem Krieg gelitten haben. In erster Linie in der Ukraine.'], ['Tiere', 'Tierheime. In erster Linie in der Ukraine.'], ['Ältere Menschen', 'Wer allein nicht zurechtkommt. In erster Linie in der Ukraine.'], ['Sakura-Bäume', 'Wir haben uns für einen Baum entschieden: die Sakura, die japanische Zierkirsche. Dieser Anteil ist nur für ihre Pflanzung gedacht. In erster Linie in der Ukraine.']],
    },
    pay: {
      chip: 'Entwurf',
      h: 'Aus Chilliki wird echte Hilfe',
      lead: 'Ihr Kind gibt in der App einen Anteil. Sie wandeln ihn hier auf der Website in Geld um, zu einem Kurs, den Sie selbst festlegen, und das Geld geht an den Zweck, den Ihr Kind gewählt hat.',
      steps: ['Ihr Kind gibt in der App einen Anteil', 'Sie zahlen hier auf der Website, per Karte', 'Wir veröffentlichen, wohin das Geld ging'],
      whom: 'Wofür', sum: 'Wie viel', btn: 'Bald',
      note: 'Das ist ein Entwurf: Die Bezahlfunktion ist nicht eingerichtet, es wird nichts abgebucht. Spenden werden nie in der App bezahlt.',
    },
    stats: {
      h: 'Wie viel schon gesammelt wurde',
      lead: 'Kinder geben Chilliki, Eltern machen daraus Geld. Hier sehen Sie, wie viel für jeden Zweck zusammengekommen ist.',
      steps: ['Ihr Kind gibt in der App einen Anteil', 'Ein Elternteil zahlt auf einer Seite von monobank', 'Wir veröffentlichen die Berichte hier'],
      money: 'gesammelt', given: 'Chilliki, die zu Hilfe wurden', passed: 'weitergegeben', report: 'Bericht',
      note: 'Was zusammenkommt, leiten wir selbst an diese guten Zwecke weiter: direkt an die, die Hilfe brauchen, in erster Linie in der Ukraine. Die Berichte veröffentlichen wir hier.',
      updated: 'Stand vom {d}',
      faq: 'Nein. In der App wird nichts für Spenden bezahlt, und ein Kind sieht nie einen Bezahlbildschirm. Wer als Elternteil möchte, wandelt den Anteil fürs Gute auf der Website in Geld um: Bezahlt wird auf einer Seite von monobank, außerhalb der App.',
    },
    soon: 'Bald',
    faqSoon: 'Beides kommt in einer der nächsten Versionen.',
    faq: [
      { q: 'Ab welchem Alter gibt es „Leben wie die Großen“?', a: 'Ab 8 Jahren, und Sie schalten es selbst für jedes Kind ein. Den Anteil fürs Gute hat jedes Kind, in jedem Alter.' },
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
        ['Порядок', 'Хатні справи без торгу: ви один раз даєте завдання, дитина виконує й позначає, що зробила.'],
        ['Доброта', 'Добрі справи всією родиною. Скоро: частка чіліків тим, кому потрібна допомога.'],
      ],
      kindLive: 'Добрі справи всією родиною і частка чіліків тим, кому потрібна допомога.',
    },
    life: {
      chip: 'Скоро · з 8 років', chipLive: 'З 8 років',
      h: 'Доросле життя в чіліках',
      lead: 'З 8 років чіліки за тиждень стають зарплатою. Спочатку обов’язкове, потім бажання: як у дорослих. Це перші уроки поводження із заробленим.',
      week: 'Мій тиждень', salary: 'Зарплата за тиждень', room: 'Моя кімната', tax: 'Податок сім’ї', share: 'Частка добра', paid: 'Сплачено', given: 'Віддано', left: 'На бажання лишається:',
      points: [
        ['Зарплата, а не подарунок', 'Чіліками за тиждень дитина розпоряджається сама. Ніхто не каже, на що їх витрачати.'],
        ['Спочатку кімната', 'Невелика символічна плата за власну кімнату. Без боргів і покарань: це тренування, а не тиск.'],
        ['Податок на спільну справу', 'Десята частина йде на спільну справу родини. На що саме, вирішуєте разом.'],
        ['Кишенькові гроші, якщо захочете', 'Чіліки можна міняти на кишенькові гроші. Курс і рішення за вами.'],
      ],
      note: 'Режим ви вмикаєте самі для кожної дитини. Діти до 8 років його не бачать.',
    },
    give: {
      chip: 'Частка добра',
      h: 'Вчимо дітей ділитися з тими, кому потрібна допомога',
      lead: 'Частка добра є в кожної дитини від початку: десята частина чіліків тижня, а якщо захочете, більше. Кому допомогти, дитина обирає сама. Ми обрали чотири напрями; перший — спорт для дітей, які інакше не могли б ним займатися.',
      causes: [['Дітям: спорт', 'Тренування та інвентар для дітей із малозабезпечених родин і дітей, які постраждали від війни. Насамперед в Україні.'], ['Тваринам', 'Притулки для тварин. Насамперед в Україні.'], ['Літнім людям', 'Тим, кому важко самим. Насамперед в Україні.'], ['На сакури', 'Ми обрали одне дерево: сакуру. Ця частка піде лише на висаджування сакур. Насамперед в Україні.']],
    },
    pay: {
      chip: 'Начерк',
      h: 'Чіліки стають справжньою допомогою',
      lead: 'Дитина віддає частку в застосунку. Ви міняєте її на гроші тут, на сайті, за власним курсом, і вони йдуть на справу, яку обрала дитина.',
      steps: ['Дитина віддає частку в застосунку', 'Ви платите тут, на сайті, карткою', 'Ми публікуємо, куди пішли гроші'],
      whom: 'Кому допомогти', sum: 'Скільки', btn: 'Скоро',
      note: 'Це начерк: оплату не підключено, нічого не списується. У застосунку пожертви не оплачуються.',
    },
    stats: {
      h: 'Скільки вже зібрано',
      lead: 'Діти віддають чіліки, батьки перетворюють їх на гроші. Тут видно, скільки зібрано на кожну справу.',
      steps: ['Дитина віддає частку в застосунку', 'Хтось із батьків платить на сторінці monobank', 'Ми публікуємо звіти тут'],
      money: 'зібрано', given: 'чіліків стало допомогою', passed: 'передано', report: 'Звіт',
      note: 'Зібране ми самі спрямовуємо на ці добрі справи: напряму тим, кому потрібна допомога, насамперед в Україні. Звіти публікуємо тут.',
      updated: 'Оновлено {d}',
      faq: 'Ні. У застосунку немає оплати пожертв, і дитина не бачить екранів оплати. Хтось із батьків, якщо захоче, перетворює частку добра на гроші на сайті: оплата проходить на сторінці monobank, поза застосунком.',
    },
    soon: 'Скоро',
    faqSoon: 'І те, і те з’явиться в одній із наступних версій.',
    faq: [
      { q: 'З якого віку «Доросле життя»?', a: 'З 8 років, і вмикаєте його ви самі для кожної дитини. Частка добра є в кожної дитини, у будь-якому віці.' },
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
        ['Ordre', `Les tâches de la maison sans marchandage${NB}: vous donnez une tâche une fois, votre enfant la fait et la coche.`],
        ['Gentillesse', `De bonnes actions faites en famille. Bientôt${NB}: une part des Chilliki pour ceux qui ont besoin d’aide.`],
      ],
      kindLive: 'De bonnes actions faites en famille, et une part des Chilliki pour ceux qui ont besoin d’aide.',
    },
    life: {
      chip: 'Bientôt · dès 8 ans', chipLive: 'Dès 8 ans',
      h: 'La vie de grand, en Chilliki',
      lead: `Dès 8 ans, les Chilliki de la semaine deviennent une paie. D’abord ce qu’il faut payer, ensuite les envies${NB}: comme chez les grands. Ce sont les premières leçons pour gérer ce que l’on a gagné.`,
      week: 'Ma semaine', salary: 'Paie de la semaine', room: 'Ma chambre', tax: 'Impôt de la famille', share: 'Part solidaire', paid: 'Payé', given: 'Donné', left: `Reste pour les envies${NB}:`,
      points: [
        ['Une paie, pas un cadeau', 'Votre enfant gère seul les Chilliki de la semaine. Personne ne lui dit à quoi les dépenser.'],
        ['La chambre d’abord', `Un petit paiement symbolique pour sa chambre. Sans dette ni punition${NB}: c’est un entraînement, pas une pression.`],
        ['Un impôt pour la famille', 'Un dixième va à un projet commun de la famille. À quoi il sert, vous le décidez ensemble.'],
        ['De l’argent de poche, si vous le souhaitez', 'Les Chilliki peuvent s’échanger contre de l’argent de poche. Le taux et la décision vous appartiennent.'],
      ],
      note: 'Vous l’activez vous-même pour chaque enfant. Les enfants de moins de 8 ans ne le voient jamais.',
    },
    give: {
      chip: 'Part solidaire',
      h: 'Nous apprenons aux enfants à partager avec ceux qui ont besoin d’aide',
      lead: `Chaque enfant a une part solidaire dès le début${NB}: un dixième des Chilliki de la semaine, ou plus si vous le souhaitez. Votre enfant choisit qui aider. Nous avons retenu quatre causes${NB}; la première${NB}: le sport pour les enfants qui n’y auraient pas accès autrement.`,
      causes: [[`Les enfants${NB}: le sport`, 'Entraînements et équipement pour les enfants de familles à revenus modestes et les enfants qui ont souffert de la guerre. En premier lieu en Ukraine.'], ['Les animaux', 'Refuges pour animaux. En premier lieu en Ukraine.'], ['Les personnes âgées', 'Celles qui ont besoin d’aide. En premier lieu en Ukraine.'], ['Les sakuras', `Nous avons choisi un seul arbre${NB}: le sakura, le cerisier du Japon. Cette part servira uniquement à en planter. En premier lieu en Ukraine.`]],
    },
    pay: {
      chip: 'Ébauche',
      h: 'Les Chilliki deviennent une aide réelle',
      lead: 'Votre enfant donne une part dans l’appli. Vous l’échangez contre de l’argent ici, sur le site, au taux que vous fixez vous-même, et il va à la cause choisie par votre enfant.',
      steps: ['Votre enfant donne une part dans l’appli', 'Vous payez ici, sur le site, par carte', 'Nous publions où l’argent est allé'],
      whom: 'Qui aider', sum: 'Combien', btn: 'Bientôt',
      note: `Ceci est une ébauche${NB}: le paiement n’est pas activé, rien n’est débité. Les dons ne sont jamais payés dans l’appli.`,
    },
    stats: {
      h: 'Combien a déjà été collecté',
      lead: 'Les enfants donnent des Chilliki, les parents les transforment en argent. Ici, on voit combien a été collecté pour chaque cause.',
      steps: ['Votre enfant donne une part dans l’appli', 'Un parent paie sur une page de monobank', 'Nous publions les rapports ici'],
      money: 'collecté', given: 'Chilliki devenus une aide', passed: 'transmis', report: 'Rapport',
      note: `Ce qui est collecté, nous le dirigeons nous-mêmes vers ces bonnes causes${NB}: directement à ceux qui ont besoin d’aide, en premier lieu en Ukraine. Nous publions les rapports ici.`,
      updated: 'Mis à jour le {d}',
      faq: `Non. Rien n’est payé pour des dons dans l’appli, et un enfant ne voit jamais d’écran de paiement. Un parent qui le souhaite transforme la part solidaire en argent sur le site${NB}: le paiement se fait sur une page de monobank, en dehors de l’appli.`,
    },
    soon: 'Bientôt',
    faqSoon: 'Les deux arrivent dans l’une des prochaines versions.',
    faq: [
      { q: `À partir de quel âge, «${NB}La vie de grand${NB}»${NB}?`, a: 'Dès 8 ans, et vous l’activez vous-même pour chaque enfant. La part solidaire est pour chaque enfant, à tout âge.' },
      { q: `L’appli collecte-t-elle des dons${NB}?`, a: 'Non. Rien n’est payé pour des dons dans l’appli, et un enfant ne voit jamais d’écran de paiement. L’aide réelle est décidée et payée par un parent, en dehors de l’appli.' },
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
        ['Порядок', 'Дела по дому без торга: вы один раз даёте задание, ребёнок делает и отмечает.'],
        ['Доброта', 'Добрые дела всей семьёй. Скоро: доля чиликов тем, кому нужна помощь.'],
      ],
      kindLive: 'Добрые дела всей семьёй и доля чиликов тем, кому нужна помощь.',
    },
    life: {
      chip: 'Скоро · с 8 лет', chipLive: 'С 8 лет',
      h: 'Взрослая жизнь в чиликах',
      lead: 'С 8 лет чилики за неделю становятся зарплатой. Сначала обязательное, потом желания: как у взрослых. Это первые уроки обращения с заработанным.',
      week: 'Моя неделя', salary: 'Зарплата за неделю', room: 'Моя комната', tax: 'Налог семьи', share: 'Доля добра', paid: 'Оплачено', given: 'Отдано', left: 'На желания остаётся:',
      points: [
        ['Зарплата, а не подарок', 'Чиликами за неделю ребёнок распоряжается сам. Никто не говорит, на что их тратить.'],
        ['Сначала комната', 'Небольшая символическая плата за свою комнату. Без долгов и наказаний: это тренировка, а не давление.'],
        ['Налог на общее дело', 'Десятая часть идёт на общее дело семьи. На что именно, решаете вместе.'],
        ['Карманные деньги, если захотите', 'Чилики можно менять на карманные деньги. Курс и решение за вами.'],
      ],
      note: 'Режим вы включаете сами для каждого ребёнка. Дети младше 8 лет его не видят.',
    },
    give: {
      chip: 'Доля добра',
      h: 'Учим детей делиться с теми, кому нужна помощь',
      lead: 'Доля добра есть у каждого ребёнка с самого начала: десятая часть чиликов недели, а если захотите, больше. Кому помочь, ребёнок выбирает сам. Мы выбрали четыре направления; первое — спорт для детей, которые иначе не смогли бы им заниматься.',
      causes: [['Детям: спорт', 'Тренировки и инвентарь для детей из малообеспеченных семей и детей, пострадавших от войны. В первую очередь в Украине.'], ['Животным', 'Приюты для животных. В первую очередь в Украине.'], ['Пожилым людям', 'Тем, кому трудно одним. В первую очередь в Украине.'], ['На сакуры', 'Мы выбрали одно дерево: сакуру. Эта доля пойдёт только на посадку сакур. В первую очередь в Украине.']],
    },
    pay: {
      chip: 'Набросок',
      h: 'Чилики превращаются в настоящую помощь',
      lead: 'Ребёнок отдаёт долю в приложении. Вы меняете её на деньги здесь, на сайте, по своему курсу, и они идут на дело, которое выбрал ребёнок.',
      steps: ['Ребёнок отдаёт долю в приложении', 'Вы платите здесь, на сайте, картой', 'Мы публикуем, куда ушли деньги'],
      whom: 'Кому помочь', sum: 'Сколько', btn: 'Скоро',
      note: 'Это набросок: оплата не подключена, ничего не списывается. В приложении пожертвования не оплачиваются.',
    },
    stats: {
      h: 'Сколько уже собрано',
      lead: 'Дети отдают чилики, родители превращают их в деньги. Здесь видно, сколько собрано на каждое дело.',
      steps: ['Ребёнок отдаёт долю в приложении', 'Родитель платит на странице monobank', 'Мы публикуем отчёты здесь'],
      money: 'собрано', given: 'чиликов стало помощью', passed: 'передано', report: 'Отчёт',
      note: 'Собранное мы сами направляем на эти добрые дела: напрямую тем, кому нужна помощь, в первую очередь в Украине. Отчёты публикуем здесь.',
      updated: 'Обновлено {d}',
      faq: 'Нет. В приложении нет оплаты пожертвований, и ребёнок не видит экранов оплаты. Родитель, если захочет, превращает долю добра в деньги на сайте: оплата проходит на странице monobank, вне приложения.',
    },
    soon: 'Скоро',
    faqSoon: 'И то, и другое появится в одной из следующих версий.',
    faq: [
      { q: 'С какого возраста «Взрослая жизнь»?', a: 'С 8 лет, и включаете её вы сами для каждого ребёнка. Доля добра есть у каждого ребёнка, в любом возрасте.' },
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
// The trees are one tree, the sakura: the share goes only to planting them (owner 16.12.2026).
// The other signs are the app's own (app/lib/features/life/domain/life.dart).
const CAUSE_ICONS = ['🤸', '🐶', '👵', '🌸'];
// The app's own defaults: the room is 10, the tax and the share are a tenth of the week's Chilliki each.
export const RENT = 10;
export const shareOf = (allowance) => Math.round(allowance / 10);
export const taxOf = shareOf;

export const CSS = `
.ms .eyebrow{margin-bottom:12px}
.ms-chip{display:inline-flex;align-items:center;font-size:12px;font-weight:600;letter-spacing:.02em;padding:6px 12px;border-radius:999px;margin-bottom:12px;color:#FFE9A6;background:rgba(251,205,67,.12);border:1px solid rgba(251,205,67,.35)}
.ms-chip.plan{color:#CFF5DD;background:rgba(66,205,117,.1);border-color:rgba(95,217,139,.3)}
.ms-chip.draft{color:#C9D3FF;background:rgba(90,122,247,.16);border-color:rgba(143,166,255,.28)}
.ms h3.ms-sub{font-size:18px;font-weight:700;margin-top:28px;letter-spacing:-.01em}
.ms-grid{display:grid;grid-template-columns:1fr;gap:12px;margin-top:14px}
.ms-card{padding:18px 18px 20px}
.ms-ico{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:14px;font-size:24px;background:rgba(255,255,255,.07)}
.ms-card b{display:block;margin-top:12px;font-size:19px;line-height:1.2;letter-spacing:-.015em;font-weight:700}
.ms-card p{margin-top:6px;color:var(--cm-body);font-size:15px;line-height:1.4}
.ms-first .ms-card:first-child{background:linear-gradient(180deg,rgba(66,205,117,.16),rgba(255,255,255,.03));border-color:rgba(95,217,139,.35)}
.ms-life{display:grid;gap:14px;margin-top:20px}
.ms-week{padding:18px}
.ms-week>b{font-size:18px;font-weight:700}
.ms-row{display:flex;align-items:center;gap:12px;min-height:56px}
.ms-e{flex:none;width:32px;font-size:24px;text-align:center}
.ms-t{flex:1;min-width:0}
.ms-t b{display:block;font-size:16px;font-weight:600;line-height:1.2}
.ms-t span{display:inline-flex;align-items:center;gap:5px;margin-top:3px;color:var(--cm-body);font-size:14px}
.ms-v{flex:none;display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:16px;white-space:nowrap}
.ms-ok{color:var(--cm-green-text);font-size:15px}.ms-ok svg{width:16px;height:16px}.ms-ok span{display:flex}
.ms-week .c{width:18px;height:18px}
.ms-left{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:8px;padding-top:14px;border-top:1px solid rgba(255,255,255,.1);font-weight:700;font-size:16px}
.ms-pts{display:grid;gap:10px}
.ms-pt{padding:14px 16px;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08)}
.ms-pt b{display:block;font-size:16px;font-weight:700}
.ms-pt p{margin-top:4px;color:var(--cm-body);font-size:14.5px;line-height:1.4}
.ms .small{text-align:left;margin-top:14px}
.ms-steps{list-style:none;padding:0;margin:16px 0 0;display:grid;gap:8px;counter-reset:ms}
.ms-steps li{display:flex;align-items:center;gap:12px;color:var(--cm-body);font-size:15px;line-height:1.35;counter-increment:ms}
.ms-steps li:before{content:counter(ms);flex:none;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;color:#fff;background:rgba(90,122,247,.45)}
.ms-pay{margin-top:16px;padding:18px;border-style:dashed}
.ms-lab{font-size:13px;font-weight:600;color:var(--cm-body);margin-top:14px}
.ms-lab:first-child{margin-top:0}
.ms-opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.ms-opt{min-height:44px;padding:8px 14px;border-radius:14px;font:inherit;font-weight:600;font-size:15px;color:var(--cm-text);background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);cursor:pointer}
.ms-opt[aria-pressed=true]{background:rgba(90,122,247,.3);border-color:rgba(143,166,255,.7)}
.ms-pay .btn{margin-top:16px;width:100%}
.ms-pay .btn[disabled]{opacity:.55;cursor:default;box-shadow:none}
.ms-pay .btn[disabled]:after{display:none}
.ms-sum{margin-top:16px}
.ms-stats{display:grid;gap:12px}
.ms-stat{padding:16px 16px 6px}
.ms-nums:empty,.ms-upd:empty{display:none}
.ms-stat:has(.ms-nums:empty){padding-bottom:16px}
.ms-stat h3{display:flex;align-items:center;gap:10px;font-size:17px;line-height:1.2;font-weight:700}
.ms-stat h3 span{flex:none;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:12px;font-size:20px;background:rgba(255,255,255,.07)}
.ms-nums{margin-top:12px}
.ms-nums>div{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;border-top:1px solid rgba(255,255,255,.08)}
.ms-nums span{color:var(--cm-body);font-size:14.5px;line-height:1.3}
.ms-nums b{flex:none;display:flex;align-items:center;gap:6px;font-size:17px;line-height:1.15;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.ms-nums .c{width:18px;height:18px}
.ms-nums a{display:inline-block;margin:-14px 0;padding:14px 4px;font-weight:600;text-decoration:underline;text-underline-offset:3px}
.ms-upd{margin-top:10px;color:var(--cm-gray);font-size:12.5px}
@media (min-width:760px){
  .ms-grid{grid-template-columns:repeat(4,1fr);gap:16px;margin-top:20px}
  .ms-grid.ms-first{grid-template-columns:2fr 1fr 1fr 1fr}
  .ms-life{grid-template-columns:1fr 1fr;gap:20px;align-items:start;margin-top:28px}
  .ms-week{padding:24px}
  .ms-pay{max-width:560px}
  .ms-stats{grid-template-columns:1fr 1fr;gap:16px}
  .ms-steps{grid-template-columns:repeat(3,1fr);gap:16px}
}`;

// The blocks, built with the home page's own helpers (el, rv, coin, svg) and numbers (vars).
// The counter's rows: the four causes in the app's order, with what the server said about each. Zeros are
// rows too (nothing collected yet reads «$0»); with no answer there are no rows at all.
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

// loadStats and giving: only for tests, in place of the call to the server and of the switch.
export function blocks({ el, rv, coin, svg, vars, lang, live = false, loadStats, giving }) {
  const M = TEXT[lang] || TEXT.en;
  // The switch of the exchange (owner 17.12.2026): until FEATURES.giving is true, nothing a visitor sees
  // changes: mission.html keeps the sketch of a payment, both pages keep the old answer about donations,
  // and the server is not asked. (On a developer's machine ?demo=… shows the counter without the switch.)
  const api = createApi();
  const on = giving ?? (FEATURES.giving === true || !!api.demo);
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
  const head = (chip, t) => [
    rv(el('div', {}, chip)),
    rv(el('h2', {}, t.h)),
    rv(el('p', { cls: 'lead' }, t.lead)),
  ];
  const chip = (cls, t) => el('span', { cls: 'ms-chip ' + cls }, t);
  const cards = (list, icons, cls = '') => rv(el('div', { cls: 'ms-grid' + cls }, list.map(([t, d], i) => el('div', { cls: 'ms-card glass' },
    el('span', { cls: 'ms-ico', 'aria-hidden': 'true' }, icons[i]), el('b', {}, t), el('p', {}, d)))));

  const mission = el('section', { cls: 'sec ms', id: 'mission' },
    head(el('span', { cls: 'eyebrow' }, M.mission.kicker), M.mission),
    rv(el('h3', { cls: 'ms-sub' }, M.mission.valuesH)),
    cards(live ? [...M.mission.values.slice(0, 3), [M.mission.values[3][0], M.mission.kindLive]] : M.mission.values, VALUE_ICONS));

  // «My week» as the child sees it in the app: the pay, the room, the tax, the share, what is left.
  const pay0 = Number(vars.allowance), share = shareOf(pay0), tax = taxOf(pay0);
  const row = (e, t, price, right) => el('div', { cls: 'ms-row' },
    el('span', { cls: 'ms-e', 'aria-hidden': 'true' }, e),
    el('div', { cls: 'ms-t' }, el('b', {}, t), price != null && el('span', {}, coin(), String(price))),
    right);
  const done = (t) => el('span', { cls: 'ms-v ms-ok' }, svg('check', 'span'), t);
  const week = el('div', { cls: 'ms-week glass' },
    el('b', {}, M.life.week),
    row('💰', M.life.salary, null, el('span', { cls: 'ms-v' }, '+' + pay0, coin())),
    row('🏠', M.life.room, RENT, done(M.life.paid)),
    row('🤝', M.life.tax, tax, done(M.life.paid)),
    row(CAUSE_ICONS[0], M.life.share, share, done(M.life.given)),
    el('div', { cls: 'ms-left' }, M.life.left + ' ' + (pay0 - RENT - tax - share), coin()));
  const life = el('section', { cls: 'sec ms', id: 'life' },
    head(chip('soon', live ? M.life.chipLive : M.life.chip), M.life),
    el('div', { cls: 'ms-life' },
      rv(week),
      rv(el('div', { cls: 'ms-pts' }, M.life.points.map(([t, d]) => el('div', { cls: 'ms-pt' }, el('b', {}, t), el('p', {}, d)))))),
    rv(el('p', { cls: 'small' }, M.life.note)));

  const give = el('section', { cls: 'sec ms', id: 'give' },
    head(chip('plan', live ? M.give.chip : M.soon + ' · ' + M.give.chip), M.give),
    cards(M.give.causes, CAUSE_ICONS, ' ms-first'));

  // A sketch of the payment on the website: the choices can be tapped, the button does nothing.
  const sym = String(vars.month || '').replace(/[\d.,\s]/g, '') || '€';
  const money = (n) => (sym === '$' ? '$' + n : n + ' ' + sym);
  const opts = (list, at) => {
    const bs = list.map((t, i) => el('button', { cls: 'ms-opt', type: 'button', 'aria-pressed': String(i === at),
      onclick: () => bs.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i))) }, t));
    return el('div', { cls: 'ms-opts' }, bs);
  };
  const pay = el('section', { cls: 'sec ms', id: 'help' },
    head(chip('draft', M.pay.chip), M.pay),
    rv(el('ol', { cls: 'ms-steps' }, M.pay.steps.map((t) => el('li', {}, t)))),
    rv(el('div', { cls: 'ms-pay glass' },
      el('p', { cls: 'ms-lab' }, M.pay.whom),
      opts(M.give.causes.map(([t], i) => CAUSE_ICONS[i] + ' ' + t), 0),
      el('p', { cls: 'ms-lab' }, M.pay.sum),
      opts([5, 10, 20].map(money), 1),
      el('button', { cls: 'btn', type: 'button', disabled: '' }, M.pay.btn),
      el('p', { cls: 'small' }, M.pay.note))));

  // «How much has been collected»: built only when the page asks for it (blocks().pay is read by mission.html
  // alone, so the home page never calls the server). The four causes stand at once; under each, when the
  // server answers: the money collected (also when it is nothing: «$0»), the Chilliki that became help, and,
  // once the owner has entered it, what was passed on with its report. With no answer the causes stay as
  // they are: no numbers and no error line.
  const stats = () => {
    const cells = M.give.causes.map(([t], i) => {
      const nums = el('div', { cls: 'ms-nums' });
      return { nums, card: el('div', { cls: 'ms-stat glass' }, el('h3', {}, el('span', { 'aria-hidden': 'true' }, CAUSE_ICONS[i]), t), nums) };
    });
    const upd = el('p', { cls: 'ms-upd' });
    const load = loadStats || api.publicStats;
    if (load) Promise.resolve().then(load).then((data) => {
      const rows = statRows(data);
      if (!rows) return;
      const num = (v, label, more) => el('div', {}, el('span', {}, label, more && [' · ', more]), el('b', {}, v));
      rows.forEach((r, i) => {
        const report = r.reportUrl && el('a', { href: r.reportUrl, rel: 'noopener' }, M.stats.report);
        cells[i].nums.replaceChildren(...[
          num(usd(r.receivedCents, lang), M.stats.money),
          num([coin(), fmtInt(r.chiliki, lang)], M.stats.given),
          r.passedCents ? num(usd(r.passedCents, lang), M.stats.passed, report) : report && el('div', {}, el('span', {}, report)),
        ].filter(Boolean));
      });
      const date = statDate(data.updatedAt);
      if (date) upd.replaceChildren(M.stats.updated.replace('{d}', date));
    }).catch(() => { /* the causes stay without numbers */ });
    return el('section', { cls: 'sec ms', id: 'collected' },
      head(chip('plan', M.give.chip), M.stats),
      rv(el('ol', { cls: 'ms-steps' }, M.stats.steps.map((t) => el('li', {}, t)))),
      rv(el('div', { cls: 'ms-sum' }, el('div', { cls: 'ms-stats' }, cells.map((c) => c.card)), upd)),
      rv(el('p', { cls: 'small' }, M.stats.note)));
  };

  // The answer about the age says «in one of the next versions» only until the stores have both. The answer
  // about donations names the website and monobank only once the exchange is out.
  const list = on ? M.faq.map((f, i) => (i === 1 ? { q: f.q, a: M.stats.faq } : f)) : M.faq;
  const faq = live ? list : [{ q: list[0].q, a: list[0].a + ' ' + M.faqSoon }, ...list.slice(1)];
  // mission.html shows `pay` after the giving share: the sketch until the exchange is out, the counter after.
  let made;
  return { mission, life, give, faq, get pay() { return on ? (made ||= stats()) : pay; } };
}
