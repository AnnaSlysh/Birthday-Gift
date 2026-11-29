/* =========================================================
   MAIN APPLICATION ORCHESTRATOR (app.js)
   Connects matrix.js, rabbit.js, and puzzles.js together.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Start binary rain & white rabbit companion
  MatrixRain.init();
  WhiteRabbit.init();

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

  // Initialize the 3 puzzles
  const p1 = Puzzles.initPuzzle1(() => goToStage(2));
  const p2 = Puzzles.initPuzzle2(() => goToStage(3));
  const p3 = Puzzles.initPuzzle3(() => goToStage(4));

  function goToStage(index) {
    stages.forEach((sec, i) => {
      sec.classList.toggle('active', i === index);
    });

    pills.forEach((pill, i) => {
      pill.classList.remove('active', 'done');
      if (i < index) pill.classList.add('done');
      if (i === index) pill.classList.add('active');
    });

    hudText.textContent = hudLabels[index] || 'MATRIX ONLINE';
    MatrixRain.triggerSurge(1100);

    // Move & prompt the White Rabbit per stage
    if (index === 1) {
      WhiteRabbit.moveToCorner('right');
      WhiteRabbit.say('Catch me if you can!');
      p1.reset();
    } else if (index === 2) {
      WhiteRabbit.moveToCorner('left');
      WhiteRabbit.say('Align the 1s and 0s!');
      p2.reset();
    } else if (index === 3) {
      WhiteRabbit.moveToCorner('center');
      WhiteRabbit.say('Red pill or blue pill?');
      p3.reset();
    } else if (index === 4) {
      WhiteRabbit.moveToCorner('right');
      WhiteRabbit.say('Happy Birthday, Mom! ♥', 5000);
    }
  }

  // Typewriter Intro Sequence
  function typeLine(elementId, text, speed = 38) {
    return new Promise((resolve) => {
      const el = document.getElementById(elementId);
      el.textContent = '';
      let idx = 0;
      const timer = setInterval(() => {
        el.textContent += text.charAt(idx);
        idx++;
        if (idx >= text.length) {
          clearInterval(timer);
          resolve();
        }
      }, speed);
    });
  }

  async function runIntroSequence() {
    const actions = document.getElementById('intro-actions');
    actions.classList.add('hidden');
    WhiteRabbit.moveToCorner('left');

    await typeLine('intro-line-1', 'Wake up, Mom...');
    await typeLine('intro-line-2', 'The Matrix has a birthday message for you.');
    await typeLine('intro-line-3', 'Solve 3 security nodes to unlock your gift.');
    await typeLine('intro-line-4', 'Follow the white rabbit.');

    WhiteRabbit.say('Tap the button to begin!', 4000);
    actions.classList.remove('hidden');
  }

  // Button Events
  document.getElementById('btn-start').addEventListener('click', () => {
    SoundFX.blip();
    goToStage(1);
  });

  document.getElementById('btn-replay').addEventListener('click', () => {
    SoundFX.blip();
    goToStage(0);
    runIntroSequence();
  });

  // Launch intro
  runIntroSequence();
});
