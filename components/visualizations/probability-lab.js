// ==========================================================================
// CONJECTURA — PROBABILITY GALTON BOARD LAB
// ==========================================================================

window.visualizerRegistry['probability-lab'] = (function() {
  let containerRef = null;
  let canvas = null;
  let ctx = null;
  let animFrameId = null;

  // Simulator State
  let balls = []; // Array of { x, y, vx, vy }
  let pegs = []; // Array of { x, y }
  let bins = []; // Array of integer heights
  
  // Custom Controls
  let rowsCount = 8; // Number of peg rows
  let dropRate = 2; // Balls dropped per interval
  let ballCounter = 0;
  
  // Physics Parameters
  const gravity = 0.15;
  const bounceRestitution = 0.3; // Bounciness friction
  const ballRadius = 3.5;
  const pegRadius = 2.5;

  function init(container) {
    containerRef = container;
    container.innerHTML = `
      <div class="vis-container">
        <!-- Canvas view -->
        <div class="vis-canvas-area" style="position:relative;">
          <canvas id="galton-canvas" style="width:100%; height:100%;"></canvas>
          
          <div style="position:absolute; top:12px; left:12px; background:rgba(0,0,0,0.8); border:1px solid var(--glass-border); padding:8px 12px; border-radius:6px; font-size:0.75rem; pointer-events:none; font-family:var(--font-family-title); color:var(--text-secondary); line-height:1.4;">
            <span>Balls drop from center and bounce on Pegs ($p=0.5$).</span>
          </div>
        </div>

        <!-- Sidebar controls -->
        <div class="vis-controls-area">
          <div class="vis-control-group">
            <span class="vis-control-label">Experiment Controls</span>
            <label for="rows-slider">Peg Rows: <span id="rows-val" style="color:var(--cyan); font-weight:bold;">8</span></label>
            <input type="range" id="rows-slider" class="vis-control-input" min="5" max="11" value="8" style="padding:0; margin-bottom:12px;">
            
            <label for="drop-slider">Drop Rate (balls/sec): <span id="drop-val" style="color:var(--cyan); font-weight:bold;">120</span></label>
            <input type="range" id="drop-slider" class="vis-control-input" min="1" max="5" value="2" style="padding:0; margin-bottom:16px;">
            
            <button class="btn btn-primary" id="btn-galton-reset"><i class="fa-solid fa-rotate-left"></i> Reset Experiment</button>
          </div>

          <div class="vis-control-group" id="stats-panel" style="background:rgba(255,255,255,0.02); border:1px solid var(--glass-border); padding:16px; border-radius:8px; font-size:0.85rem;">
            <div>Total Balls Dropped: <span id="stat-balls-count" style="font-weight:bold; color:var(--gold);">0</span></div>
          </div>

          <div class="vis-control-group" style="margin-top:auto; font-size:0.85rem; color:var(--text-secondary); border-top:1px solid rgba(255,255,255,0.05); padding-top:16px;">
            <p><strong>Central Limit Theorem:</strong></p>
            <p style="margin-top:6px; line-height:1.4;">Each collision is a random choice (left or right deflection). The accumulation of these trials results in a binomial distribution that converges to a smooth normal bell curve.</p>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('galton-canvas');
    ctx = canvas.getContext('2d');

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Bind Controls
    const rowsSlider = document.getElementById('rows-slider');
    rowsSlider.addEventListener('input', (e) => {
      rowsCount = parseInt(e.target.value);
      document.getElementById('rows-val').textContent = rowsCount;
      resetSimulation();
    });

    const dropSlider = document.getElementById('drop-slider');
    dropSlider.addEventListener('input', (e) => {
      dropRate = parseInt(e.target.value);
      // Map min/max visually
      const labels = ["30", "60", "120", "180", "240"];
      document.getElementById('drop-val').textContent = labels[dropRate - 1];
    });

    document.getElementById('btn-galton-reset').addEventListener('click', resetSimulation);

    resetSimulation();
    animate();
  }

  function resizeCanvas() {
    if (!canvas) return;
    const box = canvas.parentElement;
    canvas.width = box.clientWidth;
    canvas.height = box.clientHeight;
    // Recalculate layout
    setupBoardLayout();
  }

  function setupBoardLayout() {
    pegs = [];
    bins = [];
    const w = canvas.width;
    const h = canvas.height;
    
    // Position hopper at the top center
    const cx = w / 2;
    const startY = h * 0.15;
    const spacingX = w * 0.05; // horizontal spacing between pegs
    const spacingY = h * 0.06; // vertical spacing

    // Build triangular peg grid
    for (let r = 0; r < rowsCount; r++) {
      const rowY = startY + r * spacingY;
      const count = r + 1;
      const startX = cx - ((count - 1) * spacingX) / 2;
      
      for (let c = 0; c < count; c++) {
        pegs.push({
          x: startX + c * spacingX,
          y: rowY
        });
      }
    }

    // Set up bins at the bottom
    const binsCount = rowsCount + 1;
    for (let i = 0; i < binsCount; i++) {
      bins.push(0);
    }
  }

  function resetSimulation() {
    balls = [];
    ballCounter = 0;
    const cnt = document.getElementById('stat-balls-count');
    if (cnt) cnt.textContent = '0';
    setupBoardLayout();
  }

  function addBall() {
    const w = canvas.width;
    // Add small random offset at drop point to avoid perfect vertical drops
    const cx = w / 2 + (Math.random() - 0.5) * 2;
    balls.push({
      x: cx,
      y: canvas.height * 0.08,
      vx: (Math.random() - 0.5) * 0.4,
      vy: 0
    });
    ballCounter++;
    
    const cnt = document.getElementById('stat-balls-count');
    if (cnt) cnt.textContent = ballCounter;
  }

  // Update physics simulation loop
  function update() {
    // 1. Check hopper dropper tick rate
    // DropRate mappings: 1=60 frames (1 per sec), 2=30 (2 per sec), etc.
    const dropTicks = [10, 5, 2, 1, 1]; // how many frames to wait
    const runsPerFrame = [1, 1, 1, 1, 2]; // drop multiple balls at high rates
    
    const currentTick = dropTicks[dropRate - 1];
    const runs = runsPerFrame[dropRate - 1];

    if (animFrameId % currentTick === 0) {
      for (let k = 0; k < runs; k++) {
        addBall();
      }
    }

    // 2. Physics calculation
    const binTop = canvas.height * 0.85;
    const spacingX = canvas.width * 0.05;
    const cx = canvas.width / 2;
    const binsCount = rowsCount + 1;
    const binWidth = (spacingX * binsCount) / binsCount; // spacing width
    const startBinX = cx - (binsCount * binWidth) / 2;

    for (let i = balls.length - 1; i >= 0; i--) {
      const b = balls[i];
      b.vy += gravity;
      b.x += b.vx;
      b.y += b.vy;

      // Peg collisions
      for (let p = 0; p < pegs.length; p++) {
        const peg = pegs[p];
        const dist = Math.hypot(b.x - peg.x, b.y - peg.y);
        const minDist = ballRadius + pegRadius;

        if (dist < minDist) {
          // Resolve overlap
          const overlap = minDist - dist;
          const nx = (b.x - peg.x) / dist;
          const ny = (b.y - peg.y) / dist;

          b.x += nx * overlap;
          b.y += ny * overlap;

          // Reflect velocity vector
          const dot = b.vx * nx + b.vy * ny;
          b.vx = (b.vx - 2 * dot * nx) * bounceRestitution;
          b.vy = (b.vy - 2 * dot * ny) * bounceRestitution;

          // Add probability nudge (Bernoulli process perturbation)
          b.vx += (Math.random() - 0.5) * 0.3;
        }
      }

      // Check if lands in bottom bins
      if (b.y >= binTop) {
        // Map coordinate index
        const binIndex = Math.floor((b.x - startBinX) / binWidth);
        if (binIndex >= 0 && binIndex < binsCount) {
          bins[binIndex]++;
        } else {
          // Fallback to closest bin
          const cl = Math.max(0, Math.min(binsCount - 1, Math.round((b.x - cx) / spacingX + rowsCount/2)));
          bins[cl]++;
        }
        
        // Remove ball
        balls.splice(i, 1);
      }
    }
  }

  // Canvas Renderer
  function draw() {
    if (!ctx) return;
    ctx.fillStyle = 'var(--bg-primary)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;

    // 1. Draw Pegs
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    pegs.forEach(peg => {
      ctx.beginPath();
      ctx.arc(peg.x, peg.y, pegRadius, 0, Math.PI * 2);
      ctx.fill();
    });

    // 2. Draw Balls
    ctx.fillStyle = 'var(--cyan)';
    ctx.shadowColor = 'var(--cyan)';
    ctx.shadowBlur = 4;
    balls.forEach(b => {
      ctx.beginPath();
      ctx.arc(b.x, b.y, ballRadius, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.shadowBlur = 0; // reset

    // 3. Draw Bins and bin boundaries
    const binTop = h * 0.85;
    const binsCount = rowsCount + 1;
    const spacingX = w * 0.05;
    const binWidth = spacingX;
    const startBinX = cx - (binsCount * binWidth) / 2;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= binsCount; i++) {
      const bx = startBinX + i * binWidth;
      ctx.moveTo(bx, binTop);
      ctx.lineTo(bx, h);
    }
    ctx.stroke();

    // Find maximum bin count for scale
    const maxCount = Math.max(1, ...bins);
    const maxBinH = h * 0.12; // max height on screen

    // 4. Draw Accumulated Bin columns
    bins.forEach((cnt, idx) => {
      if (cnt > 0) {
        const bx = startBinX + idx * binWidth;
        const colH = (cnt / maxCount) * maxBinH;
        
        ctx.fillStyle = 'rgba(177, 0, 255, 0.3)'; // base glow
        ctx.fillRect(bx + 1, h - colH, binWidth - 2, colH);

        ctx.strokeStyle = 'var(--purple)';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx + 1, h - colH, binWidth - 2, colH);
      }
    });

    // 5. Draw Gaussian overlay curve
    if (ballCounter > 10) {
      ctx.strokeStyle = 'var(--gold)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();

      // Gaussian bell function parameters
      const mean = (binsCount - 1) / 2;
      const variance = rowsCount * 0.25; // n*p*q = n * 0.5 * 0.5 = n/4
      const stdDev = Math.sqrt(variance);

      for (let i = 0; i <= 100; i++) {
        const xVal = (i / 100) * (binsCount - 1);
        const coeff = 1 / (stdDev * Math.sqrt(2 * Math.PI));
        const exponent = -Math.pow(xVal - mean, 2) / (2 * variance);
        const normalVal = coeff * Math.exp(exponent);

        // Map value to screen coordinates
        // Scale height according to max expected density
        const mapX = startBinX + (xVal / (binsCount - 1)) * (binsCount * binWidth) + binWidth/2;
        
        // We scale the peak of normal curve to match the highest bin column
        const maxNormalVal = 1 / (stdDev * Math.sqrt(2 * Math.PI));
        const mapY = h - (normalVal / maxNormalVal) * maxBinH;

        if (i === 0) ctx.moveTo(mapX, mapY);
        else ctx.lineTo(mapX, mapY);
      }
      ctx.stroke();
    }
  }

  function animate() {
    update();
    draw();
    animFrameId = requestAnimationFrame(animate);
  }

  function destroy() {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
    window.removeEventListener('resize', resizeCanvas);
    containerRef = null;
  }

  return { init, destroy };
})();
