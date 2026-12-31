// Everything the app does, by topic (27.12.2026): the home page's folded list right after «Grown-up life», the
// list of what Family adds (beside the free list of the price block) and two questions: from what age, and in
// which languages. A new file on purpose (see README: new things go into new files).
// Every line was checked against the app (tags build-98 = 1.0.9 and build-107 = 1.0.10): what is only in 1.0.11
// (the morning, the three push-ups, entering as the child, Arabic) stands under `v1011` and shows only with
// FEATURES.v1011 (js/features.js). Names of functions and buttons are the app's own (app/lib/l10n).
// Nothing is said twice on the page: what another block already says is not here. The main time for each day and
// the harvest ripening by morning: js/home-new.js (how). How apps are picked on an iPhone and that steps carry no
// location: O.seesText. The second grown-up and everything else that is paid: `family` below.
// Not here on purpose: exercises on a TV (not tried on a real one yet).
// Russian: in no list; a device set to Russian gets it by itself, so the answer about languages says «the app
// opens in the phone's language» and does not name it.
import { FEATURES } from './features.js';
import { CHILLIKI } from './quiz.js';

const NB = '\u202f'; // French: before : ; ? ! and inside « »

// The exercises a child sees, by age (app/lib/features/game/domain/mission_catalog.dart without the hidden ones
// of app/lib/models/catalog_changes.dart). Here and not in js/quiz.js: see «a new file on purpose» above.
export const EXERCISES = { from4: 24, from7: 18, from10: 8 };

const NUMBERS = {
  small: CHILLIKI.allowanceSmall, earnCap: CHILLIKI.earnCap, earnCapSmall: CHILLIKI.earnCapSmall, harvestDays: CHILLIKI.harvestDays,
  swapWeekday: CHILLIKI.swapWeekday, swapWeekend: CHILLIKI.swapWeekend,
  ex: EXERCISES.from4 + EXERCISES.from7 + EXERCISES.from10, ex4: EXERCISES.from4, ex7: EXERCISES.from7, ex10: EXERCISES.from10,
};

