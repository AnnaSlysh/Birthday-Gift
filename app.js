/* =========================================================
   MAIN APPLICATION ORCHESTRATOR (app.js)
   Connects matrix.js, rabbit.js, and puzzles.js together.
   ========================================================= */

(() => {
  let initialized = false;

  document.addEventListener('DOMContentLoaded', () => {
    if (initialized) return;
    initialized = true;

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

      if (index === 1) {
        p1.reset();
      } else if (index === 2) {
        p2.reset();
      } else if (index === 3) {
        p3.reset();
      }
    }

    let introRunId = 0;

    function typeLine(elementId, text, runId, speed = 38) {
      return new Promise((resolve) => {
        const el = document.getElementById(elementId);
        if (!el || runId !== introRunId) return resolve();

        let idx = 1;
        el.textContent = text.slice(0, idx);

        if (idx >= text.length) {
          return resolve();
        }

        const timer = setInterval(() => {
          if (runId !== introRunId) {
            clearInterval(timer);
            resolve();
            return;
          }
          idx++;
          el.textContent = text.slice(0, idx);
          if (idx >= text.length) {
            clearInterval(timer);
            resolve();
          }
        }, speed);
      });
    }

    async function runIntroSequence() {
      introRunId++;
      const currentRun = introRunId;

      ['intro-line-1', 'intro-line-2', 'intro-line-3', 'intro-line-4'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = '';
      });

      const actions = document.getElementById('intro-actions');
      actions.classList.add('hidden');

      await typeLine('intro-line-1', 'Wake up, Mom...', currentRun);
      if (currentRun !== introRunId) return;
      await typeLine('intro-line-2', 'The Matrix has a birthday message for you.', currentRun);
      if (currentRun !== introRunId) return;
      await typeLine('intro-line-3', 'Solve 3 security nodes to unlock your gift.', currentRun);
      if (currentRun !== introRunId) return;
      await typeLine('intro-line-4', 'Follow the white rabbit.', currentRun);
      if (currentRun !== introRunId) return;

      actions.classList.remove('hidden');
    }

    document.getElementById('btn-start').addEventListener('click', () => {
      SoundFX.blip();
      goToStage(1);
    });

    runIntroSequence();
  });
})();