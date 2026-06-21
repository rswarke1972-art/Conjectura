// ==========================================================================
// CONJECTURA — RIEMANN ZETA EXPLORER LAB
// ==========================================================================

window.visualizerRegistry['riemann-zeta'] = (function() {
  let containerRef = null;
  let canvas = null;
  let ctx = null;
  let animFrameId = null;

  // View State
  let sigma = 0.5; // Real part, default is critical line 1/2
  let tMax = 30; // Max imaginary part to compute
  let animT = 0; // Animation counter
  
  function init(container) {
    containerRef = container;
    container.innerHTML = `
      <div class="vis-container">
        <!-- Complex Plane Drawing -->
        <div class="vis-canvas-area">
          <canvas id="zeta-canvas" style="width:100%; height:100%;"></canvas>
          
          <div style="position:absolute; top:12px; left:12px; background:rgba(0,0,0,0.8); border:1px solid var(--glass-border); padding:8px 12px; border-radius:6px; font-size:0.75rem; pointer-events:none; font-family:var(--font-family-title); color:var(--text-secondary); line-height:1.4;">
            <span>Mapping of: $s = \\sigma + it$ under $f(s) = \\zeta(s)$</span>
          </div>
        </div>

        <!-- Sidebar controls -->
        <div class="vis-controls-area">
          <div class="vis-control-group">
            <span class="vis-control-label">Complex Parameters</span>
            <label for="sigma-slider">Real Part ($\\sigma$): <span id="sigma-val" style="color:var(--cyan); font-weight:bold;">0.5</span></label>
            <input type="range" id="sigma-slider" class="vis-control-input" min="-0.2" max="1.2" step="0.01" value="0.5" style="padding:0;">
          </div>

          <div class="vis-control-group" style="background:rgba(255,255,255,0.02); border:1px solid var(--glass-border); padding:16px; border-radius:8px;">
            <span class="vis-control-label" style="color:var(--gold); margin-bottom:8px; display:block;">Critical Line Zeros</span>
            <div id="zeta-zeros-info" style="font-size:0.85rem; line-height:1.4;">
              <p>Set $\\sigma = 0.5$ to align on the critical line. Watch for the curve intersecting the origin $(0,0)$:</p>
              <ul style="margin-left:16px; margin-top:6px; color:var(--cyan);">
                <li>$t \\approx 14.135$ (Zero 1)</li>
                <li>$t \\approx 21.022$ (Zero 2)</li>
                <li>$t \\approx 25.011$ (Zero 3)</li>
              </ul>
            </div>
          </div>

          <div class="vis-control-group" style="margin-top:auto; font-size:0.85rem; color:var(--text-secondary); border-top:1px solid rgba(255,255,255,0.05); padding-top:16px;">
            <p><strong>Analytic Continuation:</strong></p>
            <p style="margin-top:6px; line-height:1.4;">The classical sum $\\sum n^{-s}$ only works when $\\sigma > 1$. To map in the critical strip ($0 < \\sigma < 1$), we use the alternating Dirichlet Eta function: $\\zeta(s) = \\frac{\\eta(s)}{1 - 2^{1-s}}$.</p>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('zeta-canvas');
    ctx = canvas.getContext('2d');

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Bind slider
    const slider = document.getElementById('sigma-slider');
    slider.addEventListener('input', (e) => {
      sigma = parseFloat(e.target.value);
      document.getElementById('sigma-val').textContent = sigma.toFixed(2);
      draw();
    });

    // Start animating loop
    animate();
    
    // Typeset formulas
    if (window.App && typeof window.App.typesetMath === 'function') {
      window.App.typesetMath(container);
    }
  }

  function resizeCanvas() {
    if (!canvas) return;
    const box = canvas.parentElement;
    canvas.width = box.clientWidth;
    canvas.height = box.clientHeight;
    draw();
  }

  // Dirichlet Eta function approximation for Zeta
  function computeZeta(sigma, t) {
    const N = 80; // Number of terms for convergence
    let etaReal = 0;
    let etaImag = 0;

    for (let n = 1; n <= N; n++) {
      const termReal = Math.cos(t * Math.log(n)) / Math.pow(n, sigma);
      const termImag = -Math.sin(t * Math.log(n)) / Math.pow(n, sigma);
      
      const sign = n % 2 === 1 ? 1 : -1;
      etaReal += sign * termReal;
      etaImag += sign * termImag;
    }

    // division factor: 1 - 2^(1-s) = 1 - 2^(1 - sigma - it)
    const twoPowReal = Math.pow(2, 1 - sigma) * Math.cos(-t * Math.log(2));
    const twoPowImag = Math.pow(2, 1 - sigma) * Math.sin(-t * Math.log(2));

    const divReal = 1 - twoPowReal;
    const divImag = -twoPowImag;

    // Complex division: eta / div
    const denom = divReal * divReal + divImag * divImag;
    
    // Safety check near zero division
    if (denom < 1e-6) {
      return { re: 0, im: 0 };
    }

    const zetaReal = (etaReal * divReal + etaImag * divImag) / denom;
    const zetaImag = (etaImag * divReal - etaReal * divImag) / denom;

    return { re: zetaReal, im: zetaImag };
  }

  function draw() {
    if (!ctx) return;
    ctx.fillStyle = 'var(--bg-primary)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    
    // Scale mapping values to screen pixels
    const scale = Math.min(w, h) * 0.12; 

    // Draw Axes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy); ctx.lineTo(w, cy); // Real Axis
    ctx.moveTo(cx, 0); ctx.lineTo(cx, h); // Imaginary Axis
    ctx.stroke();

    // Draw Unit Circle
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.beginPath();
    ctx.arc(cx, cy, scale, 0, Math.PI * 2);
    ctx.stroke();

    // Generate Zeta points along t
    let points = [];
    const steps = 300;
    const stepSize = tMax / steps;

    for (let i = 0; i <= steps; i++) {
      const t = i * stepSize;
      if (t > animT) break; // Animation sweep effect
      const z = computeZeta(sigma, t);
      points.push({ x: cx + z.re * scale, y: cy - z.im * scale, t: t });
    }

    // Draw the main mapped curve
    if (points.length > 1) {
      ctx.strokeStyle = 'var(--cyan)';
      ctx.lineWidth = 2.2;
      ctx.shadowColor = 'var(--cyan)';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // Highlight known zeros if we are close to sigma = 0.5
    if (Math.abs(sigma - 0.5) < 0.05) {
      const zeros = [14.1347, 21.0220, 25.0109];
      zeros.forEach(zVal => {
        if (zVal <= animT) {
          const z = computeZeta(0.5, zVal);
          const screenX = cx + z.re * scale;
          const screenY = cy - z.im * scale;

          ctx.fillStyle = 'var(--gold)';
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 1;
          ctx.shadowColor = 'var(--gold)';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(screenX, screenY, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.shadowBlur = 0;

          ctx.fillStyle = 'var(--text-primary)';
          ctx.font = '9px var(--font-family-title)';
          ctx.fillText(`t=${zVal.toFixed(2)}`, screenX + 10, screenY - 5);
        }
      });
    }

    // Draw Origin Marker
    ctx.fillStyle = 'var(--purple)';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();

    // Axis Labels
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.font = '10px var(--font-family-body)';
    ctx.fillText("0 (Origin)", cx - 55, cy - 10);
    ctx.fillText("Re(\u03B6(s))", w - 60, cy - 10);
    ctx.fillText("Im(\u03B6(s))", cx + 10, 20);
  }

  function animate() {
    animT += 0.15;
    if (animT > tMax) {
      animT = 0; // Loop animation
    }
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
