// The home page's own lines in Russian that it had before 17.12.2026 and still uses; the first screen and the
// new blocks are in js/home-new.js.
// Owner 17.12.2026: as in the app, Russian is in no list; a device set to Russian gets it by itself.
const days = (d) => (d % 10 === 1 && d % 100 !== 11 ? 'день' : [2, 3, 4].includes(d % 10) && ![12, 13, 14].includes(d % 100) ? 'дня' : 'дней');

export default {
  navCta: 'Пройти квиз',
  cta: 'Пройти квиз', time: '2 мин',
  soon: 'Скоро в App Store и Google Play',
  play: 'Загрузить в Google Play', soonIos: 'App Store — скоро', pricing: 'Цены', refund: 'Возврат средств',
  install: 'Установить бесплатно', lang: 'RU',
  freeH: 'Бесплатно, без срока', freeList: ['Блокировка выбранных приложений и основное время на каждый день недели', 'Один ребёнок, запас на неделю и 1 настоящая награда', 'Первая неделя — всё. Дальше движение так же не ограничено, а чилики приносит {perDayFree} миссия в день'],
  devQ: 'На каких телефонах работает?', devA: 'Android: уже в Google Play. iPhone: скоро в App Store, нужна iOS {v} или новее.',
  priceH: 'Начните бесплатно', perYear: 'На год', perMonth: 'На месяц', perCommit: '12 месяцев с оплатой помесячно (iPhone)',
  aYear: '{year} в год', aMonth: '{month} в месяц', trial: (d) => `${d} ${days(d)} бесплатно`,
  withCode: (d) => `${d} ${days(d)} бесплатно после квиза`, pick: 'Нажмите на план, чтобы узнать, как получить больше бесплатных дней', codeH: 'Пройдите квиз и получите код на {d} бесплатных дней', copy: 'Скопировать', copied: 'Скопировано', redeemIos: 'Активировать в App Store', redeemPlay: 'Активировать в Google Play', codeNote: 'Активируйте код до оформления подписки. Без кода: {t}.', noCode: 'Для этого плана кода нет: {t}.',
  sees: 'Что видит Chill Move',
  seesText: 'Какие приложения открыты и сколько времени. На Android Chill Move сверяет ещё и адрес сайта в браузере, чтобы закрыть сайт выбранного приложения (например, youtube.com для YouTube). Адрес остаётся на телефоне: он не сохраняется и не передаётся.',
  nos: ['Без геолокации', 'Без переписки', 'Без истории браузера'],
  principles: 'Наши принципы и приватность семьи',
  endH: 'Начните с короткого квиза', endH2: 'Готовы попробовать?', endSub2: 'Установите приложение или сначала пройдите короткий квиз и получите план на первую неделю.',
  endSub: 'Пара минут, и у вас план на первую неделю.',
  longQuiz: 'Подробный тест',
  contact: 'Вопросы',
};
