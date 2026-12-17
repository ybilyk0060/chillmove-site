// The home page as the owner asked for it on 17.12.2026: a parent's helper first («мы являемся помощником
// родителя, связующим между родителями и ребёнком… чтобы ребёнок сам принимал решения, расставлял
// приоритеты… мы должны рождать доброту в детях»). These are the page's own lines for
//   the first screen (what it is and why a parent needs it),
//   the parent's helper: fewer arguments about screens, a calmer home,
//   how it works in three steps (the parent sets the goal, the child moves in front of the camera, Chilliki),
//   what the child may spend the Chilliki on, by their own choice,
//   safety and honesty (the camera records nothing, no ads for the child, only a parent pays),
//   the line that leads to the mission page.
// The giving share and «grown-up life» come from js/mission.js (one text for both pages).
// Every line names something the app has (checked against app/lib 17.12.2026): the mission of the day,
// workouts from a parent, minutes for Chilliki (off for ages 4–6), the hero shop, the parent's own rewards
// and «My wish», the family goal, good deeds, a gift of up to 10 Chilliki a day to a brother or sister.
// House rules: no promised result, no «Belohnung» in German, nothing about anybody's money.
// Russian (owner 17.12.2026, as in the app): in no list; a device set to Russian gets it by itself.

const NB = ' '; // French: before : ; ? ! and inside « »

