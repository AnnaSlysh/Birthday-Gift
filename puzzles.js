/* =========================================================
   MINI-PUZZLES & PROCEDURAL RETRO SFX (puzzles.js)
   Handles all 3 Matrix puzzles + Web Audio sound cues.
   ========================================================= */

const SoundFX = (() => {
  let audioCtx = null;

  function playTone(freq, type = 'sine', duration = 0.12, gainVal = 0.08) {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      // Ignore if browser blocks audio before gesture
    }
  }

  return {
    blip: () => playTone(620, 'square', 0.08, 0.05),
    success: () => {
      playTone(523.25, 'triangle', 0.12, 0.09);
      setTimeout(() => playTone(659.25, 'triangle', 0.12, 0.09), 110);
      setTimeout(() => playTone(783.99, 'triangle', 0.22, 0.1), 220);
    },
    error: () => playTone(160, 'sawtooth', 0.2, 0.07)
  };
})();

const Puzzles = (() => {
  /* -------------------------------------------------------
     PUZZLE 1: Catch the White Rabbit (3 taps)
     ------------------------------------------------------- */
  function initPuzzle1(onSolved) {
    const arena = document.getElementById('rabbit-arena');
    const target = document.getElementById('target-rabbit');
    const counter = document.getElementById('p1-counter');
    const feedback = document.getElementById('p1-feedback');

    let catches = 0;
    const goal = 3;
    let dodgeInterval = null;

    function moveTarget() {
      const padding = 36;
      const maxX = Math.max(padding, arena.clientWidth - padding);
      const maxY = Math.max(padding, arena.clientHeight - padding);
      const nextX = Math.max(padding, Math.floor(Math.random() * maxX));
      const nextY = Math.max(padding, Math.floor(Math.random() * maxY));

      target.style.left = `${nextX}px`;
      target.style.top = `${nextY}px`;
    }

    function reset() {
      catches = 0;
      counter.textContent = `0 / ${goal}`;
      feedback.textContent = 'Tap the white rabbit before it jumps!';
      moveTarget();
      clearInterval(dodgeInterval);
      dodgeInterval = setInterval(moveTarget, 1350);
    }

    target.onclick = () => {
      catches++;
      SoundFX.blip();
      counter.textContent = `${catches} / ${goal}`;

      if (catches < goal) {
        feedback.textContent = `Signal locked (${catches}/${goal})! Keep chasing...`;
        if (typeof WhiteRabbit !== 'undefined' && WhiteRabbit.say) {
          WhiteRabbit.say('Too quick! Catch me again!');
        }
        moveTarget();
      } else {
        clearInterval(dodgeInterval);
        SoundFX.success();
        feedback.textContent = 'TRACE COMPLETE! Opening next node...';
        if (typeof WhiteRabbit !== 'undefined' && WhiteRabbit.say) {
          WhiteRabbit.say('You caught me! Next gate unlocked.');
        }
        setTimeout(() => onSolved(), 950);
      }
    };

    return { reset };
  }

  /* -------------------------------------------------------
     PUZZLE 2: Binary Key Alignment (1 - 0 - 1)
     ------------------------------------------------------- */
  function initPuzzle2(onSolved) {
    const targetCode = [1, 0, 1];
    let current = [0, 1, 0];
    let solved = false;

    const dials = [
      document.getElementById('dial-0'),
      document.getElementById('dial-1'),
      document.getElementById('dial-2')
    ];
    const status = document.getElementById('p2-status');
    const feedback = document.getElementById('p2-feedback');

    function render() {
      dials.forEach((btn, idx) => {
        btn.textContent = current[idx];
        if (current[idx] === targetCode[idx]) {
          btn.classList.add('matched');
        } else {
          btn.classList.remove('matched');
        }
      });
    }

    function reset() {
      solved = false;
      current = [0, 1, 0];
      status.textContent = 'LOCKED';
      feedback.textContent = 'Tap each bit to match 1 • 0 • 1';
      render();
    }

    dials.forEach((btn, idx) => {
      btn.onclick = () => {
        if (solved) return;
        current[idx] = current[idx] === 0 ? 1 : 0;
        SoundFX.blip();
        render();

        const isMatch = current.every((val, i) => val === targetCode[i]);
        if (isMatch) {
          solved = true;
          status.textContent = 'SYNCED';
          SoundFX.success();
          feedback.textContent = 'CIPHER MATCHED! Decrypting final layer...';
          if (typeof WhiteRabbit !== 'undefined' && WhiteRabbit.say) {
            WhiteRabbit.say('Binary sequence verified!');
          }
          setTimeout(() => onSolved(), 950);
        }
      };
    });

    return { reset };
  }

  /* -------------------------------------------------------
     PUZZLE 3: The Red Pill vs Blue Pill Choice
     ------------------------------------------------------- */
  function initPuzzle3(onSolved) {
    const blueBtn = document.getElementById('blue-pill-btn');
    const redBtn = document.getElementById('red-pill-btn');
    const feedback = document.getElementById('p3-feedback');
    let blueAttempts = 0;

    function reset() {
      blueAttempts = 0;
      blueBtn.classList.remove('selected');
      redBtn.classList.remove('selected');
      blueBtn.style.opacity = '1';
      blueBtn.style.transform = '';
      redBtn.style.transform = '';
      feedback.textContent = 'Choose wisely, Mom...';
    }

    blueBtn.onclick = () => {
      blueAttempts++;
      redBtn.classList.remove('selected');
      blueBtn.classList.add('selected');
      SoundFX.error();
      blueBtn.classList.remove('shake');
      void blueBtn.offsetWidth;
      blueBtn.classList.add('shake');

      if (blueAttempts === 1) {
        feedback.textContent = 'Nice try! You did not scan a QR code just to go back to sleep.';
        if (typeof WhiteRabbit !== 'undefined' && WhiteRabbit.say) {
          WhiteRabbit.say('Not that one! Take the red pill!');
        }
      } else {
        feedback.textContent = 'Blue pill selected—still locked! Truth awaits on the red pill.';
      }
    };

    redBtn.onclick = () => {
      blueBtn.classList.remove('selected');
      redBtn.classList.add('selected');
      SoundFX.success();
      feedback.textContent = 'WELCOME TO WONDERLAND. DECRYPTING GIFT...';
      if (typeof WhiteRabbit !== 'undefined' && WhiteRabbit.say) {
        WhiteRabbit.say('Happy Birthday! Here is your gift.');
      }
      setTimeout(() => onSolved(), 900);
    };

    return { reset };
  }

  return { initPuzzle1, initPuzzle2, initPuzzle3 };
})();