// Each topic: [title, lines]. `life`: [in both stores, until then]. `langs`: [question, answer now, answer from 1.0.11].
export const FULL = {
  en: {
    h: 'Everything it does, by topic',
    lead: 'Tap a topic to open it.',
    coins: ['Chilliki: allowance, harvest, their own choice', [
      'You decide how many Chilliki come each week. For ages 4–6 it starts at {small}.',
      'There are {harvestDays} days to pick the harvest; after that it is lost. Chilliki already picked never expire, unless you switch expiry on in the rules.',
      'Up to {earnCap} Chilliki can be earned a week, at ages 4–6 up to {earnCapSmall}.',
      '“Save up for this”: your child picks a reward and sees how much is left to go.',
    ]],
    move: ['Moving: exercises, panda, voice', [
      '{ex} exercises by age: {ex4} from age 4, {ex7} more from age 7 and {ex10} from age 10.',
      'A panda shows the movement. A voice explains it, counts out loud, corrects and praises.',
      'The mission of the day is three exercises and takes a few minutes. One that does not suit can be swapped.',
      'Counting adapts to your child’s age and range of movement. It can still make mistakes.',
      'One-sided exercises are done on both the left and the right side. Any exercise can be paused.',
      'In a workout of your own you choose the exercises and the number of reps.',
      'If you switch steps on, a walk earns Chilliki too.',
    ]],
    hero: ['A hero that grows with your child', [
      'The hero hatches from an egg and your child gives it a name. It grows with movement, and a missed day takes nothing away.',
      'Letters and short stories from the hero, stickers and seasons.',
      'Your child gets hats, capes, pets and backgrounds for the hero with Chilliki.',
      'A widget on the phone’s screen: the hero shows how much time is left today.',
    ]],
    screen: ['Screen time', [
      '“Night” and “School” close the chosen apps at set hours, even when there is time left. Calls and the alarm clock keep working.',
      'The app tells your child in advance that time is running out.',
      '“+15 min”: add time for today with one tap, from your own phone.',
      'Swapping Chilliki for minutes has a limit: no more than {swapWeekday} minutes on a weekday and {swapWeekend} on a weekend day. You can set less.',
      '“Check blocking in a minute”: Android shows the blocking screen for 10 seconds; an iPhone answers whether it has access and whether apps are picked.',
      'If Chill Move’s protection is switched off on your child’s phone, you get a notification.',
      'Grown-up settings on your child’s phone are behind a PIN.',
    ]],
    parent: ['For you as a parent', [
      'Your child’s phone connects with a QR code: no email and no password for your child. If you are not nearby, a link or a code works too.',
      'Tasks: your own or ready-made, like making the bed. Chilliki come only after your “yes”.',
      '“Quest of the week”: the family collects days with movement together, then does what it promised.',
      'A short summary of the week comes on Sunday.',
    ]],
    v1011: {
      morning: ['Morning routine', [
        'First the bed, then a glass of slightly warm water, 2 minutes of brushing teeth and light exercises.',
        'You switch it on. Weekdays and weekends have their own time, and the bed step is optional.',
        'For the bed, the water and the teeth, Chilliki come after your “yes”. When your child has marked them, you get a notification.',
        'A morning can bring up to 13 Chilliki. Without Family the exercises count as the one mission of the day that earns them.',
      ]],
      pushups: 'Push-ups in three ways: classic, up from the floor or from the knees. All three count.',
      visit: 'You can enter as your child for 10 minutes and see the app through their eyes.',
    },
    familyH: 'What Family adds',
    family: [
      'A second child and a second grown-up: the other parent, a grandparent or a sitter',
      'Rewards without a limit, saving up for a reward, and pocket money for Chilliki (you hand over the money)',
      'Chilliki and hero growth not only for the first mission of the day',
      'The hero shop and gifts for a brother or sister',
      'Family goals one after another',
      'The full report, week by week',
    ],
    life: ['“Grown-up life”', '“Grown-up life” (from version 1.0.10)'],
    age: ['From what age?', 'From age 4, and it suits teenagers too. The app suggests exercises and main time by age.'],
    langs: ['What languages are the app and the voice in?',
      'Ukrainian, English, German and French. The app opens in your phone’s language, and you can pick another one in the settings.',
      'Ukrainian, English, German, French and Arabic. The app opens in your phone’s language, and you can pick another one in the settings.'],
  },
  de: {
    h: 'Alle Funktionen nach Themen',
    lead: 'Tippen Sie auf ein Thema, um es zu öffnen.',
    coins: ['Chilliki: Vorrat, Ernte, eigene Wahl', [
      'Wie viele Chilliki jede Woche kommen, bestimmen Sie. Für 4- bis 6-Jährige sind es am Anfang {small}.',
      'Für die Ernte sind {harvestDays} Tage Zeit, danach verfällt sie. Geerntete Chilliki verfallen nicht, außer Sie schalten das in den Regeln selbst ein.',
      'Verdienen lassen sich bis zu {earnCap} Chilliki pro Woche, mit 4 bis 6 Jahren bis zu {earnCapSmall}.',
      '„Darauf sparen“: Ihr Kind wählt einen Wunsch und sieht, wie viel noch fehlt.',
    ]],
    move: ['Bewegung: Übungen, Panda, Stimme', [
      '{ex} Übungen nach Alter: {ex4} ab 4 Jahren, {ex7} weitere ab 7 und {ex10} ab 10 Jahren.',
      'Ein Panda zeigt die Bewegung. Eine Stimme erklärt sie, zählt laut mit, korrigiert und lobt.',
      'Die Mission des Tages besteht aus drei Übungen und dauert ein paar Minuten. Was nicht passt, lässt sich austauschen.',
      'Das Zählen passt sich dem Alter und dem Bewegungsumfang Ihres Kindes an. Fehler kommen trotzdem vor.',
      'Einseitige Übungen macht Ihr Kind links und rechts. Jede Übung lässt sich pausieren.',
      'In Ihrem eigenen Training wählen Sie die Übungen und die Zahl der Wiederholungen.',
      'Wenn Sie Schritte einschalten, bringt auch ein Spaziergang Chilliki.',
    ]],
    hero: ['Ein Held, der mit Ihrem Kind wächst', [
      'Der Held schlüpft aus einem Ei, und Ihr Kind gibt ihm einen Namen. Er wächst durch Bewegung, und ein ausgelassener Tag nimmt ihm nichts weg.',
      'Briefe und kurze Geschichten vom Helden, Sticker und Saisons.',
      'Hüte, Umhänge, Haustiere und Hintergründe für den Helden gibt es für Chilliki.',
      'Ein Widget auf dem Handy-Bildschirm: Der Held zeigt, wie viel Zeit heute noch da ist.',
    ]],
    screen: ['Bildschirmzeit', [
      '„Nacht“ und „Schule“ schließen die gewählten Apps zu festen Zeiten, auch wenn noch Zeit übrig ist. Anrufe und Wecker funktionieren weiter.',
      'Die App sagt Ihrem Kind rechtzeitig, dass die Zeit bald um ist.',
      '„+15 Min.“: mit einem Tipp Zeit für heute hinzufügen, von Ihrem eigenen Handy aus.',
      'Der Tausch von Chilliki in Minuten hat eine Grenze: höchstens {swapWeekday} Minuten an einem Werktag und {swapWeekend} an einem Tag am Wochenende. Sie können weniger einstellen.',
      '„Sperre in einer Minute prüfen“: Android zeigt 10 Sekunden lang den Sperrbildschirm, das iPhone meldet, ob der Zugriff da ist und ob Apps gewählt sind.',
      'Wird der Schutz von Chill Move auf dem Handy Ihres Kindes ausgeschaltet, bekommen Sie eine Mitteilung.',
      'Die Einstellungen für Erwachsene sind auf dem Handy Ihres Kindes mit einer PIN geschützt.',
    ]],
    parent: ['Für Sie als Eltern', [
      'Das Handy Ihres Kindes verbinden Sie per QR-Code: Ihr Kind braucht weder E-Mail noch Passwort. Sind Sie nicht in der Nähe, geht es auch mit einem Link oder Code.',
      'Aufgaben: eigene oder fertige, zum Beispiel Bett machen. Chilliki gibt es erst nach Ihrem „Ja“.',
      '„Wochen-Quest“: Die Familie sammelt gemeinsam Tage mit Bewegung und macht dann, was sie sich versprochen hat.',
      'Am Sonntag kommt ein kurzer Wochenüberblick.',
    ]],
    v1011: {
      morning: ['Morgenroutine', [
        'Erst das Bett machen, dann ein Glas leicht warmes Wasser, 2 Minuten Zähneputzen und leichter Frühsport.',
        'Sie schalten sie ein. Für Werktage und Wochenende gilt jeweils eine eigene Zeit, und das Bett können Sie weglassen.',
        'Für Bett, Wasser und Zähne gibt es Chilliki erst nach Ihrem „Ja“. Hat Ihr Kind sie abgehakt, bekommen Sie eine Mitteilung.',
        'Ein Morgen bringt bis zu 13 Chilliki. Ohne Family zählt der Frühsport als die eine Mission des Tages, die Chilliki bringt.',
      ]],
      pushups: 'Liegestütze auf drei Arten: normal, vom Boden hoch oder auf den Knien. Alle drei zählen.',
      visit: 'Sie können für 10 Minuten als Ihr Kind in die App gehen und sie mit seinen Augen sehen.',
    },
    familyH: 'Das gehört zu Family',
    family: [
      'Ein zweites Kind und eine zweite erwachsene Person: der andere Elternteil, Oma, Opa oder Babysitter',
      'Wünsche ohne Limit, Sparen auf einen Wunsch und Taschengeld für Chilliki (das Geld geben Sie)',
      'Chilliki und Helden-Wachstum nicht nur für die erste Mission des Tages',
      'Der Helden-Shop und Geschenke für Bruder oder Schwester',
      'Familienziele eins nach dem anderen',
      'Der ausführliche Bericht, Woche für Woche',
    ],
    life: ['„Leben wie die Großen“', '„Leben wie die Großen“ (ab Version 1.0.10)'],
    age: ['Ab welchem Alter?', 'Ab 4 Jahren, auch für Jugendliche. Übungen und Grundzeit schlägt die App nach Alter vor.'],
    langs: ['In welchen Sprachen gibt es die App und die Stimme?',
      'Auf Ukrainisch, Englisch, Deutsch und Französisch. Die App startet in der Sprache Ihres Handys, eine andere wählen Sie in den Einstellungen.',
      'Auf Ukrainisch, Englisch, Deutsch, Französisch und Arabisch. Die App startet in der Sprache Ihres Handys, eine andere wählen Sie in den Einstellungen.'],
  },
  uk: {
    h: 'Усі можливості за темами',
    lead: 'Натисніть на тему, щоб розгорнути її.',
    coins: ['Чіліки: запас, урожай, власний вибір', [
      'Скільки чіліків надходить щотижня, вирішуєте ви. У 4–6 років спершу {small}.',
      'На збір урожаю є {harvestDays} дні, потім він зникає. Зібрані чіліки не згорають, якщо ви самі не ввімкнете згоряння в правилах.',
      'Заробити можна до {earnCap} чіліків на тиждень, у 4–6 років до {earnCapSmall}.',
      '«Збирати на це»: дитина вибирає нагороду й бачить, скільки ще лишилося.',
    ]],
    move: ['Рух: вправи, панда, голос', [
      '{ex} вправ за віком: {ex4} з 4 років, ще {ex7} з 7 років і {ex10} з 10 років.',
      'Панда показує рух, голос пояснює його, рахує вголос, виправляє й хвалить.',
      'Місія дня — це три вправи на кілька хвилин. Незручну можна замінити.',
      'Рахунок підлаштовується під вік і розмах дитини. Помилки все ж бувають.',
      'Вправи на один бік роблять і на лівий, і на правий. Будь-яку вправу можна поставити на паузу.',
      'У власному тренуванні ви самі вибираєте вправи й кількість повторів.',
      'Якщо ви ввімкнете кроки, прогулянка теж приносить чіліки.',
    ]],
    hero: ['Герой, який росте разом із дитиною', [
      'Герой вилуплюється з яйця, дитина дає йому ім’я. Він росте від руху, а за пропуски нічого не втрачає.',
      'Листи й короткі історії від героя, наліпки та сезони.',
      'Шапки, плащі, улюбленців і тло для героя дитина бере за чіліки.',
      'Віджет на екрані телефону: герой показує, скільки часу лишилося сьогодні.',
    ]],
    screen: ['Екранний час', [
      '«Ніч» і «Школа» закривають вибрані застосунки в задані години, навіть якщо час лишився. Дзвінки й будильник працюють.',
      'Застосунок заздалегідь попереджає дитину, що час закінчується.',
      '«+15 хв»: додати час на сьогодні однією кнопкою зі свого телефону.',
      'Обмін чіліків на хвилини має межу: не більше {swapWeekday} хвилин у будній день і {swapWeekend} у вихідний. Можна поставити менше.',
      '«Перевірити блокування за хвилину»: Android на 10 секунд покаже екран блокування, iPhone відповість, чи є доступ і чи вибрано застосунки.',
      'Якщо на телефоні дитини вимкнуть захист Chill Move, вам прийде сповіщення.',
      'Налаштування для дорослих на телефоні дитини закриті PIN-кодом.',
    ]],
    parent: ['Що є для батьків', [
      'Телефон дитини підключається QR-кодом, пошта й пароль дитині не потрібні. Якщо ви не поруч, підійде посилання або код.',
      'Завдання: власні або готові, наприклад застелити ліжко. Чіліки надходять лише після вашого «так».',
      '«Квест тижня»: родина разом збирає дні з рухом і робить те, що пообіцяла.',
      'У неділю надходить короткий підсумок тижня.',
    ]],
    v1011: {
      morning: ['Ранкова рутина', [
        'Спершу застелити ліжко, потім склянка трохи теплої води, зуби 2 хвилини й легка зарядка.',
        'Вмикаєте ви, час для буднів і вихідних окремий. Крок із ліжком можна вимкнути.',
        'За ліжко, воду й зуби чіліки приходять після вашого «так». Коли дитина позначить зроблене, вам прийде сповіщення.',
        'За ранок можна отримати до 13 чіліків. Без Family зарядка займає ту одну місію дня, яка їх приносить.',
      ]],
      pushups: 'Віджимання трьома способами: звичайні, підйом із положення лежачи або з колін. Зараховуються всі три.',
      visit: 'Можна на 10 хвилин увійти як дитина й побачити застосунок її очима.',
    },
    familyH: 'Що входить у Family',
    family: [
      'Друга дитина й ще один дорослий: другий із батьків, бабуся чи няня',
      'Нагороди без обмежень, накопичення на нагороду й кишенькові гроші за чіліки (гроші віддаєте ви)',
      'Чіліки й ріст героя не лише за першу місію дня',
      'Крамниця героя й подарунки братові чи сестрі',
      'Цілі родини одна за одною',
      'Повний звіт: тиждень за тижнем',
    ],
    life: ['«Доросле життя»', '«Доросле життя» (з версії 1.0.10)'],
    age: ['З якого віку?', 'З 4 років, підходить і підліткам. Вправи й основний час застосунок пропонує за віком.'],
    langs: ['Якими мовами застосунок і голос?',
      'Українською, англійською, німецькою та французькою. Застосунок відкривається мовою телефону, іншу можна вибрати в налаштуваннях.',
      'Українською, англійською, німецькою, французькою та арабською. Застосунок відкривається мовою телефону, іншу можна вибрати в налаштуваннях.'],
  },
  fr: {
    h: 'Toutes les fonctions par thème',
    lead: 'Touchez un thème pour l’ouvrir.',
    coins: [`Chilliki${NB}: réserve, récolte, libre choix`, [
      'Vous décidez combien de Chilliki arrivent chaque semaine. Pour les 4–6 ans, c’est {small} au départ.',
      'Votre enfant a {harvestDays} jours pour cueillir sa récolte, ensuite elle est perdue. Les Chilliki cueillis n’expirent pas, sauf si vous activez l’expiration dans les règles.',
      'On peut gagner jusqu’à {earnCap} Chilliki par semaine, jusqu’à {earnCapSmall} pour les 4–6 ans.',
      `«${NB}Mettre de côté${NB}»${NB}: votre enfant choisit une récompense et voit combien il lui manque.`,
    ]],
    move: [`Bouger${NB}: exercices, panda, voix`, [
      `{ex} exercices selon l’âge${NB}: {ex4} dès 4 ans, {ex7} de plus dès 7 ans et {ex10} dès 10 ans.`,
      'Un panda montre le mouvement. Une voix l’explique, compte à voix haute, corrige et félicite.',
      'La mission du jour, ce sont trois exercices en quelques minutes. Celui qui ne convient pas peut être remplacé.',
      'Le comptage s’adapte à l’âge et à l’amplitude de mouvement de votre enfant. Des erreurs restent possibles.',
      'Les exercices d’un seul côté se font à gauche et à droite. Chaque exercice peut être mis en pause.',
      'Dans votre propre entraînement, vous choisissez les exercices et le nombre de répétitions.',
      'Si vous activez les pas, une promenade rapporte aussi des Chilliki.',
    ]],
    hero: ['Un héros qui grandit avec votre enfant', [
      'Le héros sort d’un œuf et votre enfant lui donne un nom. Il grandit grâce au mouvement, et un jour manqué ne lui enlève rien.',
      'Des lettres et de petites histoires du héros, des autocollants et des saisons.',
      'Les chapeaux, capes, compagnons et décors du héros s’obtiennent avec des Chilliki.',
      `Un widget sur l’écran du téléphone${NB}: le héros montre le temps qui reste aujourd’hui.`,
    ]],
    screen: ['Temps d’écran', [
      `«${NB}Nuit${NB}» et «${NB}École${NB}» ferment les applis choisies à certaines heures, même s’il reste du temps. Les appels et le réveil fonctionnent toujours.`,
      'L’appli prévient votre enfant avant la fin du temps.',
      `«${NB}+15 min${NB}»${NB}: ajoutez du temps pour aujourd’hui d’un seul geste, depuis votre téléphone.`,
      `L’échange de Chilliki contre des minutes a une limite${NB}: pas plus de {swapWeekday} minutes un jour de semaine et {swapWeekend} un jour de week-end. Vous pouvez en mettre moins.`,
      `«${NB}Vérifier le blocage en une minute${NB}»${NB}: Android affiche l’écran de blocage pendant 10 secondes, l’iPhone indique s’il a l’accès et si des applis sont choisies.`,
      'Si la protection de Chill Move est désactivée sur le téléphone de votre enfant, vous recevez une notification.',
      'Sur le téléphone de votre enfant, les réglages pour adultes sont protégés par un code PIN.',
    ]],
    parent: ['Pour vous, parent', [
      `Le téléphone de votre enfant se connecte avec un QR code${NB}: ni e-mail ni mot de passe pour lui. Si vous n’êtes pas à côté, un lien ou un code suffit.`,
      `Des tâches${NB}: les vôtres ou des tâches toutes prêtes, comme faire son lit. Les Chilliki n’arrivent qu’après votre «${NB}oui${NB}».`,
      `«${NB}Quête de la semaine${NB}»${NB}: la famille cumule ensemble des jours de mouvement, puis fait ce qu’elle s’est promis.`,
      'Un court bilan de la semaine arrive le dimanche.',
    ]],
    v1011: {
      morning: ['Routine du matin', [
        'D’abord faire son lit, puis un verre d’eau tiède, les dents pendant 2 minutes et une gym légère.',
        'C’est vous qui l’activez, avec une heure pour la semaine et une autre pour le week-end. Vous pouvez retirer l’étape du lit.',
        `Pour le lit, l’eau et les dents, les Chilliki arrivent après votre «${NB}oui${NB}». Quand votre enfant les a cochés, vous recevez une notification.`,
        'Une matinée peut rapporter jusqu’à 13 Chilliki. Sans Family, la gym compte comme la seule mission du jour qui en rapporte.',
      ]],
      pushups: `Des pompes de trois façons${NB}: classiques, en partant à plat ventre ou sur les genoux. Les trois comptent.`,
      visit: 'Vous pouvez entrer comme votre enfant pendant 10 minutes et voir l’appli avec ses yeux.',
    },
    familyH: 'Ce que Family ajoute',
    family: [
      `Un deuxième enfant et un deuxième adulte${NB}: l’autre parent, un grand-parent ou une nounou`,
      'Des récompenses sans limite, une épargne pour une récompense et de l’argent de poche contre des Chilliki (l’argent, c’est vous qui le donnez)',
      'Des Chilliki et la croissance du héros pas seulement pour la première mission du jour',
      'La boutique du héros et les cadeaux pour un frère ou une sœur',
      'Des objectifs familiaux l’un après l’autre',
      'Le rapport complet, semaine après semaine',
    ],
    life: [`«${NB}La vie de grand${NB}»`, `«${NB}La vie de grand${NB}» (dès la version 1.0.10)`],
    age: [`À partir de quel âge${NB}?`, 'Dès 4 ans, et aussi pour les ados. L’appli propose les exercices et le temps de base selon l’âge.'],
    langs: [`En quelles langues sont l’appli et la voix${NB}?`,
      'En ukrainien, en anglais, en allemand et en français. L’appli s’ouvre dans la langue du téléphone, et vous pouvez en choisir une autre dans les réglages.',
      'En ukrainien, en anglais, en allemand, en français et en arabe. L’appli s’ouvre dans la langue du téléphone, et vous pouvez en choisir une autre dans les réglages.'],
  },
  // The Arabic answer about languages is honest until 1.0.11 is out: the store versions have no Arabic, and a
  // phone in Arabic gets English (German in the German-speaking countries, hence «usually»).
  ar: {
    h: 'كل الإمكانات حسب الموضوع',
    lead: 'اضغطوا على أي موضوع لفتحه.',
    coins: ['تشيليكي: الرصيد والحصاد وحرية الاختيار', [
      'أنتم تقررون كم تشيليكي تصل كل أسبوع. للأعمار من 4 إلى 6 سنوات يكون العدد في البداية {small}.',
      'مدة جمع الحصاد {harvestDays} أيام، وبعدها يضيع. أما تشيليكي التي جُمعت فلا تنتهي صلاحيتها، إلا إذا فعّلتم ذلك بأنفسكم في القواعد.',
      'يمكن كسب ما يصل إلى {earnCap} تشيليكي في الأسبوع، وللأعمار من 4 إلى 6 سنوات ما يصل إلى {earnCapSmall}.',
      '«نوفّر لهذه المكافأة»: يختار طفلكم مكافأة ويرى كم بقي.',
    ]],
    move: ['الحركة: التمارين والباندا والصوت', [
      '{ex} تمرينًا حسب العمر: {ex4} من عمر 4 سنوات، و{ex7} أخرى من عمر 7 سنوات، و{ex10} من عمر 10 سنوات.',
      'الباندا تعرض الحركة، والصوت يشرحها ويعدّ بصوت مسموع ويصحّح ويشجّع.',
      'مهمة اليوم ثلاثة تمارين في بضع دقائق. ويمكن استبدال التمرين غير المناسب.',
      'يتكيّف العدّ مع عمر طفلكم ومدى حركته. ومع ذلك قد تحدث أخطاء.',
      'تُؤدّى تمارين الجهة الواحدة على اليسار وعلى اليمين. ويمكن إيقاف أي تمرين مؤقتًا.',
      'في تدريبكم الخاص تختارون التمارين وعدد مرات الأداء.',
      'إذا فعّلتم الخطوات، فالمشي أيضًا يضيف تشيليكي.',
    ]],
    hero: ['بطل يكبر مع طفلكم', [
      'يخرج البطل من بيضة، ويختار له طفلكم اسمًا. ينمو بالحركة، ولا يخسر شيئًا إذا فات يوم.',
      'رسائل وقصص قصيرة من البطل، وملصقات ومواسم.',
      'القبعات والعباءات والحيوانات والخلفيات الخاصة بالبطل تؤخذ مقابل تشيليكي.',
      'تطبيق مصغّر على شاشة الهاتف: يُظهر البطل كم بقي من الوقت اليوم.',
    ]],
    screen: ['وقت الشاشة', [
      '«الليل» و«المدرسة» يغلقان التطبيقات المختارة في ساعات محددة، حتى إن بقي وقت. المكالمات والمنبّه تبقى تعمل.',
      'ينبّه التطبيق طفلكم مسبقًا إلى أن الوقت يوشك على الانتهاء.',
      '«\u200e+15 د»: إضافة وقت لليوم بضغطة واحدة من هاتفكم.',
      'لمبادلة تشيليكي بالدقائق حد: {swapWeekday} دقيقة على الأكثر في اليوم العادي و{swapWeekend} دقيقة في يوم العطلة. ويمكنكم تحديد وقت أقل.',
      '«التحقق من إغلاق التطبيقات في دقيقة»: يعرض Android شاشة الإغلاق 10 ثوانٍ، ويجيب iPhone إن كان الوصول مفعّلًا وإن كانت التطبيقات مختارة.',
      'إذا أُوقفت حماية Chill Move على هاتف طفلكم، يصلكم إشعار.',
      'إعدادات الكبار على هاتف طفلكم محمية برمز PIN.',
    ]],
    parent: ['ما يخص الوالدين', [
      'يُربط هاتف طفلكم برمز QR، ولا حاجة إلى بريد إلكتروني أو كلمة مرور لطفلكم. وإذا لم تكونوا بجانبه، يكفي رابط أو رمز.',
      'المهام المنزلية: مهام تكتبونها أو مهام جاهزة، مثل ترتيب السرير. ولا تصل تشيليكي إلا بعد أن تقولوا «نعم».',
      '«تحدي الأسبوع»: تجمع العائلة معًا أيام الحركة، ثم تنفّذ ما وعدت به.',
      'يصلكم يوم الأحد ملخص قصير للأسبوع.',
    ]],
    v1011: {
      morning: ['روتين الصباح', [
        'أولًا ترتيب السرير، ثم كوب ماء دافئ قليلًا، ثم تنظيف الأسنان دقيقتين، ثم تمارين خفيفة.',
        'أنتم تفعّلونه، ولأيام الأسبوع وقت ولأيام العطلة وقت آخر. ويمكنكم إيقاف خطوة السرير.',
        'تشيليكي السرير والماء والأسنان تأتي بعد موافقتكم. وعندما يسجّل طفلكم ما أنجزه يصلكم إشعار.',
        'يمكن كسب ما يصل إلى 13 تشيليكي في الصباح. ومن دون Family تُحسب التمارين مهمة اليوم الوحيدة التي تضيف تشيليكي.',
      ]],
      pushups: 'تمرين الضغط بثلاث طرق: العادي، أو النهوض من الأرض، أو من الركبتين. والطرق الثلاث كلها تُحتسب.',
      visit: 'يمكنكم الدخول باسم طفلكم لمدة 10 دقائق ورؤية التطبيق كما يراه.',
    },
    familyH: 'ماذا تضيف خطة Family',
    family: [
      'طفل ثانٍ وشخص بالغ ثانٍ: الوالد الآخر أو أحد الجدين أو المربية',
      'مكافآت بلا حدود، والتوفير لمكافأة، ومصروف الجيب مقابل تشيليكي (أنتم تسلّمون النقود)',
      'تشيليكي ونموّ البطل، لا من أول مهمة في اليوم فقط',
      'متجر البطل والهدايا لأخ أو أخت',
      'أهداف العائلة واحدًا تلو الآخر',
      'تقرير كامل: أسبوعًا بعد أسبوع',
    ],
    life: ['«حياة الكبار»', '«حياة الكبار» (من الإصدار 1.0.10)'],
    age: ['من أي عمر؟', 'من عمر 4 سنوات، ويناسب المراهقين أيضًا. يقترح التطبيق التمارين والوقت الأساسي حسب العمر.'],
    langs: ['ما لغات التطبيق والصوت؟',
      'الأوكرانية والإنجليزية والألمانية والفرنسية. والعربية متوفرة الآن على Android، وتصل إلى iPhone مع الإصدار 1.0.11، وحتى ذلك الحين يُفتح التطبيق عليه عادةً بالإنجليزية. ويمكنكم اختيار لغة أخرى في الإعدادات.',
      'الأوكرانية والإنجليزية والألمانية والفرنسية والعربية. يُفتح التطبيق بلغة الهاتف، ويمكنكم اختيار لغة أخرى في الإعدادات.'],
  },
  ru: {
    h: 'Все возможности по темам',
    lead: 'Нажмите на тему, чтобы раскрыть её.',
    coins: ['Чилики: запас, урожай, свой выбор', [
      'Сколько чиликов приходит каждую неделю, решаете вы. В 4–6 лет сначала {small}.',
      'На сбор урожая есть {harvestDays} дня, потом он пропадает. Собранные чилики не сгорают, если вы сами не включите сгорание в правилах.',
      'Заработать можно до {earnCap} чиликов в неделю, в 4–6 лет до {earnCapSmall}.',
      '«Копить на это»: ребёнок выбирает награду и видит, сколько ещё осталось.',
    ]],
    move: ['Движение: упражнения, панда, голос', [
      '{ex} упражнений по возрасту: {ex4} с 4 лет, ещё {ex7} с 7 лет и {ex10} с 10 лет.',
      'Панда показывает движение, голос объясняет его, считает вслух, поправляет и хвалит.',
      'Миссия дня — это три упражнения на несколько минут. Неудобное можно заменить.',
      'Счёт подстраивается под возраст и размах ребёнка. Ошибки всё же бывают.',
      'Упражнения на одну сторону делают и на левую, и на правую. Любое упражнение можно поставить на паузу.',
      'В своей тренировке вы сами выбираете упражнения и число повторов.',
      'Если вы включите шаги, прогулка тоже приносит чилики.',
    ]],
    hero: ['Герой, который растёт вместе с ребёнком', [
      'Герой вылупляется из яйца, ребёнок даёт ему имя. Он растёт от движения, а за пропуски ничего не теряет.',
      'Письма и короткие истории от героя, наклейки и сезоны.',
      'Шапки, плащи, питомцев и фоны для героя ребёнок берёт за чилики.',
      'Виджет на экране телефона: герой показывает, сколько времени осталось сегодня.',
    ]],
    screen: ['Экранное время', [
      '«Ночь» и «Школа» закрывают выбранные приложения в заданные часы, даже если время осталось. Звонки и будильник работают.',
      'Приложение заранее предупреждает ребёнка, что время заканчивается.',
      '«+15 мин»: добавить время на сегодня одной кнопкой со своего телефона.',
      'У обмена чиликов на минуты есть предел: не больше {swapWeekday} минут в будний день и {swapWeekend} в выходной. Можно поставить меньше.',
      '«Проверить блокировку за минуту»: Android на 10 секунд покажет экран блокировки, iPhone ответит, есть ли доступ и выбраны ли приложения.',
      'Если на телефоне ребёнка выключат защиту Chill Move, вам придёт уведомление.',
      'Настройки для взрослых на телефоне ребёнка закрыты PIN-кодом.',
    ]],
    parent: ['Что есть у родителя', [
      'Телефон ребёнка подключается QR-кодом, почта и пароль ребёнку не нужны. Если вы не рядом, подойдёт ссылка или код.',
      'Задания: свои или готовые, например заправить кровать. Чилики приходят только после вашего «да».',
      '«Квест недели»: семья вместе набирает дни с движением и делает то, что пообещала.',
      'В воскресенье приходит короткий итог недели.',
    ]],
    v1011: {
      morning: ['Утренняя рутина', [
        'Сначала застелить кровать, потом стакан чуть тёплой воды, зубы 2 минуты и лёгкая зарядка.',
        'Включаете вы, время для будней и выходных своё. Шаг с кроватью можно выключить.',
        'За кровать, воду и зубы чилики приходят после вашего «да». Когда ребёнок отметит сделанное, вам придёт уведомление.',
        'За утро можно получить до 13 чиликов. Без Family зарядка занимает ту одну миссию дня, которая их приносит.',
      ]],
      pushups: 'Отжимания тремя способами: обычные, подъём из положения лёжа или с колен. Засчитываются все три.',
      visit: 'Можно на 10 минут войти как ребёнок и увидеть приложение его глазами.',
    },
    familyH: 'Что входит в Family',
    family: [
      'Второй ребёнок и второй взрослый: другой родитель, бабушка или няня',
      'Награды без ограничений, копилка на награду и карманные деньги за чилики (деньги отдаёте вы)',
      'Чилики и рост героя не только за первую миссию дня',
      'Магазин героя и подарки брату или сестре',
      'Цели семьи одна за другой',
      'Полный отчёт: неделя за неделей',
    ],
    life: ['«Взрослая жизнь»', '«Взрослая жизнь» (с версии 1.0.10)'],
    age: ['С какого возраста?', 'С 4 лет, подходит и подросткам. Упражнения и основное время приложение предлагает по возрасту.'],
    langs: ['На каких языках приложение и голос?',
      'На украинском, английском, немецком и французском. Приложение открывается на языке телефона, другой можно выбрать в настройках.',
      'На украинском, английском, немецком, французском и арабском. Приложение открывается на языке телефона, другой можно выбрать в настройках.'],
  },
};

