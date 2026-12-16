// The mission page (owner 16.12.2026): the home page with what Chill Move is for said out loud. It adds
//   the mission and the four things the app helps grow (self-discipline, discipline, order, kindness),
//   the «grown-up life» mode (from 8; so far only in the test builds 91 and 92 of the app),
//   the goal of giving a tenth of the subscriptions to good causes ONCE THE APP EARNS. Owner 16.12.2026,
//   night: «не хочу никого обманывать… когда начнём зарабатывать, тогда сможем 10% отдавать». So the block
//   says first that nothing is sent yet, has no number in its heading, and promises no date,
//   a sketch of turning a child's share into money on the website (nothing is connected).
// home/mission.build.mjs makes mission.html out of home/index.html and this file, so the page follows
// the home page by itself. A preview: not linked from anywhere, not indexed.
// Nothing here is said as already there: the «Coming soon», «Planned» and «Sketch» chips say what each
// block is. The names of the mode are the app's own (app/lib/l10n: lifeParTitle, lifeSalary, …).
// Russian is for the owner's reading only: it is shown with ?lang=ru and never picked by itself.

const NB = ' '; // French: before : ; ? ! and inside « »

export const TEXT = {
  en: {
    mission: {
      kicker: 'Our mission',
      h: 'A bigger goal than screen time',
      lead: 'Our task is to help you raise an independent child: one who makes their own decisions, sets priorities and gets ready for grown-up life. With Chill Move they practise it every week, starting with screen time.',
      valuesH: 'What we help grow',
      values: [
        ['Self-discipline', 'Their own time and their own Chilliki. When and on what is your child’s decision, with no daily negotiating.'],
        ['Discipline', 'The same rules every day. When time is up, it is up: the app says so, calmly.'],
        ['Order', 'Chores without bargaining: you set a task once, your child does it and marks it done.'],
        ['Kindness', 'Good deeds the whole family does together. Soon: a share of the Chilliki for those who need help.'],
      ],
    },
    life: {
      chip: 'Coming soon · from age 8',
      h: 'Grown-up life, in Chilliki',
      lead: 'From age 8 the Chilliki of the week become pay. First what has to be paid, then the wishes: the way grown-ups do it.',
      week: 'My week', salary: 'Weekly pay', room: 'My room', share: 'Giving share', paid: 'Paid', given: 'Given', left: 'Left for wishes:',
      points: [
        ['Pay, not a gift', 'Your child manages the Chilliki of the week alone. Nobody says what to spend them on.'],
        ['The room comes first', 'A small, symbolic payment for their own room. No debts and no penalties: it is practice, not pressure.'],
        ['A tenth for good', 'Your child chooses where it goes: children’s sport, animals, older people or sakura trees.'],
        ['Pocket money, if you wish', 'Chilliki can be exchanged for pocket money. The rate and the decision are yours.'],
      ],
      note: 'You switch it on yourself for each child. Children aged 4–6 never see it.',
    },
    give: {
      chip: 'Not started yet',
      h: 'Our goal: to share with those who need help',
      lead: 'To be honest: we are just starting out and do not send anything yet. Once Chill Move starts earning, we want to give a tenth of every subscription to four causes, in equal parts. The first is closest to us: sport for children who could not take it up otherwise. When we begin, we will name our partners here and publish how much was sent and where.',
      causes: [['Children: sport', 'Training, equipment and competitions for children from low-income large families and children’s homes.'], ['Animals', 'Shelters and zoos'], ['Older people', 'Those who need a hand'], ['Sakura trees', 'We chose one tree: the sakura, the Japanese cherry. This share will go only to planting them.']],
    },
    pay: {
      chip: 'Sketch',
      h: 'Chilliki turn into real help',
      lead: 'Your child gives a share in the app. You exchange it for money here on the website, at a rate you set yourself, and it goes to the cause your child chose.',
      steps: ['Your child gives a share in the app', 'You pay here on the website, by card', 'We publish where the money went'],
      whom: 'Whom to help', sum: 'How much', btn: 'Soon',
      note: 'This is a sketch: payment is not connected and nothing is charged. Donations are never paid inside the app.',
    },
    faq: [
      { q: 'From what age is “Grown-up life”?', a: 'From age 8. You switch it on yourself for each child; children aged 4–6 never see it. It is coming in one of the next versions.' },
      { q: 'Does the app collect donations?', a: 'No. Nothing is paid for donations inside the app, and a child never sees a payment screen. Real help is decided and paid for by a parent, outside the app.' },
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
        ['Hilfsbereitschaft', 'Gute Taten, die die ganze Familie gemeinsam macht. Bald: ein Teil der Chilliki für alle, die Hilfe brauchen.'],
      ],
    },
    life: {
      chip: 'Bald · ab 8 Jahren',
      h: 'Leben wie die Großen, in Chilliki',
      lead: 'Ab 8 Jahren werden die Chilliki der Woche zum Wochenlohn. Erst das, was bezahlt werden muss, dann die Wünsche: so wie bei den Großen.',
      week: 'Meine Woche', salary: 'Wochenlohn', room: 'Mein Zimmer', share: 'Anteil fürs Gute', paid: 'Bezahlt', given: 'Gegeben', left: 'Bleibt für Wünsche:',
      points: [
        ['Ein Lohn, kein Geschenk', 'Über die Chilliki der Woche verfügt Ihr Kind selbst. Niemand sagt ihm, wofür es sie ausgibt.'],
        ['Zuerst das Zimmer', 'Ein kleiner, symbolischer Betrag für das eigene Zimmer. Ohne Schulden und ohne Strafen: Es ist Übung, kein Druck.'],
        ['Ein Zehntel fürs Gute', 'Ihr Kind wählt selbst, wohin der Anteil geht: Kindersport, Tiere, ältere Menschen oder Sakura-Bäume.'],
        ['Taschengeld, wenn Sie möchten', 'Chilliki lassen sich in Taschengeld tauschen. Kurs und Entscheidung liegen bei Ihnen.'],
      ],
      note: 'Sie schalten es selbst für jedes Kind ein. Kinder von 4 bis 6 Jahren sehen es nie.',
    },
    give: {
      chip: 'Noch nicht gestartet',
      h: 'Unser Ziel: mit denen teilen, die Hilfe brauchen',
      lead: 'Ganz ehrlich: Wir stehen noch am Anfang und überweisen bisher nichts. Sobald Chill Move Geld verdient, möchten wir ein Zehntel jedes Abos zu gleichen Teilen an vier Zwecke geben. Der erste liegt uns am nächsten: Sport für Kinder, die ihn sich sonst nicht leisten könnten. Wenn es so weit ist, nennen wir hier unsere Partner und veröffentlichen, wie viel wohin überwiesen wurde.',
      causes: [['Kinder: Sport', 'Training, Ausrüstung und Wettkämpfe für Kinder aus kinderreichen Familien mit wenig Geld und aus Kinderheimen.'], ['Tiere', 'Tierheime und Zoos'], ['Ältere Menschen', 'Wer allein nicht zurechtkommt'], ['Sakura-Bäume', 'Wir haben uns für einen Baum entschieden: die Sakura, die japanische Zierkirsche. Dieser Anteil ist nur für ihre Pflanzung gedacht.']],
    },
    pay: {
      chip: 'Entwurf',
      h: 'Aus Chilliki wird echte Hilfe',
      lead: 'Ihr Kind gibt in der App einen Anteil. Sie tauschen ihn hier auf der Website in Geld, zu einem Kurs, den Sie selbst festlegen, und es geht an den Zweck, den Ihr Kind gewählt hat.',
      steps: ['Ihr Kind gibt in der App einen Anteil', 'Sie zahlen hier auf der Website, per Karte', 'Wir veröffentlichen, wohin das Geld ging'],
      whom: 'Wofür', sum: 'Wie viel', btn: 'Bald',
      note: 'Das ist ein Entwurf: Die Zahlung ist nicht angeschlossen, es wird nichts abgebucht. Spenden werden nie in der App bezahlt.',
    },
    faq: [
      { q: 'Ab welchem Alter gibt es „Leben wie die Großen“?', a: 'Ab 8 Jahren. Sie schalten es selbst für jedes Kind ein; Kinder von 4 bis 6 Jahren sehen es nie. Es kommt in einer der nächsten Versionen.' },
      { q: 'Sammelt die App Spenden?', a: 'Nein. In der App wird nichts für Spenden bezahlt, und ein Kind sieht nie einen Bezahlbildschirm. Über echte Hilfe entscheidet ein Elternteil und bezahlt sie außerhalb der App.' },
    ],
  },
  uk: {
    mission: {
      kicker: 'Наша місія',
      h: 'Мета більша, ніж екранний час',
      lead: 'Наше завдання — допомогти вам виростити самостійну дитину: вона сама ухвалює рішення, розставляє пріоритети й готується до дорослого життя. У Chill Move вона тренує це щотижня, і починає з екранного часу.',
      valuesH: 'Що ми вирощуємо',
      values: [
        ['Самодисципліна', 'Власний час і власні чіліки. Коли й на що їх витратити, дитина вирішує сама, без щоденних умовлянь.'],
        ['Дисципліна', 'Правила однакові щодня. Час вийшов — отже, вийшов: про це спокійно каже застосунок.'],
        ['Порядок', 'Хатні справи без торгу: ви один раз даєте завдання, дитина виконує й відмічає.'],
        ['Доброта', 'Добрі справи всією родиною. Скоро: частка чіліків тим, кому потрібна допомога.'],
      ],
    },
    life: {
      chip: 'Скоро · з 8 років',
      h: 'Доросле життя в чіліках',
      lead: 'З 8 років чіліки за тиждень стають зарплатою. Спочатку обов’язкове, потім бажання: як у дорослих.',
      week: 'Мій тиждень', salary: 'Зарплата за тиждень', room: 'Моя кімната', share: 'Частка добра', paid: 'Сплачено', given: 'Віддано', left: 'На бажання лишається:',
      points: [
        ['Зарплата, а не подарунок', 'Чіліками за тиждень дитина розпоряджається сама. Ніхто не каже, на що їх витрачати.'],
        ['Спочатку кімната', 'Невелика символічна плата за власну кімнату. Без боргів і покарань: це тренування, а не тиск.'],
        ['Десята частина на добро', 'На що віддати, дитина обирає сама: дитячий спорт, тварини, літні люди чи сакури.'],
        ['Кишенькові гроші, якщо захочете', 'Чіліки можна міняти на кишенькові гроші. Курс і рішення за вами.'],
      ],
      note: 'Режим ви вмикаєте самі для кожної дитини. Діти 4–6 років його не бачать.',
    },
    give: {
      chip: 'Ще не почали',
      h: 'Наша мета: ділитися з тими, кому потрібна допомога',
      lead: 'Кажемо чесно: ми лише починаємо й поки нічого не перераховуємо. Коли Chill Move почне заробляти, ми хочемо віддавати десяту частину кожної підписки на чотири справи, порівну. Перша нам найближча: спорт для дітей, які інакше не могли б ним займатися. Коли почнемо, назвемо тут партнерів і публікуватимемо, скільки й куди надіслано.',
      causes: [['Дітям: спорт', 'Тренування, інвентар і змагання для дітей із малозабезпечених багатодітних родин і дитячих будинків.'], ['Тваринам', 'Притулки й зоопарки'], ['Літнім людям', 'Тим, кому важко самим'], ['На сакури', 'Ми обрали одне дерево: сакуру. Ця частка піде лише на висаджування сакур.']],
    },
    pay: {
      chip: 'Начерк',
      h: 'Чіліки стають справжньою допомогою',
      lead: 'Дитина віддає частку в застосунку. Ви міняєте її на гроші тут, на сайті, за власним курсом, і вони йдуть на справу, яку обрала дитина.',
      steps: ['Дитина віддає частку в застосунку', 'Ви платите тут, на сайті, карткою', 'Ми публікуємо, куди пішли гроші'],
      whom: 'Кому допомогти', sum: 'Скільки', btn: 'Скоро',
      note: 'Це начерк: оплату не підключено, нічого не списується. У застосунку пожертви не оплачуються.',
    },
    faq: [
      { q: 'З якого віку «Доросле життя»?', a: 'З 8 років. Режим ви вмикаєте самі для кожної дитини; діти 4–6 років його не бачать. Він з’явиться в одній із наступних версій.' },
      { q: 'Застосунок збирає пожертви?', a: 'Ні. У застосунку немає оплати пожертв, і дитина не бачить екранів оплати. Справжню допомогу вирішує й оплачує хтось із батьків, поза застосунком.' },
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
    },
    life: {
      chip: 'Bientôt · dès 8 ans',
      h: 'La vie de grand, en Chilliki',
      lead: `Dès 8 ans, les Chilliki de la semaine deviennent une paie. D’abord ce qu’il faut payer, ensuite les envies${NB}: comme chez les grands.`,
      week: 'Ma semaine', salary: 'Paie de la semaine', room: 'Ma chambre', share: 'Part solidaire', paid: 'Payé', given: 'Donné', left: `Reste pour les envies${NB}:`,
      points: [
        ['Une paie, pas un cadeau', 'Votre enfant gère seul les Chilliki de la semaine. Personne ne lui dit à quoi les dépenser.'],
        ['La chambre d’abord', `Un petit paiement symbolique pour sa chambre. Sans dette ni punition${NB}: c’est un entraînement, pas une pression.`],
        ['Un dixième pour le bien', `Votre enfant choisit où va sa part${NB}: le sport des enfants, les animaux, les personnes âgées ou les sakuras.`],
        ['De l’argent de poche, si vous le souhaitez', 'Les Chilliki peuvent s’échanger contre de l’argent de poche. Le taux et la décision vous appartiennent.'],
      ],
      note: 'Vous l’activez vous-même pour chaque enfant. Les enfants de 4 à 6 ans ne le voient jamais.',
    },
    give: {
      chip: 'Pas encore lancé',
      h: `Notre objectif${NB}: partager avec ceux qui ont besoin d’aide`,
      lead: `Soyons honnêtes${NB}: nous débutons et nous ne versons encore rien. Dès que Chill Move gagnera de l’argent, nous voulons reverser un dixième de chaque abonnement à quatre causes, à parts égales. La première nous tient le plus à cœur${NB}: le sport pour les enfants qui n’y auraient pas accès autrement. Le moment venu, nous nommerons ici nos partenaires et nous publierons combien a été envoyé et où.`,
      causes: [[`Les enfants${NB}: le sport`, 'Entraînements, équipement et compétitions pour les enfants de familles nombreuses à revenus modestes et de foyers d’enfants.'], ['Les animaux', 'Refuges et zoos'], ['Les personnes âgées', 'Celles qui ont besoin d’aide'], ['Les sakuras', `Nous avons choisi un seul arbre${NB}: le sakura, le cerisier du Japon. Cette part servira uniquement à en planter.`]],
    },
    pay: {
      chip: 'Ébauche',
      h: 'Les Chilliki deviennent une aide réelle',
      lead: 'Votre enfant donne une part dans l’appli. Vous l’échangez contre de l’argent ici, sur le site, au taux que vous fixez vous-même, et il va à la cause choisie par votre enfant.',
      steps: ['Votre enfant donne une part dans l’appli', 'Vous payez ici, sur le site, par carte', 'Nous publions où l’argent est allé'],
      whom: 'Qui aider', sum: 'Combien', btn: 'Bientôt',
      note: `Ceci est une ébauche${NB}: le paiement n’est pas branché, rien n’est débité. Les dons ne sont jamais payés dans l’appli.`,
    },
    faq: [
      { q: `À partir de quel âge, «${NB}La vie de grand${NB}»${NB}?`, a: `Dès 8 ans. Vous l’activez vous-même pour chaque enfant${NB}; les enfants de 4 à 6 ans ne le voient jamais. Il arrive dans l’une des prochaines versions.` },
      { q: `L’appli collecte-t-elle des dons${NB}?`, a: 'Non. Rien n’est payé pour des dons dans l’appli, et un enfant ne voit jamais d’écran de paiement. L’aide réelle est décidée et payée par un parent, en dehors de l’appli.' },
    ],
  },
  ru: {
    mission: {
      kicker: 'Наша миссия',
      h: 'Цель больше, чем экранное время',
      lead: 'Наша задача — помочь вам вырастить самостоятельного ребёнка: он сам принимает решения, расставляет приоритеты и готовится к взрослой жизни. В Chill Move он тренирует это каждую неделю, и начинает с экранного времени.',
      valuesH: 'Что мы выращиваем',
      values: [
        ['Самодисциплина', 'Своё время и свои чилики. Когда и на что их потратить, ребёнок решает сам, без ежедневных уговоров.'],
        ['Дисциплина', 'Правила одни на каждый день. Время вышло — значит, вышло: об этом спокойно говорит приложение.'],
        ['Порядок', 'Дела по дому без торга: вы один раз даёте задание, ребёнок делает и отмечает.'],
        ['Доброта', 'Добрые дела всей семьёй. Скоро: доля чиликов тем, кому нужна помощь.'],
      ],
    },
    life: {
      chip: 'Скоро · с 8 лет',
      h: 'Взрослая жизнь в чиликах',
      lead: 'С 8 лет чилики за неделю становятся зарплатой. Сначала обязательное, потом желания: как у взрослых.',
      week: 'Моя неделя', salary: 'Зарплата за неделю', room: 'Моя комната', share: 'Доля добра', paid: 'Оплачено', given: 'Отдано', left: 'На желания остаётся:',
      points: [
        ['Зарплата, а не подарок', 'Чиликами за неделю ребёнок распоряжается сам. Никто не говорит, на что их тратить.'],
        ['Сначала комната', 'Небольшая символическая плата за свою комнату. Без долгов и наказаний: это тренировка, а не давление.'],
        ['Десятая часть на добро', 'На что отдать, ребёнок выбирает сам: детский спорт, животные, пожилые люди или сакуры.'],
        ['Карманные деньги, если захотите', 'Чилики можно менять на карманные деньги. Курс и решение за вами.'],
      ],
      note: 'Режим вы включаете сами для каждого ребёнка. Дети 4–6 лет его не видят.',
    },
    give: {
      chip: 'Ещё не начали',
      h: 'Наша цель: делиться с теми, кому нужна помощь',
      lead: 'Говорим честно: мы только начинаем и пока ничего не перечисляем. Когда Chill Move начнёт зарабатывать, мы хотим отдавать десятую часть каждой подписки на четыре дела, поровну. Первое нам ближе всего: спорт для детей, которые иначе не смогли бы им заниматься. Когда начнём, назовём здесь партнёров и будем публиковать, сколько и куда отправлено.',
      causes: [['Детям: спорт', 'Тренировки, инвентарь и соревнования для детей из малообеспеченных многодетных семей и детских домов.'], ['Животным', 'Приюты и зоопарки'], ['Пожилым людям', 'Тем, кому трудно одним'], ['На сакуры', 'Мы выбрали одно дерево: сакуру. Эта доля пойдёт только на посадку сакур.']],
    },
    pay: {
      chip: 'Набросок',
      h: 'Чилики превращаются в настоящую помощь',
      lead: 'Ребёнок отдаёт долю в приложении. Вы меняете её на деньги здесь, на сайте, по своему курсу, и они идут на дело, которое выбрал ребёнок.',
      steps: ['Ребёнок отдаёт долю в приложении', 'Вы платите здесь, на сайте, картой', 'Мы публикуем, куда ушли деньги'],
      whom: 'Кому помочь', sum: 'Сколько', btn: 'Скоро',
      note: 'Это набросок: оплата не подключена, ничего не списывается. В приложении пожертвования не оплачиваются.',
    },
    faq: [
      { q: 'С какого возраста «Взрослая жизнь»?', a: 'С 8 лет. Режим вы включаете сами для каждого ребёнка; дети 4–6 лет его не видят. Он появится в одной из следующих версий.' },
      { q: 'Приложение собирает пожертвования?', a: 'Нет. В приложении нет оплаты пожертвований, и ребёнок не видит экранов оплаты. Настоящую помощь решает и оплачивает родитель, вне приложения.' },
    ],
  },
};

