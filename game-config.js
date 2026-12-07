// Глобальные настройки игры. Значения из меню сохраняются в localStorage.
window.GLUBINA_GAME_CONFIG = {
  defaults: {
    contrast: 1.0,       // 0.65..1.55
    descentSpeed: 6.2,   // метров в секунду, 2.5..12
    masterVolume: 0.7,   // 0..1
    voiceVolume: 1.0,    // 0..1
    mouseSensitivity: 1.0
  },
  limits: {
    contrast: [0.65, 1.55, 0.05],
    descentSpeed: [2.5, 12, 0.1],
    masterVolume: [0, 1, 0.01],
    voiceVolume: [0, 1, 0.01],
    mouseSensitivity: [0.35, 2, 0.05]
  }
};
