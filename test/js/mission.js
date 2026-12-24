// The mission, the giving share and «grown-up life»: the blocks the home page and mission.html share.
//   The mission and the four things the app helps grow (self-discipline, discipline, order, kindness):
//   mission.html only (owner 16.12.2026); the home page leads there with one line.
//   Giving (blocks().give, both pages): we teach children to share with those who need help. Every child has
//   the share, at any age (owner 17.12.2026). Four causes, one card each; the help goes first of all to
//   Ukraine, said once in the lead (owner 18.12.2026); the children's cause is sport for children from
//   low-income families and children who suffered from the war. Once the exchange is out (js/features.js:
//   FEATURES.giving, on the owner's word) the same cards carry the money collected: the block asks the giving
//   function (js/give-api.js, action «public») and, as soon as it answers, every card shows «collected $…»
//   with a bar (js/give-bars.js; «$0» with an empty track while nothing is collected, owner 18.12.2026) and,
//   where the owner entered it, «passed on» with its report; one date stands under the cards. No answer: the
//   cards stay as they are, with no number, no bar, no date and no error line. One closing line says how the
//   Chilliki turn into money (a parent, from the app, paying on a monobank page) and that Chill Move directs
//   what is collected itself and publishes the reports: no organisation in between is named or promised, and
//   nothing is said as already handed over. With the switch off: the cards and the lead only, no closing
//   line, the old answer about donations, and the server is not asked.
//   «Grown-up life» (blocks().life, the home page; from 8): the week's Chilliki as pay, «My week» as the
//   child sees it, and three short lines: the room, the family tax, pocket money (owner 17.12.2026).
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
import { bars, barAttrs, fillStyle, goalsFor } from './give-bars.js';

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
      lead: 'From age 8 the Chilliki of the week become pay. First what has to be paid, then the wishes: the way grown-ups do it. What is left is your child’s to manage alone. These are first lessons in handling what you have earned.',
      week: 'My week', salary: 'Chilliki for the week', room: 'My room', tax: 'Family tax', share: 'Giving share', paid: 'Paid', given: 'Given', left: 'Left for wishes:',
      points: [
        ['The room:', 'a small, symbolic payment. No debts and no penalties: it is practice, not pressure.'],
        ['Family tax:', 'a tenth for something the whole family shares. What exactly, you decide together.'],
        ['Pocket money, if you wish:', 'Chilliki can be exchanged for pocket money. The rate and the decision are yours.'],
      ],
      note: 'You switch it on yourself for each child. Children under 8 never see it.',
    },
    give: {
      chip: 'Giving share',
      h: 'We teach children to share with those who need help',
      lead: 'Every child has a giving share from the start: a tenth of the week’s Chilliki, or more if you wish. Whom to help is your child’s choice, out of four causes. We help first of all in Ukraine.',
      causes: [['Children: sport', 'Training and equipment for children from low-income families and children who suffered from the war.'], ['Animals', 'Animal shelters.'], ['Older people', 'Those who need a hand.'], ['Sakura trees', 'Planting sakura, the Japanese cherry: we chose one tree.']],
    },
    stats: {
      money: 'collected', passed: 'passed on', report: 'Report',
      close: 'A parent who wishes to can turn the Chilliki given into money: from the app, with the payment on a monobank page. What is collected we direct to these causes ourselves, straight to those who need help, and we publish the reports here.',
      updated: 'Updated {d}',
      faq: 'No. No donations are paid inside the app, and a child never sees a payment screen. A parent who wishes to can turn the giving share into money on the website: the payment is made on a monobank page, outside the app.',
    },
    soon: 'Coming soon',
    faqFamily: '“Grown-up life” is part of the Chill Move Family plan.',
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
      lead: 'Ab 8 Jahren werden die Chilliki der Woche zum Wochenlohn. Erst das, was bezahlt werden muss, dann die Wünsche: so wie bei den Großen. Über das, was bleibt, verfügt Ihr Kind selbst. Das sind erste Lektionen im Umgang mit dem, was man verdient hat.',
      week: 'Meine Woche', salary: 'Chilliki für die Woche', room: 'Mein Zimmer', tax: 'Familiensteuer', share: 'Anteil fürs Gute', paid: 'Bezahlt', given: 'Gegeben', left: 'Bleibt für Wünsche:',
      points: [
        ['Das Zimmer:', 'ein kleiner, symbolischer Betrag. Ohne Schulden und ohne Strafen: Übung, kein Druck.'],
        ['Familiensteuer:', 'ein Zehntel für etwas Gemeinsames. Wofür genau, entscheiden Sie zusammen.'],
        ['Taschengeld, wenn Sie möchten:', 'Chilliki lassen sich in Taschengeld tauschen. Kurs und Entscheidung liegen bei Ihnen.'],
      ],
      note: 'Sie schalten es selbst für jedes Kind ein. Kinder unter 8 Jahren sehen es nie.',
    },
    give: {
      chip: 'Anteil fürs Gute',
      h: 'Wir bringen Kindern bei, mit denen zu teilen, die Hilfe brauchen',
      lead: 'Jedes Kind hat von Anfang an einen Anteil fürs Gute: ein Zehntel der Chilliki der Woche, auf Wunsch mehr. Wem geholfen wird, wählt Ihr Kind selbst, aus vier guten Zwecken. Wir helfen in erster Linie in der Ukraine.',
      causes: [['Kinder: Sport', 'Training und Ausrüstung für Kinder aus Familien mit wenig Geld und für Kinder, die unter dem Krieg gelitten haben.'], ['Tiere', 'Tierheime.'], ['Ältere Menschen', 'Wer allein nicht zurechtkommt.'], ['Sakura-Bäume', 'Pflanzung von Sakura, der japanischen Zierkirsche: Wir haben uns für einen Baum entschieden.']],
    },
    stats: {
      money: 'gesammelt', passed: 'weitergegeben', report: 'Bericht',
      close: 'Wer als Elternteil möchte, macht aus den gegebenen Chilliki Geld: aus der App heraus, bezahlt wird auf einer Seite von monobank. Was zusammenkommt, leiten wir selbst an diese guten Zwecke weiter, direkt an die, die Hilfe brauchen, und veröffentlichen die Berichte hier.',
      updated: 'Stand vom {d}',
      faq: 'Nein. In der App wird nichts für Spenden bezahlt, und ein Kind sieht nie einen Bezahlbildschirm. Wer als Elternteil möchte, wandelt den Anteil fürs Gute auf der Website in Geld um: Bezahlt wird auf einer Seite von monobank, außerhalb der App.',
    },
    soon: 'Bald',
    faqFamily: '„Leben wie die Großen“ gehört zum Abo Chill Move Family.',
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
      lead: 'З 8 років чіліки за тиждень стають зарплатою. Спочатку обов’язкове, потім бажання: як у дорослих. Тим, що лишилося, дитина розпоряджається сама. Це перші уроки поводження із заробленим.',
      week: 'Мій тиждень', salary: 'Чіліки за тиждень', room: 'Моя кімната', tax: 'Податок сім’ї', share: 'Частка добра', paid: 'Сплачено', given: 'Віддано', left: 'На бажання лишається:',
      points: [
        ['Кімната:', 'невелика символічна плата. Без боргів і покарань: це тренування, а не тиск.'],
        ['Податок сім’ї:', 'десята частина на спільну справу. На що саме, вирішуєте разом.'],
        ['Кишенькові гроші, якщо захочете:', 'чіліки можна обмінювати на кишенькові гроші. Курс і рішення за вами.'],
      ],
      note: 'Режим ви вмикаєте самі для кожної дитини. Діти до 8 років його не бачать.',
    },
    give: {
      chip: 'Частка добра',
      h: 'Вчимо дітей ділитися з тими, кому потрібна допомога',
      lead: 'Частка добра є в кожної дитини від початку: десята частина чіліків тижня, а якщо захочете, більше. Кому допомогти, дитина обирає сама з чотирьох справ. Допомагаємо насамперед в Україні.',
      causes: [['Дітям: спорт', 'Тренування та інвентар для дітей із малозабезпечених родин і дітей, які постраждали від війни.'], ['Тваринам', 'Притулки для тварин.'], ['Літнім людям', 'Тим, кому важко самим.'], ['На сакури', 'Висаджування сакур: ми обрали одне дерево.']],
    },
    stats: {
      money: 'зібрано', passed: 'передано', report: 'Звіт',
      close: 'Віддані чіліки хтось із батьків, якщо захоче, перетворює на гроші: із застосунку, оплата на сторінці monobank. Зібране ми самі спрямовуємо на ці справи, напряму тим, кому потрібна допомога, і публікуємо звіти тут.',
      updated: 'Оновлено {d}',
      faq: 'Ні. У застосунку немає оплати пожертв, і дитина не бачить екранів оплати. Хтось із батьків, якщо захоче, перетворює частку добра на гроші на сайті: оплата проходить на сторінці monobank, поза застосунком.',
    },
    soon: 'Скоро',
    faqFamily: '«Доросле життя» входить у план Chill Move Family.',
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
      lead: `Dès 8 ans, les Chilliki de la semaine deviennent une paie. D’abord ce qu’il faut payer, ensuite les envies${NB}: comme chez les grands. Ce qui reste, votre enfant le gère seul. Ce sont les premières leçons pour gérer ce que l’on a gagné.`,
      week: 'Ma semaine', salary: 'Chilliki de la semaine', room: 'Ma chambre', tax: 'Impôt de la famille', share: 'Part solidaire', paid: 'Payé', given: 'Donné', left: `Reste pour les envies${NB}:`,
      points: [
        [`La chambre${NB}:`, `un petit paiement symbolique. Sans dette ni punition${NB}: un entraînement, pas une pression.`],
        [`L’impôt de la famille${NB}:`, 'un dixième pour un projet commun. À quoi il sert, vous le décidez ensemble.'],
        [`De l’argent de poche, si vous le souhaitez${NB}:`, 'les Chilliki s’échangent contre de l’argent de poche. Le taux et la décision sont à vous.'],
      ],
      note: 'Vous l’activez vous-même pour chaque enfant. Les enfants de moins de 8 ans ne le voient jamais.',
    },
    give: {
      chip: 'Part solidaire',
      h: 'Nous apprenons aux enfants à partager avec ceux qui ont besoin d’aide',
      lead: `Chaque enfant a une part solidaire dès le début${NB}: un dixième des Chilliki de la semaine, ou plus si vous le souhaitez. Votre enfant choisit qui aider, parmi quatre causes. Nous aidons en premier lieu en Ukraine.`,
      causes: [[`Les enfants${NB}: le sport`, 'Entraînements et équipement pour les enfants de familles à revenus modestes et les enfants qui ont souffert de la guerre.'], ['Les animaux', 'Refuges pour animaux.'], ['Les personnes âgées', 'Celles qui ont besoin d’aide.'], ['Les sakuras', `Planter des sakuras, les cerisiers du Japon${NB}: nous avons choisi un seul arbre.`]],
    },
    stats: {
      money: 'collecté', passed: 'transmis', report: 'Rapport',
      close: `Un parent qui le souhaite transforme les Chilliki donnés en argent${NB}: depuis l’appli, le paiement se fait sur une page de monobank. Ce qui est collecté, nous le dirigeons nous-mêmes vers ces causes, directement à ceux qui ont besoin d’aide, et nous publions les rapports ici.`,
      updated: 'Mis à jour le {d}',
      faq: `Non. Rien n’est payé pour des dons dans l’appli, et un enfant ne voit jamais d’écran de paiement. Un parent qui le souhaite transforme la part solidaire en argent sur le site${NB}: le paiement se fait sur une page de monobank, en dehors de l’appli.`,
    },
    soon: 'Bientôt',
    faqFamily: `«${NB}La vie de grand${NB}» est incluse dans la formule Chill Move Family.`,
    faqSoon: 'Les deux arrivent dans l’une des prochaines versions.',
    faq: [
      { q: `À partir de quel âge, «${NB}La vie de grand${NB}»${NB}?`, a: 'Dès 8 ans, et vous l’activez vous-même pour chaque enfant. La part solidaire est pour chaque enfant, à tout âge.' },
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
        ['الترتيب', 'مهام منزلية دون مساومة: تحددون المهمة مرة واحدة، وطفلكم ينجزها ويضع علامة «تم».'],
        ['الطيبة', 'أعمال خير تقوم بها العائلة كلها معًا. قريبًا: حصة من تشيليكي لمن يحتاج إلى المساعدة.'],
      ],
      kindLive: 'أعمال خير تقوم بها العائلة كلها معًا، وحصة من تشيليكي لمن يحتاج إلى المساعدة.',
    },
    life: {
      chip: 'قريبًا · من عمر 8 سنوات', chipLive: 'من عمر 8 سنوات',
      h: 'حياة الكبار مع تشيليكي',
      lead: 'من عمر 8 سنوات تصبح تشيليكي الأسبوع مثل الراتب. أولًا ما يجب دفعه، ثم الأمنيات: كما يفعل الكبار. وما يبقى يتصرف به طفلكم بنفسه. هذه هي الدروس الأولى في التعامل مع ما نكسبه.',
      week: 'أسبوعي', salary: 'تشيليكي الأسبوع', room: 'غرفتي', tax: 'ضريبة العائلة', share: 'حصة الخير', paid: 'تم الدفع', given: 'تم العطاء', left: 'يبقى للأمنيات:',
      points: [
        ['الغرفة:', 'دفعة رمزية صغيرة. دون ديون ودون عقوبات: إنه تدريب لا ضغط.'],
        ['ضريبة العائلة:', 'جزء من عشرة أجزاء لشيء مشترك للعائلة كلها. وما هو بالضبط، تقررونه معًا.'],
        ['مصروف الجيب، إن أردتم:', 'يمكن مبادلة تشيليكي بمصروف الجيب. معدل المبادلة والقرار لكم.'],
      ],
      note: 'تفعّلون هذا الوضع بأنفسكم لكل طفل. والأطفال دون 8 سنوات لا يرونه أبدًا.',
    },
    give: {
      chip: 'حصة الخير',
      h: 'نعلّم الأطفال المشاركة مع من يحتاج إلى المساعدة',
      lead: 'لكل طفل حصة خير منذ البداية: جزء من عشرة أجزاء من تشيليكي الأسبوع، أو أكثر إن أردتم. وطفلكم يختار بنفسه لمن يقدّم المساعدة، من بين أربعة مجالات. نساعد أولًا في أوكرانيا.',
      causes: [['الأطفال: الرياضة', 'تدريبات ومعدات لأطفال من عائلات محدودة الدخل ولأطفال عانوا من الحرب.'], ['الحيوانات', 'ملاجئ للحيوانات.'], ['كبار السن', 'من يصعب عليهم تدبير أمورهم وحدهم.'], ['أشجار الساكورا', 'زراعة الساكورا، أي الكرز الياباني: هذه هي الشجرة التي اخترناها.']],
    },
    stats: {
      money: 'ما جُمع', passed: 'ما سُلّم', report: 'التقرير',
      close: 'يمكن لأحد الوالدين، عند الرغبة، تحويل تشيليكي المقدَّمة إلى مبلغ من المال: من التطبيق، والدفع على صفحة monobank. وما يُجمع نوجّهه بأنفسنا إلى هذه المجالات، مباشرة إلى من يحتاج إلى المساعدة، وننشر التقارير هنا.',
      updated: 'آخر تحديث: {d}',
      faq: 'لا. لا تُدفع أي تبرعات داخل التطبيق، ولا يرى الطفل شاشة دفع أبدًا. ويمكن لأحد الوالدين، عند الرغبة، تحويل حصة الخير إلى مبلغ من المال على الموقع: يتم الدفع على صفحة monobank، خارج التطبيق.',
    },
    soon: 'قريبًا',
    faqFamily: '«حياة الكبار» جزء من خطة Chill Move Family.',
    faqSoon: 'ستتوفر كلتاهما في أحد الإصدارات القادمة.',
    faq: [
      { q: 'من أي عمر تبدأ «حياة الكبار»؟', a: 'من عمر 8 سنوات، وأنتم تفعّلونها بأنفسكم لكل طفل. أما حصة الخير فهي لكل طفل، في أي عمر.' },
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
        ['Порядок', 'Дела по дому без торга: вы один раз даёте задание, ребёнок делает и отмечает.'],
        ['Доброта', 'Добрые дела всей семьёй. Скоро: доля чиликов тем, кому нужна помощь.'],
      ],
      kindLive: 'Добрые дела всей семьёй и доля чиликов тем, кому нужна помощь.',
    },
    life: {
      chip: 'Скоро · с 8 лет', chipLive: 'С 8 лет',
      h: 'Взрослая жизнь в чиликах',
      lead: 'С 8 лет чилики за неделю становятся зарплатой. Сначала обязательное, потом желания: как у взрослых. Тем, что осталось, ребёнок распоряжается сам. Это первые уроки обращения с заработанным.',
      week: 'Моя неделя', salary: 'Чилики за неделю', room: 'Моя комната', tax: 'Налог семьи', share: 'Доля добра', paid: 'Оплачено', given: 'Отдано', left: 'На желания остаётся:',
      points: [
        ['Комната:', 'небольшая символическая плата. Без долгов и наказаний: это тренировка, а не давление.'],
        ['Налог семьи:', 'десятая часть на общее дело. На что именно, решаете вместе.'],
        ['Карманные деньги, если захотите:', 'чилики можно менять на карманные деньги. Курс и решение за вами.'],
      ],
      note: 'Режим вы включаете сами для каждого ребёнка. Дети младше 8 лет его не видят.',
    },
    give: {
      chip: 'Доля добра',
      h: 'Учим детей делиться с теми, кому нужна помощь',
      lead: 'Доля добра есть у каждого ребёнка с самого начала: десятая часть чиликов недели, а если захотите, больше. Кому помочь, ребёнок выбирает сам из четырёх дел. Помогаем в первую очередь в Украине.',
      causes: [['Детям: спорт', 'Тренировки и инвентарь для детей из малообеспеченных семей и детей, пострадавших от войны.'], ['Животным', 'Приюты для животных.'], ['Пожилым людям', 'Тем, кому трудно одним.'], ['На сакуры', 'Посадка сакур: мы выбрали одно дерево.']],
    },
    stats: {
      money: 'собрано', passed: 'передано', report: 'Отчёт',
      close: 'Отданные чилики родитель, если захочет, превращает в деньги: из приложения, оплата на странице monobank. Собранное мы сами направляем на эти дела, напрямую тем, кому нужна помощь, и публикуем отчёты здесь.',
      updated: 'Обновлено {d}',
      faq: 'Нет. В приложении нет оплаты пожертвований, и ребёнок не видит экранов оплаты. Родитель, если захочет, превращает долю добра в деньги на сайте: оплата проходит на странице monobank, вне приложения.',
    },
    soon: 'Скоро',
    faqFamily: '«Взрослая жизнь» входит в план Chill Move Family.',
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
.ms-list{list-style:none;margin:0;padding:0 2px;display:grid;gap:10px}
.ms-list li{position:relative;padding-inline-start:18px;color:var(--cm-body);font-size:15px;line-height:1.4;text-wrap:pretty}
.ms-list li:before{content:"";position:absolute;inset-inline-start:2px;top:.55em;width:6px;height:6px;border-radius:50%;background:var(--cm-green)}
.ms-list b{color:var(--cm-text);font-weight:700}
.ms .small{text-align:start;margin-top:14px;text-wrap:pretty}
.ms-close{margin-top:14px;color:var(--cm-body);font-size:14px;line-height:1.45;max-width:46em;text-wrap:pretty}
.ms-causes{display:grid;gap:10px;margin-top:18px}
.ms-cause{display:grid;grid-template-columns:44px minmax(0,1fr);column-gap:14px;align-items:start;padding:14px 16px}
.ms-cause h3{font-size:17px;line-height:1.2;letter-spacing:-.015em;font-weight:700;text-wrap:balance}
.ms-cause p{margin-top:4px;color:var(--cm-body);font-size:14.5px;line-height:1.4;text-wrap:pretty}
.ms-sum{grid-column:1 / -1;display:grid;gap:7px;margin-top:12px}
.ms-sum:empty{display:none}
.ms-got{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.ms-got span{color:var(--cm-body);font-size:14.5px;line-height:1.3}
.ms-got b{flex:none;font-size:16px;line-height:1.2;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.ms-got a{display:inline-block;margin:-13px 0;padding:13px 4px;font-weight:600;text-decoration:underline;text-underline-offset:3px}
.ms-track{display:block;height:10px;border-radius:999px;background:rgba(255,255,255,.08);overflow:hidden}
.ms-track i{display:block;height:100%;border-radius:inherit;transform-origin:left center}
.rv.in .ms-track i{animation:ms-grow .9s cubic-bezier(.2,.7,.2,1) .15s both}
@keyframes ms-grow{from{transform:scaleX(0)}}
[dir=rtl] .ms-track i{transform-origin:right center}
html:lang(ar) .ms-card b,html:lang(ar) .ms-t b{line-height:1.4}
@media (prefers-reduced-motion:reduce){.rv.in .ms-track i{animation:none}}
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

  // «My week» as the child sees it in the app: the pay, the room, the tax, the share, what is left.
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
    row(CAUSE_ICONS[0], M.life.share, share, done(M.life.given)),
    el('div', { cls: 'ms-left' }, M.life.left + ' ' + (pay0 - RENT - tax - share), coin()));
  const life = el('section', { cls: 'sec ms', id: 'life' },
    head(chip('soon', live ? M.life.chipLive : M.life.chip), M.life),
    el('div', { cls: 'ms-life' },
      rv(week),
      rv(el('div', {},
        el('ul', { cls: 'ms-list' }, M.life.points.map(([t, d]) => el('li', {}, el('b', {}, t), ' ', d))),
        el('p', { cls: 'small' }, M.life.note)))));

  // The giving share: the four causes, one card each (icon, name, one line). With the exchange out the block
  // asks the server once; as soon as it answers (zeros too), every card gets
  // «collected $…» (with a goal: «$186.50 of $500»), a bar in the cause's colour (js/give-bars.js: the cause's
  // part of all the money, or of its goal) and, where the owner entered it, «passed on» with its report; one
  // date goes under the cards. No answer: the cards stay as they are, with no number, no bar, no date and no
  // error line.
  const cells = M.give.causes.map(([t, d], i) => {
    const sum = el('div', { cls: 'ms-sum' });
    return { sum, card: el('div', { cls: 'ms-cause glass' },
      el('span', { cls: 'ms-ico', 'aria-hidden': 'true' }, CAUSE_ICONS[i]),
      el('div', {}, el('h3', {}, t), el('p', {}, d)),
      sum) };
  });
  const upd = el('p', { cls: 'ms-upd' });
  const load = on && (loadStats || api.publicStats);
  if (load) Promise.resolve().then(load).then((data) => {
    const rows = statRows(data);
    // Owner 18.12.2026: «почему там нет полосы… у каждого направления сколько собрано»: the sums and the bars
    // show as soon as the server answers, «$0» with an empty track too. No answer: no rows.
    if (!rows) return;
    const title = (c) => M.give.causes[CAUSE_IDS.indexOf(c)][0];
    const bs = bars(Object.fromEntries(rows.map((r) => [r.id, r.receivedCents])), lang, title, goals || goalsFor(api.demo));
    rows.forEach((r, i) => {
      const b = bs[r.id];
      const report = r.reportUrl && el('a', { href: r.reportUrl, rel: 'noopener' }, M.stats.report);
      cells[i].sum.replaceChildren(...[
        el('div', { cls: 'ms-got' }, el('span', {}, M.stats.money), el('b', {}, b.text)),
        el('span', { cls: 'ms-track', ...barAttrs(b) }, el('i', { style: fillStyle(b) })),
        r.passedCents ? el('div', { cls: 'ms-got' }, el('span', {}, M.stats.passed, report && [' · ', report]), el('b', {}, usd(r.passedCents, lang)))
          : report && el('div', { cls: 'ms-got' }, el('span', {}, report)),
      ].filter(Boolean));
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
  // Part of the Family plan (owner 22.12.2026), said once the stores have the version where it is so.
  const age = [list[0].a, lifeInFamily && M.faqFamily, !live && M.faqSoon].filter(Boolean).join(' ');
  const faq = [{ q: list[0].q, a: age }, ...list.slice(1)];
  return { mission, life, give, faq };
}