const days = (d) => (d % 10 === 1 && d % 100 !== 11 ? 'день' : [2, 3, 4].includes(d % 10) && ![12, 13, 14].includes(d % 100) ? 'дня' : 'дней');

// The home page's own lines (OWN in home/index.html) in Russian, so that ?lang=ru reads in one language.
export const OWN_RU = {
  navCta: 'Пройти квиз', tag: 'Семейное приложение для экранного времени',
  sub: 'Лимит задаёте вы. «Время вышло» говорит приложение, а не вы.',
  sub2: 'У ребёнка свой запас чиликов на неделю, и он сам решает, на что его потратить. Движение — честный способ этот запас пополнить.',
  cta: 'Пройти квиз', time: '2 мин',
  soon: 'Скоро в App Store и Google Play',
  play: 'Загрузить в Google Play', soonIos: 'App Store — скоро', pricing: 'Цены', refund: 'Возврат средств',
  howH: 'Три шага вместо споров', install: 'Установить бесплатно', lang: 'RU',
  freeH: 'Бесплатно, без срока', freeList: ['Блокировка выбранных приложений и основное время на каждый день недели', 'Один ребёнок, запас на неделю и 1 настоящая награда', 'Первая неделя — всё. Дальше движение так же не ограничено, а чилики приносит {perDayFree} миссия в день'],
  devQ: 'На каких телефонах работает?', devA: 'Android: уже в Google Play. iPhone: скоро в App Store, нужна iOS {v} или новее.',
  steps: [
    ['Вы задаёте лимит', 'Когда время вышло, об этом говорит приложение. Не вы.'],
    ['У ребёнка свой запас', '{allowance} чиликов в неделю, без условий. На что их потратить, ребёнок решает сам: награда из вашего списка, цель семьи или дополнительное время.'],
    ['Движение пополняет запас', 'Миссия с камерой или задание от вас: +{perAction}. Основное время от этого не зависит.'],
  ],
  goal: 'Цель семьи',
  nums: ['чиликов в неделю без условий', 'за миссию или задание', 'способа потратить: награда, цель семьи, дополнительное время'],
  priceH: 'Начните бесплатно', perYear: 'На год', perMonth: 'На месяц', perCommit: '12 месяцев с оплатой помесячно (iPhone)',
  aYear: '{year} в год', aMonth: '{month} в месяц', trial: (d) => `${d} ${days(d)} бесплатно`,
  withCode: (d) => `${d} ${days(d)} бесплатно после квиза`, pick: 'Нажмите на тариф, чтобы узнать, как получить больше бесплатных дней', codeH: 'Пройдите квиз и получите код на {d} бесплатных дней', copy: 'Скопировать', copied: 'Скопировано', redeemIos: 'Активировать в App Store', redeemPlay: 'Активировать в Google Play', codeNote: 'Активируйте код до оформления подписки. Без кода: {t}.', noCode: 'Для этого тарифа кода нет: {t}.',
  sees: 'Что видит Chill Move',
  seesText: 'Только какие приложения открыты и сколько времени.',
  nos: ['Без геолокации', 'Без переписки', 'Без истории браузера', 'Видео с камеры не сохраняется'],
  principles: 'Наши принципы и приватность семьи',
  endH: 'Начните с 11 вопросов', endH2: 'Готовы попробовать?', endSub2: 'Установите приложение или сначала ответьте на 11 вопросов и получите план на первую неделю.',
  endSub: '11 вопросов. Вы получите план на первую неделю.',
  longQuiz: 'Подробный тест (11 вопросов)',
  contact: 'Вопросы',
};

