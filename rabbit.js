/* =========================================================
   WHITE RABBIT COMPANION CONTROLLER (rabbit.js)
   Controls the hopping rabbit guide & speech bubbles.
   ========================================================= */

const WhiteRabbit = (() => {
  const actor = document.getElementById('white-rabbit');
  const speech = document.getElementById('rabbit-speech');
  let speechTimer = null;

  function say(message, duration = 3200) {
    if (!speech) return;
    speech.textContent = message;
    speech.classList.add('visible');
    hop();

    clearTimeout(speechTimer);
    speechTimer = setTimeout(() => {
      speech.classList.remove('visible');
    }, duration);
  }

  function hop() {
    if (!actor) return;
    actor.classList.remove('hop');
    // Force reflow to restart CSS animation cleanly
    void actor.offsetWidth;
    actor.classList.add('hop');
  }

  function moveToCorner(position) {
    if (!actor) return;
    const maxX = Math.max(20, window.innerWidth - 110);

    switch (position) {
      case 'left':
        actor.style.transform = 'translateX(0px) scaleX(1)';
        break;
      case 'center':
        actor.style.transform = `translateX(${Math.floor(maxX * 0.45)}px) scaleX(1)`;
        break;
      case 'right':
        actor.style.transform = `translateX(${maxX}px) scaleX(-1)`;
        break;
      default:
        actor.style.transform = 'translateX(0px)';
    }
    hop();
  }

  function init() {
    // Periodic subtle idle hop so the rabbit feels alive
    setInterval(() => {
      if (Math.random() > 0.45) {
        hop();
      }
    }, 3800);
  }

  return { init, say, hop, moveToCorner };
})();
