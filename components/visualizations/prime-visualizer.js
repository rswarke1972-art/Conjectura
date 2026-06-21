// ==========================================================================
// CONJECTURA — PRIME NUMBER VISUALIZER LAB
// ==========================================================================

window.visualizerRegistry['prime-visualizer'] = (function() {
  let containerRef = null;
  let animInterval = null;
  
  // Sieve State
  let maxNumber = 100;
  let numbers = []; // Array of { value, state: 'unmarked' | 'prime' | 'composite' | 'checking' }
  let currentPrime = 2;
  let checkMultiplier = 2;
  let isAutoPlaying = false;
  let playSpeed = 200; // ms
  
  function init(container) {
    containerRef = container;
    container.innerHTML = `
      <div class="vis-container">
        <!-- Canvas/Grid Area -->
        <div class="vis-canvas-area" style="flex-direction:column; padding:20px; overflow-y:auto; background:var(--bg-secondary);">
          <div style="width:100%; max-width:600px; margin-bottom:20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span style="font-size:0.9rem; color:var(--text-secondary); font-weight:bold;">Sieve of Eratosthenes (1 - 100)</span>
              <span id="sieve-status" style="font-size:0.9rem; color:var(--cyan); font-weight:bold;">Current Prime: 2</span>
            </div>
            <!-- Numbers Grid -->
            <div id="prime-grid" style="display:grid; grid-template-columns:repeat(10, 1fr); gap:6px;">
              <!-- Populated dynamically -->
            </div>
          </div>
          
          <!-- Pi(x) Distribution Graph -->
          <div style="width:100%; max-width:600px;">
            <span style="font-size:0.85rem; color:var(--text-secondary); font-weight:bold; display:block; margin-bottom:8px;">Prime Counting Function $\\pi(x)$ vs $x / \\ln(x)$</span>
            <canvas id="prime-graph-canvas" width="560" height="150" style="background:#000; border:1px solid var(--glass-border); border-radius:8px; width:100%; max-height:150px;"></canvas>
          </div>
        </div>

        <!-- Sidebar Controls -->
        <div class="vis-controls-area">
          <div class="vis-control-group">
            <span class="vis-control-label">Sieve Controls</span>
            <button class="btn btn-primary" id="btn-sieve-step"><i class="fa-solid fa-play"></i> Single Step</button>
            <button class="btn btn-secondary" id="btn-sieve-auto"><i class="fa-solid fa-forward"></i> Auto Play</button>
            <button class="btn btn-secondary" id="btn-sieve-reset"><i class="fa-solid fa-rotate-left"></i> Reset Sieve</button>
          </div>
          
          <div class="vis-control-group">
            <label class="vis-control-label" for="speed-slider">Playback Speed</label>
            <input type="range" id="speed-slider" class="vis-control-input" min="50" max="1000" value="200" style="padding:0;">
          </div>
          
          <div class="vis-control-group" style="margin-top:auto; font-size:0.85rem; color:var(--text-secondary); border-top:1px solid rgba(255,255,255,0.05); padding-top:16px;">
            <p><strong>How to read:</strong></p>
            <p style="margin-top:6px;"><span style="display:inline-block; width:12px; height:12px; background:var(--cyan); border-radius:2px; vertical-align:middle; margin-right:4px;"></span> Primes found</p>
            <p style="margin-top:4px;"><span style="display:inline-block; width:12px; height:12px; background:var(--purple); border-radius:2px; vertical-align:middle; margin-right:4px;"></span> Composites crossed out</p>
            <p style="margin-top:8px;">The graph compares the actual number of primes (white curve) against the approximation $x / \\ln(x)$ (cyan curve).</p>
          </div>
        </div>
      </div>
    `;

    // Initialize state
    resetSieve();
    
    // Bind Controls
    document.getElementById('btn-sieve-step').addEventListener('click', stepSieve);
    
    const autoBtn = document.getElementById('btn-sieve-auto');
    autoBtn.addEventListener('click', () => {
      if (isAutoPlaying) {
        pauseAutoPlay();
      } else {
        startAutoPlay();
      }
    });

    document.getElementById('btn-sieve-reset').addEventListener('click', () => {
      pauseAutoPlay();
      resetSieve();
    });

    const speedSlider = document.getElementById('speed-slider');
    speedSlider.addEventListener('input', (e) => {
      playSpeed = parseInt(e.target.value);
      if (isAutoPlaying) {
        pauseAutoPlay();
        startAutoPlay();
      }
    });

    // Draw Distribution Graph
    drawPrimeGraph();

    // Trigger math typesetting in the lab view
    if (window.App && typeof window.App.typesetMath === 'function') {
      window.App.typesetMath(container);
    }
  }

  function resetSieve() {
    numbers = [];
    // 1 is not prime
    numbers.push({ value: 1, state: 'composite' });
    for (let i = 2; i <= maxNumber; i++) {
      numbers.push({ value: i, state: 'unmarked' });
    }
    currentPrime = 2;
    checkMultiplier = 2;
    document.getElementById('sieve-status').textContent = `Current Prime: ${currentPrime}`;
    renderGrid();
  }

  function renderGrid() {
    const grid = document.getElementById('prime-grid');
    if (!grid) return;
    
    grid.innerHTML = numbers.map(n => {
      let bg = 'rgba(255, 255, 255, 0.05)';
      let border = '1px solid var(--glass-border)';
      let text = 'var(--text-primary)';
      let glow = 'none';

      if (n.state === 'prime') {
        bg = 'rgba(0, 242, 254, 0.15)';
        border = '1px solid var(--cyan)';
        text = 'var(--cyan)';
        glow = 'var(--glow-cyan)';
      } else if (n.state === 'composite') {
        bg = 'rgba(177, 0, 255, 0.08)';
        border = '1px solid rgba(177, 0, 255, 0.15)';
        text = 'var(--text-muted)';
      } else if (n.state === 'checking') {
        bg = 'rgba(255, 215, 0, 0.2)';
        border = '1px solid var(--gold)';
        text = 'var(--gold)';
        glow = 'var(--glow-gold)';
      }

      return `
        <div style="
          background: ${bg};
          border: ${border};
          border-radius: 6px;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 38px;
          font-family: var(--font-family-title);
          font-size: 0.9rem;
          color: ${text};
          box-shadow: ${glow};
          transition: all 0.2s ease;
        ">${n.value}</div>
      `;
    }).join('');
  }

  function stepSieve() {
    // 1. If currentPrime > sqrt(maxNumber), all remaining unmarked are prime
    if (currentPrime * currentPrime > maxNumber) {
      let madeChanges = false;
      numbers.forEach(n => {
        if (n.state === 'unmarked') {
          n.state = 'prime';
          madeChanges = true;
        }
      });
      renderGrid();
      document.getElementById('sieve-status').textContent = "Sieve Complete!";
      pauseAutoPlay();
      return;
    }

    // 2. Mark the current number as prime if it was unmarked
    const targetIdx = currentPrime - 1;
    if (numbers[targetIdx].state === 'unmarked') {
      numbers[targetIdx].state = 'prime';
      renderGrid();
      return;
    }

    // 3. Find multiples of currentPrime
    const multi = currentPrime * checkMultiplier;
    if (multi <= maxNumber) {
      numbers[multi - 1].state = 'checking';
      renderGrid();
      
      // Setup actual check change in next frame
      setTimeout(() => {
        if (numbers[multi - 1].state === 'checking') {
          numbers[multi - 1].state = 'composite';
          checkMultiplier++;
          renderGrid();
        }
      }, Math.max(playSpeed / 2, 30));
    } else {
      // Finished with currentPrime, find the next unmarked number
      let nextPrime = currentPrime + 1;
      while (nextPrime <= maxNumber && numbers[nextPrime - 1].state !== 'unmarked') {
        nextPrime++;
      }
      
      if (nextPrime <= maxNumber) {
        currentPrime = nextPrime;
        checkMultiplier = 2;
        document.getElementById('sieve-status').textContent = `Current Prime: ${currentPrime}`;
        numbers[currentPrime - 1].state = 'prime';
        renderGrid();
      } else {
        document.getElementById('sieve-status').textContent = "Sieve Complete!";
        pauseAutoPlay();
      }
    }
  }

  function startAutoPlay() {
    isAutoPlaying = true;
    const btn = document.getElementById('btn-sieve-auto');
    if (btn) btn.innerHTML = `<i class="fa-solid fa-pause"></i> Pause`;
    
    animInterval = setInterval(() => {
      stepSieve();
    }, playSpeed);
  }

  function pauseAutoPlay() {
    isAutoPlaying = false;
    const btn = document.getElementById('btn-sieve-auto');
    if (btn) btn.innerHTML = `<i class="fa-solid fa-forward"></i> Auto Play`;
    
    if (animInterval) {
      clearInterval(animInterval);
      animInterval = null;
    }
  }

  function drawPrimeGraph() {
    const canvas = document.getElementById('prime-graph-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Padding
    const pad = 20;
    const graphW = w - 2 * pad;
    const graphH = h - 2 * pad;

    // Helper: Is Prime
    function isPrime(num) {
      if (num < 2) return false;
      for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) return false;
      }
      return true;
    }

    // Precalculate true pi(x) up to 200 for graphing
    const stepsCount = 200;
    let piValues = [];
    let count = 0;
    for (let x = 1; x <= stepsCount; x++) {
      if (isPrime(x)) count++;
      piValues.push({ x: x, y: count });
    }

    // Render Axes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, pad);
    ctx.lineTo(pad, h - pad);
    ctx.lineTo(w - pad, h - pad);
    ctx.stroke();

    // Map function
    const mapX = (x) => pad + (x / stepsCount) * graphW;
    const mapY = (y) => h - pad - (y / 50) * graphH; // Max primes up to 200 is 46, so divide by 50 is fine

    // 1. Draw x / ln(x) curve (Cyan)
    ctx.strokeStyle = 'var(--cyan)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 5; x <= stepsCount; x++) {
      const approx = x / Math.log(x);
      if (x === 5) ctx.moveTo(mapX(x), mapY(approx));
      else ctx.lineTo(mapX(x), mapY(approx));
    }
    ctx.stroke();

    // 2. Draw actual Prime-counting function pi(x) (White - Staircase)
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(mapX(1), mapY(0));
    piValues.forEach((pt) => {
      ctx.lineTo(mapX(pt.x), mapY(pt.y));
    });
    ctx.stroke();

    // Add labels
    ctx.fillStyle = 'var(--text-secondary)';
    ctx.font = '9px var(--font-family-body)';
    ctx.fillText('0', pad - 12, h - pad + 12);
    ctx.fillText('200 (x)', w - pad - 15, h - pad + 15);
    ctx.fillText('50 (\u03C0)', pad - 12, pad + 4);
  }

  function destroy() {
    pauseAutoPlay();
    containerRef = null;
  }

  return { init, destroy };
})();