export const NEW = {
  en: {
    title: 'Chill Move: a parent’s helper for calmer screen time',
    desc: 'Chill Move is a parent’s helper: you set the screen rules once and the app says “time’s up”. Your child moves in front of the camera, earns Chilliki and decides what to spend them on.',
    tag: 'A parent’s helper',
    h1: 'Less arguing about screens. A calmer home.',
    sub: 'You set the screen rules once. The app says “time’s up”, not you.',
    sub2: 'Your child moves in front of the camera, earns Chilliki and decides what to spend them on: screen time, their hero, a reward from you, a family goal or a good deed.',
    helper: {
      h: 'A parent’s helper and a bridge between you and your child',
      lead: 'Chill Move takes over what families argue about: keeping time, reminding and saying “enough”. You stay mum and dad, not the screen police.',
      cards: [
        ['Less arguing about screens', 'You set the limit and the rules once. When time is up, the app says so, calmly.'],
        ['A calmer home', 'The same rules every day, known in advance. No deciding “yes” or “no” each time.'],
        ['Your child decides', 'Their own Chilliki, their own choice. That is how they practise setting priorities and standing by a decision.'],
      ],
    },
    how: {
      h: 'How it works: three steps',
      steps: [
        ['You set the goal', 'Main time for each day and the apps that close after it. Add chores and a workout of your own if you like.'],
        ['Your child moves in front of the camera', 'The mission of the day or a workout from you: the camera counts reps right on the phone. It records nothing and sends nothing.'],
        ['And earns Chilliki', 'Chilliki are the app’s own points. They cannot be bought: your child earns them for the mission of the day and for tasks, and gets a weekly allowance on top.'],
      ],
      nums: ['Chilliki a week, no conditions', 'for a mission of the day or a task', 'times a day Chilliki can be earned'],
    },
    choice: {
      h: 'They earned it, they decide what to spend it on',
      lead: 'You set what is on the list and how many Chilliki it costs. The choice is your child’s: spend now, save up or share.',
      tiles: [
        ['Screen time', '{block} minutes for {block} Chilliki, on top of main time. You can turn the swap off; for ages 4–6 it is off from the start.'],
        ['Their hero', 'Things for their own hero in the hero shop.'],
        ['A real reward from you', 'Ice cream, a trip to the cinema or to the zoo. Or “My wish”: your child asks, you say how many Chilliki.'],
        ['A family goal', 'Saving up together for something big: a trip or a present for everyone.'],
        ['A good deed', 'Feed the birds, help a neighbour, take food to a shelter. You do the deed together.'],
        ['A gift for a brother or sister', 'Once a day they can give up to 10 Chilliki with a kind ready-made phrase. No chat.'],
      ],
    },
    safe: {
      h: 'Safe and honest',
      cards: [
        ['The camera does not record', 'It counts movement right on the phone. Video is not saved and is not sent anywhere.'],
        ['No ads for your child', 'There are no ads in the app. Your child sees no paid offers.'],
        ['Only a parent pays', 'Buying is in the parent’s part of the app. App blocking and main time stay free, with no end date.'],
      ],
    },
    mission: {
      kicker: 'Our mission',
      text: 'To help you raise an independent and kind child: one who makes their own decisions, sets priorities and knows how to share.',
      link: 'More about our mission',
    },
  },
  de: {
    title: 'Chill Move: ein Helfer für Eltern. Weniger Streit um den Bildschirm',
    desc: 'Chill Move ist ein Helfer für Eltern: Die Bildschirmregeln legen Sie einmal fest, „Die Zeit ist um“ sagt die App. Ihr Kind bewegt sich vor der Kamera, bekommt Chilliki und entscheidet selbst, wofür.',
    tag: 'Ein Helfer für Eltern',
    h1: 'Weniger Streit um den Bildschirm. Mehr Ruhe zu Hause.',
    sub: 'Die Bildschirmregeln legen Sie einmal fest. „Die Zeit ist um“ sagt die App, nicht Sie.',
    sub2: 'Ihr Kind bewegt sich vor der Kamera, bekommt Chilliki und entscheidet selbst, wofür: Bildschirmzeit, der eigene Held, ein Wunsch von Ihrer Liste, ein Familienziel oder eine gute Tat.',
    helper: {
      h: 'Ein Helfer für Eltern und eine Brücke zwischen Ihnen und Ihrem Kind',
      lead: 'Chill Move übernimmt das, worüber zu Hause gestritten wird: die Zeit zählen, erinnern und „Schluss“ sagen. Sie bleiben Mama und Papa und müssen nicht die Aufpasser sein.',
      cards: [
        ['Weniger Streit um den Bildschirm', 'Limit und Regeln legen Sie einmal fest. Ist die Zeit um, sagt das die App, ganz ruhig.'],
        ['Mehr Ruhe zu Hause', 'Jeden Tag dieselben Regeln, vorher bekannt. Sie müssen nicht jedes Mal „Ja“ oder „Nein“ entscheiden.'],
        ['Ihr Kind entscheidet selbst', 'Eigene Chilliki, eigene Wahl. So übt es, Prioritäten zu setzen und zu seinen Entscheidungen zu stehen.'],
      ],
    },
    how: {
      h: 'So funktioniert\u00a0es: drei Schritte',
      steps: [
        ['Sie setzen das Ziel', 'Grundzeit für jeden Tag und die Apps, die sich danach schließen. Dazu, wenn Sie möchten, Aufgaben im Haushalt und ein eigenes Training.'],
        ['Ihr Kind bewegt sich vor der Kamera', 'Die Mission des Tages oder ein Training von Ihnen: Die Kamera zählt die Wiederholungen direkt auf dem Handy. Sie zeichnet nichts auf und sendet nichts.'],
        ['Und bekommt Chilliki', 'Chilliki sind die Punkte der App. Kaufen kann man sie nicht: Ihr Kind verdient sie mit der Mission des Tages und mit Aufgaben, dazu kommt jede Woche ein eigener Vorrat.'],
      ],
      nums: ['Chilliki pro Woche, ohne Bedingungen', 'für eine Mission des Tages oder eine Aufgabe', 'Mal am Tag lassen sich Chilliki verdienen'],
    },
    choice: {
      h: 'Selbst verdient, selbst entschieden',
      lead: 'Was auf der Liste steht und wie viele Chilliki es kostet, legen Sie vorher fest. Die Wahl trifft Ihr Kind: jetzt ausgeben, sparen oder teilen.',
      tiles: [
        ['Bildschirmzeit', '{block} Minuten für {block} Chilliki, zusätzlich zur Grundzeit. Der Tausch lässt sich ausschalten; für 4- bis 6-Jährige ist er von Anfang an aus.'],
        ['Der eigene Held', 'Sachen für den eigenen Helden im Helden-Shop.'],
        ['Ein echter Wunsch von Ihrer Liste', 'Ein Eis, ein Kinobesuch oder ein Tag im Zoo. Oder „Mein Wunsch“: Ihr Kind fragt, Sie sagen, wie viele Chilliki.'],
        ['Ein Familienziel', 'Gemeinsam auf etwas Großes sparen: einen Ausflug oder ein Geschenk für alle.'],
        ['Eine gute Tat', 'Vögel füttern, dem Nachbarn helfen, Futter ins Tierheim bringen. Die Tat machen Sie gemeinsam.'],
        ['Ein Geschenk für Bruder oder Schwester', 'Einmal am Tag kann Ihr Kind bis zu 10 Chilliki mit einem lieben fertigen Satz verschenken. Ohne Chat.'],
      ],
    },
    safe: {
      h: 'Sicher und ehrlich',
      cards: [
        ['Die Kamera zeichnet nichts auf', 'Sie zählt die Bewegungen direkt auf dem Handy. Videos werden nicht gespeichert und nirgendwohin gesendet.'],
        ['Keine Werbung für Ihr Kind', 'In der App gibt es keine Werbung. Kaufangebote sieht Ihr Kind nicht.'],
        ['Es zahlen nur die Eltern', 'Gekauft wird im Elternbereich der App. App-Sperre und Grundzeit bleiben kostenlos, ohne Ablaufdatum.'],
      ],
    },
    mission: {
      kicker: 'Unsere Mission',
      text: 'Ihnen zu helfen, ein selbstständiges und hilfsbereites Kind großzuziehen: eines, das eigene Entscheidungen trifft, Prioritäten setzt und teilen kann.',
      link: 'Mehr über unsere Mission',
    },
  },
  uk: {
    title: 'Chill Move: помічник батьків. Менше суперечок через екран',
    desc: 'Chill Move — помічник батьків: правила екрана ви задаєте один раз, «час вийшов» каже застосунок. Дитина рухається перед камерою, отримує чіліки й сама вирішує, на що їх витратити.',
    tag: 'Помічник батьків',
    h1: 'Менше суперечок через екран. Спокійніше вдома.',
    sub: 'Правила екрана ви задаєте один раз. «Час вийшов» каже застосунок, а не ви.',
    sub2: 'Дитина рухається перед камерою, отримує чіліки й сама вирішує, на що їх витратити: екранний час, герой, нагорода від вас, ціль родини чи добра справа.',
    helper: {
      h: 'Помічник батьків і місток між вами та дитиною',
      lead: 'Chill Move бере на себе те, через що вдома сперечаються: рахувати час, нагадувати й казати «досить». А ви лишаєтеся мамою й татом, а не наглядачами.',
      cards: [
        ['Менше суперечок через екран', 'Ліміт і правила ви задаєте один раз. Коли час вийшов, про це спокійно каже застосунок.'],
        ['Спокійніше вдома', 'Правила однакові щодня й відомі заздалегідь. Не треба щоразу вирішувати «так» чи «ні».'],
        ['Дитина вирішує сама', 'Власні чіліки, власний вибір. Так вона тренується розставляти пріоритети й відповідати за свої рішення.'],
      ],
    },
    how: {
      h: 'Як це працює: три кроки',
      steps: [
        ['Ви ставите ціль', 'Основний час на кожен день і застосунки, які після нього закриваються. Можна додати хатні справи й власне тренування.'],
        ['Дитина рухається перед камерою', 'Місія дня або тренування від вас: камера рахує повтори просто на телефоні. Вона нічого не записує й нікуди не надсилає.'],
        ['І отримує чіліки', 'Чіліки — це бали застосунку. Купити їх не можна: дитина заробляє їх за місію дня та завдання, а ще щотижня отримує власний запас.'],
      ],
      nums: ['чіліків на тиждень, без умов', 'за місію дня або завдання', 'рази на день можна заробити чіліки'],
    },
    choice: {
      h: 'Заробила — і сама вирішує, на що витратити',
      lead: 'Що є у списку і скільки чіліків коштує, ви задаєте заздалегідь. Вибір — за дитиною: витратити зараз, заощадити чи поділитися.',
      tiles: [
        ['Екранний час', '{block} хвилин за {block} чіліків, понад основний час. Обмін можна вимкнути; для дітей 4–6 років він вимкнений одразу.'],
        ['Герой', 'Речі для власного героя в крамниці героя.'],
        ['Справжня нагорода від вас', 'Морозиво, похід у кіно чи до зоопарку. Або «Моє бажання»: дитина просить, ви кажете, скільки чіліків.'],
        ['Ціль родини', 'Збирати всією родиною на щось велике: подорож або спільний подарунок.'],
        ['Добра справа', 'Погодувати птахів, допомогти сусідові, віднести корм у притулок. Справу ви робите разом.'],
        ['Подарунок братові чи сестрі', 'Раз на день можна подарувати до 10 чіліків і добру готову фразу. Без чату.'],
      ],
    },
    safe: {
      h: 'Безпечно й чесно',
      cards: [
        ['Камера не записує', 'Вона рахує рухи просто на телефоні. Відео не зберігається й нікуди не надсилається.'],
        ['Без реклами для дитини', 'У застосунку немає реклами. Платних пропозицій дитина не бачить.'],
        ['Платять лише батьки', 'Покупка — у батьківській частині застосунку. Блокування й основний час безкоштовні, без кінцевої дати.'],
      ],
    },
    mission: {
      kicker: 'Наша місія',
      text: 'Допомогти вам виростити самостійну й добру дитину: вона сама ухвалює рішення, розставляє пріоритети й уміє ділитися.',
      link: 'Докладніше про місію',
    },
  },
  fr: {
    title: `Chill Move${NB}: l’allié des parents. Moins de disputes autour des écrans`,
    desc: `Chill Move est l’allié des parents${NB}: vous fixez les règles d’écran une fois, et c’est l’appli qui dit «${NB}temps écoulé${NB}». Votre enfant bouge devant la caméra, gagne des Chilliki et décide à quoi les dépenser.`,
    tag: 'L’allié des parents',
    h1: 'Moins de disputes autour des écrans. Plus de calme à la maison.',
    sub: `Vous fixez les règles d’écran une fois. C’est l’appli qui dit «${NB}temps écoulé${NB}», pas vous.`,
    sub2: `Votre enfant bouge devant la caméra, gagne des Chilliki et décide à quoi les dépenser${NB}: du temps d’écran, son héros, une récompense de votre part, un objectif familial ou une bonne action.`,
    helper: {
      h: 'L’allié des parents, et un pont entre vous et votre enfant',
      lead: `Chill Move se charge de ce qui crée des disputes${NB}: compter le temps, rappeler et dire «${NB}ça suffit${NB}». Vous restez papa et maman, pas les gendarmes des écrans.`,
      cards: [
        ['Moins de disputes autour des écrans', 'Vous fixez la limite et les règles une fois. Quand le temps est écoulé, c’est l’appli qui le dit, calmement.'],
        ['Plus de calme à la maison', `Les mêmes règles chaque jour, connues à l’avance. Plus besoin de trancher «${NB}oui${NB}» ou «${NB}non${NB}» à chaque fois.`],
        ['Votre enfant décide', 'Ses Chilliki, son choix. C’est ainsi qu’il s’exerce à fixer ses priorités et à assumer ses décisions.'],
      ],
    },
    how: {
      h: `Comment ça marche${NB}: trois étapes`,
      steps: [
        ['Vous fixez l’objectif', 'Le temps de base pour chaque jour et les applis qui se ferment ensuite. Ajoutez, si vous le souhaitez, des tâches de la maison et un entraînement de votre choix.'],
        ['Votre enfant bouge devant la caméra', `La mission du jour ou un entraînement de votre part${NB}: la caméra compte les répétitions directement sur le téléphone. Elle n’enregistre rien et n’envoie rien.`],
        ['Et gagne des Chilliki', `Les Chilliki sont les points de l’appli. Ils ne s’achètent pas${NB}: votre enfant les gagne avec la mission du jour et les tâches, et reçoit en plus une réserve chaque semaine.`],
      ],
      nums: ['Chilliki par semaine, sans condition', 'pour une mission du jour ou une tâche', 'fois par jour, on peut gagner des Chilliki'],
    },
    choice: {
      h: 'Il les a gagnés, il décide à quoi les dépenser',
      lead: `Vous fixez à l’avance ce qu’il y a sur la liste et combien de Chilliki ça coûte. Le choix revient à votre enfant${NB}: dépenser tout de suite, économiser ou partager.`,
      tiles: [
        ['Du temps d’écran', `{block} minutes pour {block} Chilliki, en plus du temps de base. L’échange peut être désactivé${NB}; pour les 4–6 ans, il l’est dès le départ.`],
        ['Son héros', 'Des objets pour son héros, dans la boutique du héros.'],
        ['Une vraie récompense de votre part', `Une glace, une sortie au cinéma ou au zoo. Ou «${NB}Mon souhait${NB}»${NB}: votre enfant demande, vous dites combien de Chilliki.`],
        ['Un objectif familial', `Économiser ensemble pour quelque chose d’important${NB}: un voyage ou un cadeau pour tous.`],
        ['Une bonne action', 'Nourrir les oiseaux, aider un voisin, apporter de la nourriture à un refuge. L’action, vous la faites ensemble.'],
        ['Un cadeau pour un frère ou une sœur', 'Une fois par jour, il peut offrir jusqu’à 10 Chilliki avec une gentille phrase toute prête. Sans messagerie.'],
      ],
    },
    safe: {
      h: 'Sûr et honnête',
      cards: [
        ['La caméra n’enregistre pas', 'Elle compte les mouvements directement sur le téléphone. La vidéo n’est ni enregistrée ni envoyée où que ce soit.'],
        ['Pas de publicité pour votre enfant', 'Il n’y a pas de publicité dans l’appli. Votre enfant ne voit aucune offre payante.'],
        ['Seul un parent paie', 'L’achat se fait dans l’espace parent de l’appli. Le blocage des applis et le temps de base restent gratuits, sans date de fin.'],
      ],
    },
    mission: {
      kicker: 'Notre mission',
      text: `Vous aider à élever un enfant autonome et généreux${NB}: il prend ses décisions, fixe ses priorités et sait partager.`,
      link: 'En savoir plus sur notre mission',
    },
  },
  ru: {
    title: 'Chill Move: помощник родителя. Меньше споров про экран',
    desc: 'Chill Move — помощник родителя: правила экрана вы задаёте один раз, «время вышло» говорит приложение. Ребёнок двигается перед камерой, получает чилики и сам решает, на что их потратить.',
    tag: 'Помощник родителя',
    h1: 'Меньше споров про экран. Спокойнее дома.',
    sub: 'Правила экрана вы задаёте один раз. «Время вышло» говорит приложение, а не вы.',
    sub2: 'Ребёнок двигается перед камерой, получает чилики и сам решает, на что их потратить: экранное время, герой, награда от вас, цель семьи или доброе дело.',
    helper: {
      h: 'Помощник родителя и мостик между вами и ребёнком',
      lead: 'Chill Move берёт на себя то, из-за чего дома спорят: считать время, напоминать и говорить «хватит». А вы остаётесь мамой и папой, а не контролёрами.',
      cards: [
        ['Меньше споров про экран', 'Лимит и правила вы задаёте один раз. Когда время вышло, об этом спокойно говорит приложение.'],
        ['Спокойнее дома', 'Правила одни на каждый день и известны заранее. Не нужно каждый раз решать «да» или «нет».'],
        ['Ребёнок решает сам', 'Свои чилики, свой выбор. Так он тренируется расставлять приоритеты и отвечать за свои решения.'],
      ],
    },
    how: {
      h: 'Как это работает: три шага',
      steps: [
        ['Вы ставите цель', 'Основное время на каждый день и приложения, которые после него закрываются. Можно добавить дела по дому и свою тренировку.'],
        ['Ребёнок двигается перед камерой', 'Миссия дня или тренировка от вас: камера считает повторы прямо на телефоне. Она ничего не записывает и никуда не отправляет.'],
        ['И получает чилики', 'Чилики — это баллы приложения. Купить их нельзя: ребёнок зарабатывает их за миссию дня и задания, а ещё каждую неделю получает свой запас.'],
      ],
      nums: ['чиликов в неделю, без условий', 'за миссию дня или задание', 'раза в день можно заработать чилики'],
    },
    choice: {
      h: 'Заработал — и сам решает, на что потратить',
      lead: 'Что есть в списке и сколько чиликов стоит, вы задаёте заранее. Выбор — за ребёнком: потратить сейчас, накопить или поделиться.',
      tiles: [
        ['Экранное время', '{block} минут за {block} чиликов, сверх основного времени. Обмен можно выключить; для детей 4–6 лет он выключен сразу.'],
        ['Герой', 'Вещи для своего героя в магазине героя.'],
        ['Настоящая награда от вас', 'Мороженое, поход в кино или в зоопарк. Или «Моё желание»: ребёнок просит, вы говорите, сколько чиликов.'],
        ['Цель семьи', 'Копить всей семьёй на что‑то большое: путешествие или общий подарок.'],
        ['Доброе дело', 'Покормить птиц, помочь соседу, отнести корм в приют. Дело вы делаете вместе.'],
        ['Подарок брату или сестре', 'Раз в день можно подарить до 10 чиликов и добрую готовую фразу. Без чата.'],
      ],
    },
    safe: {
      h: 'Безопасно и честно',
      cards: [
        ['Камера не записывает', 'Она считает движения прямо на телефоне. Видео не сохраняется и никуда не отправляется.'],
        ['Без рекламы для ребёнка', 'В приложении нет рекламы. Платных предложений ребёнок не видит.'],
        ['Платит только родитель', 'Покупка — в родительской части приложения. Блокировка и основное время бесплатны, без срока.'],
      ],
    },
    mission: {
      kicker: 'Наша миссия',
      text: 'Помочь вам вырастить самостоятельного и доброго ребёнка: он сам принимает решения, расставляет приоритеты и умеет делиться.',
      link: 'Подробнее о миссии',
    },
  },
};

