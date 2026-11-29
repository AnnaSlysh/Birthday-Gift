/* =========================================================
   MAIN APPLICATION ORCHESTRATOR (app.js)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  try {
    if (typeof MatrixRain !== 'undefined' && MatrixRain.init) {
      MatrixRain.init();
    }
    if (typeof WhiteRabbit !== 'undefined' && WhiteRabbit.init) {
      WhiteRabbit.init();
    }
  } catch (err) {
    console.error('Background init error:', err);
  }

  const stages = [
    document.getElementById('stage-0'),
    document.getElementById('stage-1'),
    document.getElementById('stage-2'),
    document.getElementById('stage-3'),
    document.getElementById('stage-4')
  ];
  const pills = document.querySelectorAll('.step-pill');
  const hudText = document.getElementById('hud-text');

  const hudLabels = [
    'SIGNAL: INCOMING',
    'NODE 01: RABBIT TRACE',
    'NODE 02: BINARY SYNC',
    'NODE 03: THE CHOICE',
    'ACCESS GRANTED // GIFT'
  ];

  function goToStage(index) {
    stages.forEach((sec, i) => {
      if (sec) sec.classList.toggle('active', i === index);
    });

    pills.forEach((pill, i) => {
      pill.classList.remove('active', 'done');
      if (i < index) pill.classList.add('done');
      if (i === index) pill.classList.add('active');
    });

    if (hudText) {
      hudText.textContent = hudLabels[index] || 'MATRIX ONLINE';
    }

    if (typeof MatrixRain !== 'undefined' && MatrixRain.triggerSurge) {
      MatrixRain.triggerSurge(1100);
    }

    if (index === 1 && p1 && p1.reset) p1.reset();
    if (index === 2 && p2 && p2.reset) p2.reset();
    if (index === 3 && p3 && p3.reset) p3.reset();
  }

  let p1 = null;
  let p2 = null;
  let p3 = null;

  try {
    p1 = Puzzles.initPuzzle1(() => goToStage(2));
    p2 = Puzzles.initPuzzle2(() => goToStage(3));
    p3 = Puzzles.initPuzzle3(() => goToStage(4));
  } catch (err) {
    console.error('Puzzles init error:', err);
  }

  const lines = [
    { id: 'intro-line-1', text: 'Wake up, Mom...' },
    { id: 'intro-line-2', text: 'The Matrix has a birthday message for you.' },
    { id: 'intro-line-3', text: 'Solve 3 security nodes to unlock your gift.' },
    { id: 'intro-line-4', text: 'Follow the white rabbit.' }
  ];

  // Show text immediately so the card is never empty, then animate
  lines.forEach((item) => {
    const el = document.getElementById(item.id);
    if (el) el.textContent = item.text;
  });

  const actions = document.getElementById('intro-actions');
  if (actions) actions.classList.remove('hidden');

  const startBtn = document.getElementById('btn-start');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      if (typeof SoundFX !== 'undefined' && SoundFX.blip) {
        SoundFX.blip();
      }
      goToStage(1);
    });
  }
});