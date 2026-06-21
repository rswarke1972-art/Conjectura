// ==========================================================================
// CONJECTURA — COLLATZ SEQUENCE SIMULATOR LAB
// ==========================================================================

window.visualizerRegistry['collatz-simulator'] = (function() {
  let containerRef = null;
  let canvas = null;
  let ctx = null;
  
  // Simulation State
  let startValue = 27; // Famous starting number that takes 111 steps
  let orbitData = []; // Array of values
  let currentTab = 'single'; // 'single' | 'batch'
  
  // Batch simulation parameters
  let batchLimit = 500;
  let batchData = []; // Array of { start, steps }

  function init(container) {
    containerRef = container;
    container.innerHTML = `
      <div class="vis-container">
        <!-- Canvas Graphing Area -->
        <div class="vis-canvas-area" style="flex-direction:column; padding:20px; overflow-y:auto; background:var(--bg-secondary);">
          <div style="display:flex; gap:16px; margin-bottom:16px; width:100%; max-width:600px;">
            <button class="filter-btn active" id="tab-collatz-single">Single Orbit Path</button>
            <button class="filter-btn" id="tab-collatz-batch">Batch Feathers Graph</button>
          </div>
          
          <div style="width:100%; max-width:600px; flex-grow:1; display:flex; flex-direction:column;">
            <canvas id="collatz-canvas" width="560" height="280" style="background:#000; border:1px solid var(--glass-border); border-radius:12px; width:100%; min-height:280px;"></canvas>
          </div>
        </div>

        <!-- Controls Sidebar -->
        <div class="vis-controls-area">
          <!-- 1. Single Controls -->
          <div id="collatz-single-controls" class="vis-control-group">
            <span class="vis-control-label">Trajectory Calculator</span>
            <label for="collatz-input" style="font-size:0.75rem; color:var(--text-muted);">Enter Starting Number:</label>
            <input type="number" id="collatz-input" class="vis-control-input" value="27" min="1">
            <button class="btn btn-primary" id="btn-collatz-run">Compute Orbit</button>
            
            <div id="collatz-stats" style="margin-top:16px; background:rgba(255,255,255,0.02); border:1px solid var(--glass-border); padding:16px; border-radius:8px; display:none;">
              <span class="vis-control-label" style="color:var(--gold); margin-bottom:8px; display:block;">Orbit Metrics</span>
              <p style="margin-bottom:4px;"><strong>Stopping Time:</strong> <span id="stat-steps" style="color:var(--cyan); font-weight:bold;">0</span> steps</p>
              <p style="margin-bottom:4px;"><strong>Peak Value:</strong> <span id="stat-peak" style="color:var(--purple); font-weight:bold;">0</span></p>
              <p><strong>4-2-1 Loop:</strong> <span style="color:var(--green); font-weight:bold;">Reached</span></p>
            </div>
          </div>

          <!-- 2. Batch Controls -->
          <div id="collatz-batch-controls" class="vis-control-group hide">
            <span class="vis-control-label">Feather Plotter</span>
            <label for="collatz-batch-input" style="font-size:0.75rem; color:var(--text-muted);">Count numbers up to:</label>
            <input type="number" id="collatz-batch-input" class="vis-control-input" value="500" min="10" max="2000">
            <button class="btn btn-primary" id="btn-collatz-batch-run">Plot Feathers</button>
          </div>

          <div class="vis-control-group" style="margin-top:auto; font-size:0.85rem; color:var(--text-secondary); border-top:1px solid rgba(255,255,255,0.05); padding-top:16px;">
            <p><strong>The Hailstone Sequence:</strong></p>
            <p style="margin-top:6px; line-height:1.4;">Collatz sequences are also called 'hailstone numbers' because they bounce up and down violently before falling down. Even $N=27$ takes 111 steps and peaks at 9,232 before dropping to 1.</p>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('collatz-canvas');
    ctx = canvas.getContext('2d');
    
    // Resize hook
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Tab bindings
    const singleTab = document.getElementById('tab-collatz-single');
    const batchTab = document.getElementById('tab-collatz-batch');
    const singleCtrl = document.getElementById('collatz-single-controls');
    const batchCtrl = document.getElementById('collatz-batch-controls');

    singleTab.addEventListener('click', () => {
      singleTab.classList.add('active');
      batchTab.classList.remove('active');
      singleCtrl.classList.remove('hide');
      batchCtrl.classList.add('hide');
      currentTab = 'single';
      draw();
    });

    batchTab.addEventListener('click', () => {
      batchTab.classList.add('active');
      singleTab.classList.remove('active');
      batchCtrl.classList.remove('hide');
      singleCtrl.classList.add('hide');
      currentTab = 'batch';
      draw();
    });

    // Run binds
    document.getElementById('btn-collatz-run').addEventListener('click', () => {
      const val = parseInt(document.getElementById('collatz-input').value);
      if (val >= 1) {
        startValue = val;
        computeOrbit();
        draw();
      }
    });

    document.getElementById('btn-collatz-batch-run').addEventListener('click', () => {
      const val = parseInt(document.getElementById('collatz-batch-input').value);
      if (val >= 10 && val <= 2000) {
        batchLimit = val;
        computeBatch();
        draw();
      }
    });

    // Compute initially
    computeOrbit();
    computeBatch();
    draw();
  }

  function resizeCanvas() {
    if (!canvas) return;
    const box = canvas.parentElement;
    canvas.width = box.clientWidth;
    canvas.height = box.clientHeight;
    draw();
  }

  function computeOrbit() {
    orbitData = [startValue];
    let temp = startValue;
    let peak = startValue;
    
    // Safety check limit to prevent infinite loops (though no counterexample has ever been found!)
    let iterations = 0;
    while (temp !== 1 && iterations < 5000) {
      if (temp % 2 === 0) {
        temp = temp / 2;
      } else {
        temp = 3 * temp + 1;
      }
      orbitData.push(temp);
      if (temp > peak) peak = temp;
      iterations++;
    }

    const stats = document.getElementById('collatz-stats');
    if (stats) {
      stats.style.display = 'block';
      document.getElementById('stat-steps').textContent = orbitData.length - 1;
      document.getElementById('stat-peak').textContent = peak;
    }
  }

  function computeBatch() {
    batchData = [];
    for (let startNum = 1; startNum <= batchLimit; startNum++) {
      let temp = startNum;
      let steps = 0;
      while (temp !== 1 && steps < 5000) {
        if (temp % 2 === 0) {
          temp = temp / 2;
        } else {
          temp = 3 * temp + 1;
        }
        steps++;
      }
      batchData.push({ start: startNum, steps: steps });
    }
  }

  function draw() {
    if (!ctx) return;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (currentTab === 'single') {
      drawSingleOrbit();
    } else {
      drawBatchFeathers();
    }
  }

  function drawSingleOrbit() {
    if (orbitData.length === 0) return;

    const w = canvas.width;
    const h = canvas.height;
    const pad = 40;
    const graphW = w - 2 * pad;
    const graphH = h - 2 * pad;

    // Draw Axes
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, pad);
    ctx.lineTo(pad, h - pad);
    ctx.lineTo(w - pad, h - pad);
    ctx.stroke();

    // Find limits
    const stepsCount = orbitData.length;
    const maxVal = Math.max(...orbitData);

    const mapX = (idx) => pad + (idx / (stepsCount - 1)) * graphW;
    const mapY = (val) => h - pad - (val / maxVal) * graphH;

    // Grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.03)';
    ctx.beginPath();
    for (let i = 1; i <= 4; i++) {
      const gridY = pad + (i / 5) * graphH;
      ctx.moveTo(pad, gridY);
      ctx.lineTo(w - pad, gridY);
    }
    ctx.stroke();

    // Plot line
    ctx.strokeStyle = 'var(--cyan)';
    ctx.lineWidth = 2;
    ctx.shadowColor = 'var(--cyan)';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(mapX(0), mapY(orbitData[0]));
    for (let i = 1; i < stepsCount; i++) {
      ctx.lineTo(mapX(i), mapY(orbitData[i]));
    }
    ctx.stroke();

    // Reset shadow
    ctx.shadowBlur = 0;

    // Plot markers
    ctx.fillStyle = 'var(--purple)';
    for (let i = 0; i < stepsCount; i++) {
      ctx.beginPath();
      ctx.arc(mapX(i), mapY(orbitData[i]), 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Axes text labels
    ctx.fillStyle = 'var(--text-secondary)';
    ctx.font = '9px var(--font-family-body)';
    ctx.fillText('0', pad - 12, h - pad + 12);
    ctx.fillText(`${stepsCount - 1} (Steps)`, w - pad - 20, h - pad + 15);
    
    ctx.textAlign = 'right';
    ctx.fillText(Math.round(maxVal), pad - 8, pad + 4);
    ctx.fillText('1', pad - 8, h - pad);
    ctx.textAlign = 'left';
  }

  function drawBatchFeathers() {
    if (batchData.length === 0) return;

    const w = canvas.width;
    const h = canvas.height;
    const pad = 40;
    const graphW = w - 2 * pad;
    const graphH = h - 2 * pad;

    // Draw Axes
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, pad);
    ctx.lineTo(pad, h - pad);
    ctx.lineTo(w - pad, h - pad);
    ctx.stroke();

    // Find limits
    const maxSteps = Math.max(...batchData.map(d => d.steps));

    const mapX = (val) => pad + (val / batchLimit) * graphW;
    const mapY = (steps) => h - pad - (steps / maxSteps) * graphH;

    // Render scatter dots
    ctx.fillStyle = 'rgba(0, 242, 254, 0.7)';
    batchData.forEach(d => {
      ctx.beginPath();
      // Adjust color according to even/odd parity
      ctx.fillStyle = d.start % 2 === 0 ? 'rgba(0, 242, 254, 0.7)' : 'rgba(177, 0, 255, 0.7)';
      ctx.arc(mapX(d.start), mapY(d.steps), 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Axes text labels
    ctx.fillStyle = 'var(--text-secondary)';
    ctx.font = '9px var(--font-family-body)';
    ctx.fillText('1', pad - 12, h - pad + 12);
    ctx.fillText(`${batchLimit} (Starting N)`, w - pad - 35, h - pad + 15);
    
    ctx.textAlign = 'right';
    ctx.fillText(maxSteps, pad - 8, pad + 4);
    ctx.textAlign = 'left';
  }

  function destroy() {
    window.removeEventListener('resize', resizeCanvas);
    containerRef = null;
  }

  return { init, destroy };
})();