const of = (lang) => FULL[lang] || FULL.en;
// A line whose number is not known is left out (for a few minutes after a release a browser may still hold an
// older js/quiz.js): never a hole in a sentence.
const known = (s) => (s.match(/\{\w+\}/g) || []).every((p) => NUMBERS[p.slice(1, -1)] != null);

// The topics in the order of the page; what 1.0.11 brings only with its switch, the morning first.
export function topics(lang, v1011 = FEATURES.v1011) {
  const { coins, move, hero, screen, parent, v1011: V } = of(lang);
  if (!v1011) return [coins, move, hero, screen, parent];
  return [V.morning, coins, [move[0], [...move[1], V.pushups]], hero, screen, [parent[0], [...parent[1], V.visit]]];
}

// What Family adds. «Grown-up life» names its version until both stores have it (FEATURES.lifeInFamily).
export function familyList(lang, lifeInFamily = FEATURES.lifeInFamily) {
  const F = of(lang);
  return { h: F.familyH, list: [...F.family, F.life[lifeInFamily ? 0 : 1]] };
}

// The two questions of the home page: the first opens the list, the second closes the general ones.
export function questions(lang, v1011 = FEATURES.v1011) {
  const { age, langs } = of(lang);
  return { age: { q: age[0], a: age[1] }, langs: { q: langs[0], a: langs[v1011 ? 2 : 1] } };
}

export const CSS = `
.fl-list{list-style:none;margin:0;padding:0 18px 18px}
.fl-list li{display:flex;gap:10px;align-items:flex-start;margin-top:10px;color:var(--cm-body);font-size:15px;line-height:1.4;text-wrap:pretty}
.fl-list li:first-child{margin-top:0}
.fl-list li span{flex:none;width:18px;height:18px;margin-top:1px;color:var(--cm-green)}
.fl-list svg{width:18px;height:18px}`;

// The block: a heading and the topics, each folded, looking like the questions below (.faqs .faq).
export function fullBlock({ el, rv, svg, fmt, lang, v1011 }) {
  const F = of(lang);
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
  return el('section', { cls: 'sec faqs', id: 'full' },
    rv(el('h2', {}, F.h)),
    rv(el('p', { cls: 'lead' }, F.lead)),
    topics(lang, v1011).map(([title, lines]) => rv(el('details', { cls: 'faq' }, el('summary', {}, title),
      el('ul', { cls: 'fl-list' }, lines.filter(known).map((s) => el('li', {}, svg('check', 'span'), el('div', {}, fmt(s, NUMBERS)))))))));
}
