// Настройка озвучки и времени реплик.
// audio: путь к mp3/ogg/wav. Оставьте пустую строку, если записи пока нет.
// minDuration: минимальное время показа в секундах.
// lockUntilAudioEnds: true запрещает пропуск до завершения аудиофайла.
window.GLUBINA_DIALOGUES = {
  intro: [
    { id:'intro_01', speaker:'Мерак', text:'Связь проверена. До «Тихого» пятьсот двадцать метров. Спуск автоматический — управляй только уклонением.', audio:'audio/dialogue/intro_01.mp3', minDuration:6.5, lockUntilAudioEnds:true },
    { id:'intro_02', speaker:'Мерак', text:'У костюма один импульсный контур. Свет остановит то, что приблизится, но каждый импульс съедает заряд.', audio:'audio/dialogue/intro_02.mp3', minDuration:6.5, lockUntilAudioEnds:true },
    { id:'intro_03', speaker:'НЕИЗВЕСТНЫЙ КАНАЛ', text:'Пятый... если он назовёт тебя по имени — не отвечай. Мы тоже думали, что Мерак наверху.', audio:'audio/dialogue/intro_03.mp3', minDuration:7, lockUntilAudioEnds:true }
  ],
  lamp0: [
    { id:'lamp0_01', speaker:'Мерак', text:'Ты увидишь костюмы прежних экспедиций. Это просто течения. Они не могут двигаться сами.', audio:'audio/dialogue/lamp0_01.mp3', minDuration:6, lockUntilAudioEnds:true },
    { id:'lamp0_02', speaker:'ЭКИПАЖ 02', text:'Ложь. Мы движемся, когда ты отводишь взгляд. Свет задерживает нас. Ненадолго.', audio:'audio/dialogue/lamp0_02.mp3', minDuration:6, lockUntilAudioEnds:true }
  ],
  lamp1: [
    { id:'lamp1_01', speaker:'Мерак', text:'Отключи неизвестный канал. «Тихий» уже видит твой свет. Осталось совсем немного.', audio:'audio/dialogue/lamp1_01.mp3', minDuration:6, lockUntilAudioEnds:true },
    { id:'lamp1_02', speaker:'ЭКИПАЖ 04', text:'Маяк не сломан. Он зовёт нового смотрителя. Четыре огня на шлемах — четыре попытки уйти.', audio:'audio/dialogue/lamp1_02.mp3', minDuration:7, lockUntilAudioEnds:true }
  ],
  end: [
    { id:'end_01', speaker:'???', text:'Ты дотащил свет до самого дна. Этого я не ждал.', audio:'audio/dialogue/end_01.mp3', minDuration:4.5, lockUntilAudioEnds:true },
    { id:'end_02', speaker:'???', text:'Я — то, что ждёт внизу. Ты думал, свет нужен, чтобы видеть.', audio:'audio/dialogue/end_02.mp3', minDuration:5.5, lockUntilAudioEnds:true },
    { id:'end_03', speaker:'???', text:'Маяк светит, чтобы ПИТАТЬСЯ. Каждое возвращение кормило меня.', audio:'audio/dialogue/end_03.mp3', minDuration:5.5, lockUntilAudioEnds:true },
    { id:'end_04', speaker:'???', text:'Теперь выбор у тебя.', audio:'audio/dialogue/end_04.mp3', minDuration:3.5, lockUntilAudioEnds:true }
  ]
};
