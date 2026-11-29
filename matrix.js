/* =========================================================
   BINARY MATRIX RAIN ENGINE (matrix.js)
   Renders pure 0s and 1s falling across the screen.
   ========================================================= */

const MatrixRain = (() => {
  const canvas = document.getElementById('matrix-rain');
  const ctx = canvas.getContext('2d');

  // Strictly 0 and 1 as requested
  const binaryChars = ['0', '1'];
  const fontSize = 16;
  let columns = 0;
  let drops = [];
  let boostSpeed = false;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array.from({ length: columns }, () =>
      Math.floor(Math.random() * -40)
    );
  }

  function draw() {
    // Translucent trail fade
    ctx.fillStyle = 'rgba(2, 8, 4, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `bold ${fontSize}px "Courier New", monospace`;

    for (let i = 0; i < drops.length; i++) {
      const bit = binaryChars[Math.floor(Math.random() * binaryChars.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      // Occasional bright white-green leading bit
      if (Math.random() > 0.94) {
        ctx.fillStyle = '#c8ffd4';
      } else {
        ctx.fillStyle = '#00ff41';
      }

      ctx.fillText(bit, x, y);

      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }

      drops[i] += boostSpeed ? 1.8 : 1;
    }
  }

  function triggerSurge(durationMs = 1500) {
    boostSpeed = true;
    setTimeout(() => {
      boostSpeed = false;
    }, durationMs);
  }

  function init() {
    resize();
    window.addEventListener('resize', resize);
    setInterval(draw, 42);
  }

  return { init, triggerSurge };
})();
