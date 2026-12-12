// jsdom не знает AnimationEvent, из-за этого React слушает события анимации
// под префиксными именами. Файл должен выполняться раньше, чем загрузится React.
if (!("AnimationEvent" in window)) {
  Object.defineProperty(window, "AnimationEvent", {
    value: class AnimationEvent extends Event {},
  });
}
