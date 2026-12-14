// Feed frame intervals, never simulated time. Rounding to 5 % steps and
// asymmetric windows keep the render target from being reallocated each frame.
export function resolutionController() {
  let percent = 100,
    ceiling = 100,
    goal = 0,
    seconds = 0,
    frames = 0,
    stable = 0;
  function sample(interval, settings, driving) {
    const cap = Math.min(100, Math.max(55, Math.round((Number(settings.renderScale) || 1) * 100)));
    const requested = Number(settings.adaptiveFps);
    const target =
      settings.cinematic && settings.quality !== 'low' && [30, 60, 120, 144].includes(requested)
        ? requested
        : 0;
    if (ceiling !== cap || goal !== target) {
      ceiling = percent = cap;
      goal = target;
      seconds = frames = stable = 0;
    }
    if (!driving || !goal || interval <= 0 || interval > 0.25 || !Number.isFinite(interval)) {
      seconds = frames = stable = 0;
      return (driving ? percent : ceiling) / 100;
    }
    seconds += interval;
    frames++;
    if (seconds >= 1) {
      const rate = frames / seconds;
      if (rate < goal * 0.91) {
        percent = Math.max(55, percent - (rate < goal * 0.7 ? 10 : 5));
        stable = 0;
      } else if (rate >= goal * 0.985) {
        if (++stable >= 4) {
          percent = Math.min(ceiling, percent + 5);
          stable = 0;
        }
      } else stable = 0;
      seconds = frames = 0;
    }
    return percent / 100;
  }
  return { sample };
}
