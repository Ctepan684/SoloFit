/* SoloFit — совместимость со старым index.html.
   Основной скрипт при запуске вызывает SOLOFIT_WORKOUTS.todayId(), getDay() и toPlan().
   Сами программы тренировок теперь лежат в programs.js, а этот файл нужен, только чтобы запуск не падал. */
(function () {
  "use strict";
  var DAY = { title: "Тренировка", exercises: [] };
  window.SOLOFIT_WORKOUTS = {
    program: { order: ["main"], days: { main: DAY } },
    todayId: function () { return "main"; },
    getDay: function () { return DAY; },
    toPlan: function () { return []; }
  };
})();
