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
// Owner 18.12.2026 («сокращай, но никого не запутывай… ничего не пропусти»): nothing is said twice. The first
// screen explains the word Chilliki («points (Chilliki)») and leaves the list of what they are spent on to the
// choice block; the helper block has two cards that do not repeat the headline; step 2 names the camera in
// one clause; «A good deed together» is the family's own deed (not the giving share); what is free is said
// by the price block and the questions, not by the safety card.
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
    sub2: 'Your child moves in front of the camera, earns points (Chilliki) and decides what to spend them on.',
    helper: {
      h: 'A parent’s helper and a bridge between you and your child',
      lead: 'Chill Move takes over what families argue about: keeping time, reminding and saying “enough”. You stay mum and dad, not the screen police.',
      cards: [
        ['Rules known in advance', 'The same rules every day. No deciding “yes” or “no” each time.'],
        ['Your child decides', 'Their own Chilliki, their own choice. That is how they practise setting priorities and standing by a decision.'],
      ],
    },
    how: {
      h: 'How it works: three steps',
      steps: [
        ['You set the goal', 'Main time for each day and the apps that close after it. Add chores and a workout of your own if you like.'],
        ['Your child moves in front of the camera', 'The mission of the day or a workout from you: the camera counts reps right on the phone, no video is recorded.'],
        ['And earns Chilliki', 'Chilliki are the app’s own points. They cannot be bought: your child earns them for the mission of the day and for tasks. They ripen by morning, and your child picks the harvest. A weekly allowance comes on top.'],
      ],
      nums: ['Chilliki a week, no conditions', 'for a mission of the day or a task', 'times a day at most, for missions and tasks'],
    },
    choice: {
      h: 'They earned it, they decide what to spend it on',
      lead: 'You set what is on the list and how many Chilliki it costs. The choice is your child’s: spend now, save up or share.',
      tiles: [
        ['Screen time', '{block} minutes for {block} Chilliki, on top of main time. You can turn the swap off; for ages 4–6 it is off from the start.'],
        ['Their hero', 'Things for their own hero in the hero shop.'],
        ['A real reward from you', 'Ice cream, a trip to the cinema or to the zoo. Or “My wish”: your child asks, you say how many Chilliki.'],
        ['A family goal', 'Saving up together for something big: a trip or a present for everyone.'],
        ['A good deed together', 'Think of your own, like visiting grandma or feeding the birds. Your child saves up Chilliki for it, and you do it together.'],
        ['A gift for a brother or sister', 'Once a day they can give up to 10 Chilliki with a kind ready-made phrase. No chat.'],
      ],
    },
    safe: {
      h: 'Safe and honest',
      cards: [
        ['The camera does not record', 'It counts movement right on the phone. Video is not saved and is not sent to the internet.'],
        ['No ads for your child', 'There are no ads in the app. Your child sees no paid offers.'],
        ['Only a parent pays', 'Buying is only in the parent’s part of the app.'],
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
    sub2: 'Ihr Kind bewegt sich vor der Kamera, bekommt Punkte (Chilliki) und entscheidet selbst, wofür es sie ausgibt.',
    helper: {
      h: 'Ein Helfer für Eltern und eine Brücke zwischen Ihnen und Ihrem Kind',
      lead: 'Chill Move übernimmt das, worüber zu Hause gestritten wird: die Zeit zählen, erinnern und „Schluss“ sagen. Sie bleiben Mama und Papa und müssen nicht die Aufpasser sein.',
      cards: [
        ['Die Regeln stehen vorher fest', 'Jeden Tag dieselben Regeln. Sie müssen nicht jedes Mal „Ja“ oder „Nein“ entscheiden.'],
        ['Ihr Kind entscheidet selbst', 'Eigene Chilliki, eigene Wahl. So übt es, Prioritäten zu setzen und zu seinen Entscheidungen zu stehen.'],
      ],
    },
    how: {
      h: 'So funktioniert\u00a0es: drei Schritte',
      steps: [
        ['Sie setzen das Ziel', 'Grundzeit für jeden Tag und die Apps, die sich danach schließen. Dazu, wenn Sie möchten, Aufgaben im Haushalt und ein eigenes Training.'],
        ['Ihr Kind bewegt sich vor der Kamera', 'Die Mission des Tages oder ein Training von Ihnen: Die Kamera zählt die Wiederholungen direkt auf dem Handy, ein Video wird nicht aufgezeichnet.'],
        ['Und bekommt Chilliki', 'Chilliki sind die Punkte der App. Kaufen kann man sie nicht: Ihr Kind verdient sie mit der Mission des Tages und mit Aufgaben. Bis zum Morgen reifen sie, und Ihr Kind pflückt die Ernte. Dazu kommt jede Woche ein eigener Vorrat.'],
      ],
      nums: ['Chilliki pro Woche, ohne Bedingungen', 'für eine Mission des Tages oder eine Aufgabe', 'Mal am Tag höchstens, für Missionen und Aufgaben'],
    },
    choice: {
      h: 'Selbst verdient, selbst entschieden',
      lead: 'Was auf der Liste steht und wie viele Chilliki es kostet, legen Sie vorher fest. Die Wahl trifft Ihr Kind: jetzt ausgeben, sparen oder teilen.',
      tiles: [
        ['Bildschirmzeit', '{block} Minuten für {block} Chilliki, zusätzlich zur Grundzeit. Der Tausch lässt sich ausschalten; für 4- bis 6-Jährige ist er von Anfang an aus.'],
        ['Der eigene Held', 'Sachen für den eigenen Helden im Helden-Shop.'],
        ['Ein echter Wunsch von Ihrer Liste', 'Ein Eis, ein Kinobesuch oder ein Tag im Zoo. Oder „Mein Wunsch“: Ihr Kind fragt, Sie sagen, wie viele Chilliki.'],
        ['Ein Familienziel', 'Gemeinsam auf etwas Großes sparen: einen Ausflug oder ein Geschenk für alle.'],
        ['Gemeinsam eine gute Tat', 'Denken Sie sich eine eigene aus, zum Beispiel Oma besuchen oder Vögel füttern. Ihr Kind spart Chilliki dafür, und Sie machen es gemeinsam.'],
        ['Ein Geschenk für Bruder oder Schwester', 'Einmal am Tag kann Ihr Kind bis zu 10 Chilliki mit einem lieben fertigen Satz verschenken. Ohne Chat.'],
      ],
    },
    safe: {
      h: 'Sicher und ehrlich',
      cards: [
        ['Die Kamera zeichnet nichts auf', 'Sie zählt die Bewegungen direkt auf dem Handy. Videos werden nicht gespeichert und nicht ins Internet gesendet.'],
        ['Keine Werbung für Ihr Kind', 'In der App gibt es keine Werbung. Kaufangebote sieht Ihr Kind nicht.'],
        ['Es zahlen nur die Eltern', 'Gekauft wird nur im Elternbereich der App.'],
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
    sub2: 'Дитина рухається перед камерою, отримує бали (чіліки) й сама вирішує, на що їх витратити.',
    helper: {
      h: 'Помічник батьків і місток між вами та дитиною',
      lead: 'Chill Move бере на себе те, через що вдома сперечаються: рахувати час, нагадувати й казати «досить». А ви лишаєтеся мамою й татом, а не наглядачами.',
      cards: [
        ['Правила відомі заздалегідь', 'Правила однакові щодня. Не треба щоразу вирішувати «так» чи «ні».'],
        ['Дитина вирішує сама', 'Власні чіліки, власний вибір. Так вона тренується розставляти пріоритети й відповідати за свої рішення.'],
      ],
    },
    how: {
      h: 'Як це працює: три кроки',
      steps: [
        ['Ви ставите ціль', 'Основний час на кожен день і застосунки, які після нього закриваються. Можна додати хатні справи й власне тренування.'],
        ['Дитина рухається перед камерою', 'Місія дня або тренування від вас: камера рахує повтори просто на телефоні, відео не записується.'],
        ['І отримує чіліки', 'Чіліки — це бали застосунку. Купити їх не можна: дитина заробляє їх за місію дня та завдання. До ранку вони дозрівають, і дитина сама збирає врожай. А ще щотижня вона отримує власний запас.'],
      ],
      nums: ['чіліків на тиждень, без умов', 'за місію дня або завдання', 'рази на день, не більше, за місії та завдання'],
    },
    choice: {
      h: 'Заробила — і сама вирішує, на що витратити',
      lead: 'Що є у списку і скільки чіліків коштує, ви задаєте заздалегідь. Вибір — за дитиною: витратити зараз, заощадити чи поділитися.',
      tiles: [
        ['Екранний час', '{block} хвилин за {block} чіліків, понад основний час. Обмін можна вимкнути; для дітей 4–6 років він вимкнений одразу.'],
        ['Герой', 'Речі для власного героя в крамниці героя.'],
        ['Справжня нагорода від вас', 'Морозиво, похід у кіно чи до зоопарку. Або «Моє бажання»: дитина просить, ви кажете, скільки чіліків.'],
        ['Ціль родини', 'Збирати всією родиною на щось велике: подорож або спільний подарунок.'],
        ['Добра справа разом', 'Придумайте свою, наприклад провідати бабусю або погодувати птахів. Дитина збирає на неї чіліки, а робите ви її разом.'],
        ['Подарунок братові чи сестрі', 'Раз на день можна подарувати до 10 чіліків і добру готову фразу. Без чату.'],
      ],
    },
    safe: {
      h: 'Безпечно й чесно',
      cards: [
        ['Камера не записує', 'Вона рахує рухи просто на телефоні. Відео не зберігається й не надсилається в інтернет.'],
        ['Без реклами для дитини', 'У застосунку немає реклами. Платних пропозицій дитина не бачить.'],
        ['Платять лише батьки', 'Покупка лише в батьківській частині застосунку.'],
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
    sub2: 'Votre enfant bouge devant la caméra, gagne des points (les Chilliki) et décide à quoi les dépenser.',
    helper: {
      h: 'L’allié des parents, et un pont entre vous et votre enfant',
      lead: `Chill Move se charge de ce qui crée des disputes${NB}: compter le temps, rappeler et dire «${NB}ça suffit${NB}». Vous restez papa et maman, pas les gendarmes des écrans.`,
      cards: [
        ['Des règles connues à l’avance', `Les mêmes règles chaque jour. Plus besoin de trancher «${NB}oui${NB}» ou «${NB}non${NB}» à chaque fois.`],
        ['Votre enfant décide', 'Ses Chilliki, son choix. C’est ainsi qu’il s’exerce à fixer ses priorités et à assumer ses décisions.'],
      ],
    },
    how: {
      h: `Comment ça marche${NB}: trois étapes`,
      steps: [
        ['Vous fixez l’objectif', 'Le temps de base pour chaque jour et les applis qui se ferment ensuite. Ajoutez, si vous le souhaitez, des tâches de la maison et un entraînement de votre choix.'],
        ['Votre enfant bouge devant la caméra', `La mission du jour ou un entraînement de votre part${NB}: la caméra compte les répétitions directement sur le téléphone, aucune vidéo n’est enregistrée.`],
        ['Et gagne des Chilliki', `Les Chilliki sont les points de l’appli. Ils ne s’achètent pas${NB}: votre enfant les gagne avec la mission du jour et les tâches. Ils sont mûrs le lendemain matin, et votre enfant cueille sa récolte. Une réserve arrive en plus chaque semaine.`],
      ],
      nums: ['Chilliki par semaine, sans condition', 'pour une mission du jour ou une tâche', 'fois par jour au maximum, pour les missions et les tâches'],
    },
    choice: {
      h: 'Il les a gagnés, il décide à quoi les dépenser',
      lead: `Vous fixez à l’avance ce qu’il y a sur la liste et combien de Chilliki ça coûte. Le choix revient à votre enfant${NB}: dépenser tout de suite, économiser ou partager.`,
      tiles: [
        ['Du temps d’écran', `{block} minutes pour {block} Chilliki, en plus du temps de base. L’échange peut être désactivé${NB}; pour les 4–6 ans, il l’est dès le départ.`],
        ['Son héros', 'Des objets pour son héros, dans la boutique du héros.'],
        ['Une vraie récompense de votre part', `Une glace, une sortie au cinéma ou au zoo. Ou «${NB}Mon souhait${NB}»${NB}: votre enfant demande, vous dites combien de Chilliki.`],
        ['Un objectif familial', `Économiser ensemble pour quelque chose d’important${NB}: un voyage ou un cadeau pour tous.`],
        ['Une bonne action ensemble', 'Imaginez la vôtre, comme rendre visite à mamie ou nourrir les oiseaux. Votre enfant met des Chilliki de côté pour elle, et vous la faites ensemble.'],
        ['Un cadeau pour un frère ou une sœur', 'Une fois par jour, il peut offrir jusqu’à 10 Chilliki avec une gentille phrase toute prête. Sans messagerie.'],
      ],
    },
    safe: {
      h: 'Sûr et honnête',
      cards: [
        ['La caméra n’enregistre pas', 'Elle compte les mouvements directement sur le téléphone. La vidéo n’est ni enregistrée ni envoyée sur Internet.'],
        ['Pas de publicité pour votre enfant', 'Il n’y a pas de publicité dans l’appli. Votre enfant ne voit aucune offre payante.'],
        ['Seul un parent paie', 'L’achat se fait uniquement dans l’espace parent de l’appli.'],
      ],
    },
    mission: {
      kicker: 'Notre mission',
      text: `Vous aider à élever un enfant autonome et généreux${NB}: il prend ses décisions, fixe ses priorités et sait partager.`,
      link: 'En savoir plus sur notre mission',
    },
  },
  ar: {
    title: 'Chill Move: مساعد الوالدين. جدال أقل حول الشاشة',
    desc: 'Chill Move مساعد الوالدين: تضعون قواعد الشاشة مرة واحدة، والتطبيق هو الذي يقول «انتهى الوقت». يتحرك طفلكم أمام الكاميرا، ويكسب تشيليكي، ويقرر بنفسه على ماذا ينفقها.',
    tag: 'مساعد الوالدين',
    h1: 'جدال أقل حول الشاشة. بيت أكثر هدوءًا.',
    sub: 'تضعون قواعد الشاشة مرة واحدة. والتطبيق هو الذي يقول «انتهى الوقت»، لا أنتم.',
    sub2: 'يتحرك طفلكم أمام الكاميرا، ويكسب نقاطًا (تشيليكي)، ويقرر بنفسه على ماذا ينفقها.',
    helper: {
      h: 'مساعد الوالدين، وجسر بينكم وبين طفلكم',
      lead: 'يتولى Chill Move عنكم ما يدور حوله الجدال في البيت: حساب الوقت والتذكير وقول «يكفي». وتبقون أنتم ماما وبابا، لا مراقبين.',
      cards: [
        ['قواعد معروفة مسبقًا', 'القواعد نفسها كل يوم. لا حاجة إلى أن تقرروا «نعم» أو «لا» في كل مرة.'],
        ['طفلكم يقرر بنفسه', 'تشيليكي خاصة به، والاختيار له. هكذا يتدرب على ترتيب أولوياته وتحمّل مسؤولية قراراته.'],
      ],
    },
    how: {
      h: 'كيف يعمل التطبيق: ثلاث خطوات',
      steps: [
        ['تحددون الهدف', 'الوقت الأساسي لكل يوم، والتطبيقات التي تُغلق بعده. ويمكنكم أن تضيفوا مهام منزلية وتدريبًا من اختياركم.'],
        ['يتحرك طفلكم أمام الكاميرا', 'مهمة اليوم أو تدريب منكم: تعدّ الكاميرا مرات الأداء على الهاتف مباشرة، ولا يُسجَّل أي فيديو.'],
        ['ويكسب تشيليكي', 'تشيليكي هي نقاط التطبيق. لا يمكن شراؤها: يكسبها طفلكم من مهمة اليوم ومن المهام المنزلية. تنضج في الصباح، ويجمع طفلكم الحصاد بنفسه. ويصله فوق ذلك رصيد كل أسبوع.'],
      ],
      nums: ['تشيليكي في الأسبوع، بلا شروط', 'مقابل مهمة اليوم أو مهمة منزلية', 'عدد المرات في اليوم على الأكثر، لمهمة اليوم والمهام المنزلية'],
    },
    choice: {
      h: 'من يكسبها يقرر على ماذا ينفقها',
      lead: 'أنتم تحددون مسبقًا ما في القائمة وكم تشيليكي يكلّف. أما الاختيار فلطفلكم: الإنفاق الآن أو التوفير أو المشاركة مع الآخرين.',
      tiles: [
        ['وقت الشاشة', '{block} دقيقة مقابل {block} تشيليكي، إضافة إلى الوقت الأساسي. يمكنكم إيقاف هذه المبادلة؛ وهي متوقفة من البداية للأطفال من 4 إلى 6 سنوات.'],
        ['البطل', 'أشياء لبطل طفلكم من متجر البطل.'],
        ['مكافأة حقيقية منكم', 'آيس كريم، أو الذهاب إلى السينما أو حديقة الحيوان. أو «أمنيتي»: طفلكم يطلب، وأنتم تقولون كم تشيليكي.'],
        ['هدف العائلة', 'التوفير معًا من أجل شيء كبير: رحلة أو هدية للجميع.'],
        ['عمل خير معًا', 'فكّروا في عمل خاص بكم، مثل زيارة الجدة أو إطعام الطيور. يوفّر طفلكم تشيليكي من أجله، وتقومون به معًا.'],
        ['هدية لأخ أو أخت', 'مرة في اليوم يمكن إهداء ما يصل إلى 10 تشيليكي مع عبارة لطيفة جاهزة. بلا دردشة.'],
      ],
    },
    safe: {
      h: 'أمان وصدق',
      cards: [
        ['الكاميرا لا تسجّل', 'تعدّ الحركات على الهاتف مباشرة. لا يُحفظ الفيديو ولا يُرسل إلى الإنترنت.'],
        ['لا إعلانات لطفلكم', 'لا توجد إعلانات في التطبيق. ولا يرى طفلكم أي عروض مدفوعة.'],
        ['لا يدفع إلا الوالدان', 'الشراء في قسم الوالدين من التطبيق فقط.'],
      ],
    },
    mission: {
      kicker: 'رسالتنا',
      text: 'أن نساعدكم على تربية طفل مستقل وطيب: يتخذ قراراته بنفسه، ويرتب أولوياته، ويعرف كيف يشارك ما لديه مع الآخرين.',
      link: 'المزيد عن رسالتنا',
    },
  },
  ru: {
    title: 'Chill Move: помощник родителя. Меньше споров про экран',
    desc: 'Chill Move — помощник родителя: правила экрана вы задаёте один раз, «время вышло» говорит приложение. Ребёнок двигается перед камерой, получает чилики и сам решает, на что их потратить.',
    tag: 'Помощник родителя',
    h1: 'Меньше споров про экран. Спокойнее дома.',
    sub: 'Правила экрана вы задаёте один раз. «Время вышло» говорит приложение, а не вы.',
    sub2: 'Ребёнок двигается перед камерой, получает баллы (чилики) и сам решает, на что их потратить.',
    helper: {
      h: 'Помощник родителя и мостик между вами и ребёнком',
      lead: 'Chill Move берёт на себя то, из-за чего дома спорят: считать время, напоминать и говорить «хватит». А вы остаётесь мамой и папой, а не контролёрами.',
      cards: [
        ['Правила известны заранее', 'Правила одни на каждый день. Не нужно каждый раз решать «да» или «нет».'],
        ['Ребёнок решает сам', 'Свои чилики, свой выбор. Так он тренируется расставлять приоритеты и отвечать за свои решения.'],
      ],
    },
    how: {
      h: 'Как это работает: три шага',
      steps: [
        ['Вы ставите цель', 'Основное время на каждый день и приложения, которые после него закрываются. Можно добавить дела по дому и свою тренировку.'],
        ['Ребёнок двигается перед камерой', 'Миссия дня или тренировка от вас: камера считает повторы прямо на телефоне, видео не записывается.'],
        ['И получает чилики', 'Чилики — это баллы приложения. Купить их нельзя: ребёнок зарабатывает их за миссию дня и задания. К утру они созревают, и ребёнок сам собирает урожай. А ещё каждую неделю он получает свой запас.'],
      ],
      nums: ['чиликов в неделю, без условий', 'за миссию дня или задание', 'раза в день, не больше, за миссии и задания'],
    },
    choice: {
      h: 'Заработал — и сам решает, на что потратить',
      lead: 'Что есть в списке и сколько чиликов стоит, вы задаёте заранее. Выбор — за ребёнком: потратить сейчас, накопить или поделиться.',
      tiles: [
        ['Экранное время', '{block} минут за {block} чиликов, сверх основного времени. Обмен можно выключить; для детей 4–6 лет он выключен сразу.'],
        ['Герой', 'Вещи для своего героя в магазине героя.'],
        ['Настоящая награда от вас', 'Мороженое, поход в кино или в зоопарк. Или «Моё желание»: ребёнок просит, вы говорите, сколько чиликов.'],
        ['Цель семьи', 'Копить всей семьёй на что‑то большое: путешествие или общий подарок.'],
        ['Доброе дело вместе', 'Придумайте своё, например навестить бабушку или покормить птиц. Ребёнок копит на него чилики, а делаете вы его вместе.'],
        ['Подарок брату или сестре', 'Раз в день можно подарить до 10 чиликов и добрую готовую фразу. Без чата.'],
      ],
    },
    safe: {
      h: 'Безопасно и честно',
      cards: [
        ['Камера не записывает', 'Она считает движения прямо на телефоне. Видео не сохраняется и не отправляется в интернет.'],
        ['Без рекламы для ребёнка', 'В приложении нет рекламы. Платных предложений ребёнок не видит.'],
        ['Платит только родитель', 'Покупка только в родительской части приложения.'],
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
  helper: ['🏡', '🧭'],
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
html:lang(ar) .hn-card b,html:lang(ar) .hn-msn p{line-height:1.45}
.hn-msn{display:block;margin-top:56px;padding:22px 20px;border-radius:24px;text-decoration:none;color:var(--cm-text);background:linear-gradient(180deg,rgba(66,205,117,.14),rgba(255,255,255,.03));border:1px solid rgba(95,217,139,.3)}
.hn-msn .eyebrow{margin-bottom:12px}
.hn-msn p{font-size:19px;line-height:1.3;font-weight:600;letter-spacing:-.01em;text-wrap:pretty}
.hn-msn span.go{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;font-weight:600;font-size:15px;color:var(--cm-green-text);text-decoration:underline;text-underline-offset:3px}
@media (min-width:760px){
  .hn-grid{grid-template-columns:repeat(3,1fr);gap:16px;margin-top:28px}
  .hn-grid.hn-two{grid-template-columns:repeat(2,1fr)}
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
  const grid = (list, signs, cls = '', box = '') => rv(el('div', { cls: 'hn-grid' + box }, list.map((x, i) => card(cls, signs[i], x))));

  // Owner 18.12.2026 («сокращай, но никого не запутывай»): two cards that do not repeat the first screen,
  // laid out as the tiles of the choice block (the sign beside the words), so the block is a short one.
  const helper = el('section', { cls: 'sec', id: 'helper' },
    rv(el('h2', {}, N.helper.h)),
    rv(el('p', { cls: 'lead' }, N.helper.lead)),
    grid(N.helper.cards, SIGNS.helper, ' hn-tile', ' hn-two'));

  const choice = el('section', { cls: 'sec', id: 'choice' },
    rv(el('h2', {}, N.choice.h)),
    rv(el('p', { cls: 'lead' }, N.choice.lead)),
    grid(N.choice.tiles, SIGNS.choice, ' hn-tile'));

  // The safety cards; the home page adds «what Chill Move sees» under them.
  const safe = [rv(el('h2', {}, N.safe.h)), grid(N.safe.cards, SIGNS.safe, ' hn-tile')];

  const mission = rv(el('a', { cls: 'hn-msn', href: missionHref },
    el('span', { cls: 'eyebrow' }, N.mission.kicker),
    el('p', {}, N.mission.text),
    el('span', { cls: 'go' }, N.mission.link + (lang === 'ar' ? ' ←' : ' →'))));

  return { N, helper, choice, safe, mission };
}