const VALUE_ICONS = ['🧭', '⏱️', '🧹', '💚'];
// Owner 16.12.2026, late: the site leans on sport, so the children's cause is sport for children from
// low-income large families and children's homes (training, equipment, competitions), and it comes first.
// The trees are one tree, the sakura: the share goes only to planting them (owner, the same night).
// The other signs are the app's own (app/lib/features/life/domain/life.dart).
const CAUSE_ICONS = ['🤸', '🐶', '👵', '🌸'];
// The app's own defaults: the room is 10, the share is a tenth of the week's Chilliki.
export const RENT = 10;
export const shareOf = (allowance) => Math.round(allowance / 10);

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
@media (min-width:760px){
  .ms-grid{grid-template-columns:repeat(4,1fr);gap:16px;margin-top:20px}
  .ms-grid.ms-first{grid-template-columns:2fr 1fr 1fr 1fr}
  .ms-life{grid-template-columns:1fr 1fr;gap:20px;align-items:start;margin-top:28px}
  .ms-week{padding:24px}
  .ms-pay{max-width:560px}
  .ms-steps{grid-template-columns:repeat(3,1fr);gap:16px}
}`;

// The blocks, built with the home page's own helpers (el, rv, coin, svg) and numbers (vars).
export function blocks({ el, rv, coin, svg, vars, lang }) {
  const M = TEXT[lang] || TEXT.en;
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
    cards(M.mission.values, VALUE_ICONS));

  // «My week» as the child sees it in the app: the pay, the room, the share, what is left for wishes.
  const pay0 = Number(vars.allowance), share = shareOf(pay0);
  const row = (e, t, price, right) => el('div', { cls: 'ms-row' },
    el('span', { cls: 'ms-e', 'aria-hidden': 'true' }, e),
    el('div', { cls: 'ms-t' }, el('b', {}, t), price != null && el('span', {}, coin(), String(price))),
    right);
  const done = (t) => el('span', { cls: 'ms-v ms-ok' }, svg('check', 'span'), t);
  const week = el('div', { cls: 'ms-week glass' },
    el('b', {}, M.life.week),
    row('💰', M.life.salary, null, el('span', { cls: 'ms-v' }, '+' + pay0, coin())),
    row('🏠', M.life.room, RENT, done(M.life.paid)),
    row(CAUSE_ICONS[0], M.life.share, share, done(M.life.given)),
    el('div', { cls: 'ms-left' }, M.life.left + ' ' + (pay0 - RENT - share), coin()));
  const life = el('section', { cls: 'sec ms', id: 'life' },
    head(chip('soon', M.life.chip), M.life),
    el('div', { cls: 'ms-life' },
      rv(week),
      rv(el('div', { cls: 'ms-pts' }, M.life.points.map(([t, d]) => el('div', { cls: 'ms-pt' }, el('b', {}, t), el('p', {}, d)))))),
    rv(el('p', { cls: 'small' }, M.life.note)));

  const give = el('section', { cls: 'sec ms', id: 'give' },
    head(chip('plan', M.give.chip), M.give),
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

  return { mission, life, give, pay, faq: M.faq };
}