// Signs of the cards: where there is no picture of the app, a plain sign (the same way js/mission.js does it).
export const SIGNS = {
  helper: ['🕊️', '🏡', '🧭'],
  choice: ['📱', '🦸', '🎁', '🎯', '💚', '🤗'],
  safe: ['📷', '🚫', '🔒'],
};

export const CSS = `
.hn-grid{display:grid;grid-template-columns:1fr;gap:12px;margin-top:18px}
.hn-card{padding:18px 18px 20px}
.hn-ico{display:flex;align-items:center;justify-content:center;flex:none;width:44px;height:44px;border-radius:14px;font-size:24px;line-height:1;background:rgba(255,255,255,.07)}
.hn-card b{display:block;margin-top:12px;font-size:19px;line-height:1.2;letter-spacing:-.015em;font-weight:700;text-wrap:balance}
.hn-card p{margin-top:6px;color:var(--cm-body);font-size:15px;line-height:1.4;text-wrap:pretty}
.hn-tile{display:flex;gap:14px;align-items:flex-start;padding:14px 16px}
.hn-tile b{margin-top:0;font-size:17px}
.hn-tile p{margin-top:4px;font-size:14.5px}
.hn-tile div{min-width:0}
.hn-sub{font-size:18px;font-weight:700;letter-spacing:-.01em;margin-top:28px}
.hn-msn{display:block;margin-top:72px;padding:22px 20px;border-radius:24px;text-decoration:none;color:var(--cm-text);background:linear-gradient(180deg,rgba(66,205,117,.14),rgba(255,255,255,.03));border:1px solid rgba(95,217,139,.3)}
.hn-msn .eyebrow{margin-bottom:12px}
.hn-msn p{font-size:19px;line-height:1.3;font-weight:600;letter-spacing:-.01em;text-wrap:pretty}
.hn-msn span.go{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;font-weight:600;font-size:15px;color:var(--cm-green-text);text-decoration:underline;text-underline-offset:3px}
@media (min-width:760px){
  .hn-grid{grid-template-columns:repeat(3,1fr);gap:16px;margin-top:28px}
  .hn-card{padding:24px}
  .hn-tile{flex-direction:column;gap:0;padding:22px}
  .hn-tile b{margin-top:12px;font-size:19px}
  .hn-tile p{font-size:15px}
  .hn-msn{margin-top:120px;padding:36px 40px}
  .hn-msn p{font-size:26px;max-width:26em}
}`;

// The blocks, built with the home page's own helpers (el, rv) and numbers (vars).
export function sections({ el, rv, fmt, vars, lang, missionHref }) {
  const N = NEW[lang] || NEW.en;
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
  const card = (cls, sign, [t, d]) => el('div', { cls: 'hn-card glass' + cls },
    el('span', { cls: 'hn-ico', 'aria-hidden': 'true' }, sign), el('div', {}, el('b', {}, t), el('p', {}, fmt(d, vars))));
  const grid = (list, signs, cls = '') => rv(el('div', { cls: 'hn-grid' }, list.map((x, i) => card(cls, signs[i], x))));

  const helper = el('section', { cls: 'sec', id: 'helper' },
    rv(el('h2', {}, N.helper.h)),
    rv(el('p', { cls: 'lead' }, N.helper.lead)),
    grid(N.helper.cards, SIGNS.helper));

  const choice = el('section', { cls: 'sec', id: 'choice' },
    rv(el('h2', {}, N.choice.h)),
    rv(el('p', { cls: 'lead' }, N.choice.lead)),
    grid(N.choice.tiles, SIGNS.choice, ' hn-tile'));

  // The safety cards; the home page adds «what Chill Move sees» under them.
  const safe = [rv(el('h2', {}, N.safe.h)), grid(N.safe.cards, SIGNS.safe)];

  const mission = rv(el('a', { cls: 'hn-msn', href: missionHref },
    el('span', { cls: 'eyebrow' }, N.mission.kicker),
    el('p', {}, N.mission.text),
    el('span', { cls: 'go' }, N.mission.link + ' →')));

  return { N, helper, choice, safe, mission };
}
