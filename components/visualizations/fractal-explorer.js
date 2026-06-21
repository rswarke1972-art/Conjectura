// ==========================================================================
// CONJECTURA — FRACTAL EXPLORER LAB
// ==========================================================================

window.visualizerRegistry['fractal-explorer'] = (function() {
  let containerRef = null;
  let canvas = null;
  let ctx = null;
  
  // Fractal Parameters
  let fractalType = 'mandelbrot'; // 'mandelbrot' | 'julia'
  let maxIterations = 80;
  
  // Julia Set constant c
  let juliaCR = -0.7;
  let juliaCI = 0.27015;
  
  // Coordinate Bounds
  let minR = -2.0;
  let maxR = 1.0;
  let minI = -1.2;
  let maxI = 1.2;
  
  // Drag bounds zoom state
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragCurrentX = 0;
  let dragCurrentY = 0;

  function init(container) {
    containerRef = container;
    container.innerHTML = `
      <div class="vis-container">
        <!-- Canvas view -->
        <div class="vis-canvas-area" style="position:relative;">
          <canvas id="fractal-canvas" style="cursor: zoom-in; width:100%; height:100%; image-rendering:pixelated;"></canvas>
          
          <div style="position:absolute; top:12px; left:12px; background:rgba(0,0,0,0.8); border:1px solid var(--glass-border); padding:8px 12px; border-radius:6px; font-size:0.75rem; pointer-events:none; font-family:var(--font-family-title); color:var(--text-secondary); line-height:1.4;">
            <span>Drag selection box to zoom in.<br>Double-click to reset coordinates.</span>
          </div>
        </div>

        <!-- Sidebar controls -->
        <div class="vis-controls-area">
          <div class="vis-control-group">
            <span class="vis-control-label">Fractal Type</span>
            <div style="display:flex; gap:6px;">
              <button class="btn btn-secondary btn-block active" id="btn-frac-mandel" style="padding:6px 12px; font-size:0.8rem;">Mandelbrot</button>
              <button class="btn btn-secondary btn-block" id="btn-frac-julia" style="padding:6px 12px; font-size:0.8rem;">Julia Set</button>
            </div>
          </div>

          <div class="vis-control-group">
            <label for="iter-slider" class="vis-control-label">Detail Iterations: <span id="iter-val" style="color:var(--cyan); font-weight:bold;">80</span></label>
            <input type="range" id="iter-slider" class="vis-control-input" min="20" max="250" value="80" style="padding:0;">
          </div>

          <!-- Julia Constant Adjusters -->
          <div class="vis-control-group hide" id="julia-constants-panel">
            <span class="vis-control-label" style="color:var(--gold);">Julia Parameters ($c$)</span>
            <label for="jr-slider" style="font-size:0.75rem; color:var(--text-muted);">Real Constant: <span id="jr-val" style="color:var(--cyan);"> -0.70</span></label>
            <input type="range" id="jr-slider" class="vis-control-input" min="-1.5" max="1.5" step="0.01" value="-0.7" style="padding:0; margin-bottom:8px;">
            
            <label for="ji-slider" style="font-size:0.75rem; color:var(--text-muted);">Imaginary Constant: <span id="ji-val" style="color:var(--cyan);">0.27</span></label>
            <input type="range" id="ji-slider" class="vis-control-input" min="-1.5" max="1.5" step="0.01" value="0.27" style="padding:0;">
          </div>

          <div class="vis-control-group" style="margin-top:auto; font-size:0.85rem; color:var(--text-secondary); border-top:1px solid rgba(255,255,255,0.05); padding-top:16px;">
            <p><strong>Complex Dynamics:</strong></p>
            <p style="margin-top:6px; line-height:1.4;">The Mandelbrot Set maps starting coordinates $c$ under the recursive loop $z_{n+1} = z_n^2 + c$. The boundary represents the edge between numbers that remain stable and those that blow up to infinity.</p>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('fractal-canvas');
    ctx = canvas.getContext('2d');

    // Make canvas buffer smaller than css container for 60fps rendering speeds
    // Stretched with image-rendering: pixelated for retro mathematical monitor look
    canvas.width = 360;
    canvas.height = 240;

    // Bind Type Toggles
    const mandelBtn = document.getElementById('btn-frac-mandel');
    const juliaBtn = document.getElementById('btn-frac-julia');
    const juliaPanel = document.getElementById('julia-constants-panel');

    mandelBtn.addEventListener('click', () => {
      fractalType = 'mandelbrot';
      mandelBtn.classList.add('active');
      juliaBtn.classList.remove('active');
      juliaPanel.classList.add('hide');
      resetBounds();
      draw();
    });

    juliaBtn.addEventListener('click', () => {
      fractalType = 'julia';
      juliaBtn.classList.add('active');
      mandelBtn.classList.remove('active');
      juliaPanel.classList.remove('hide');
      resetBounds();
      draw();
    });

    // Detail iterations slider
    const iterSlider = document.getElementById('iter-slider');
    iterSlider.addEventListener('input', (e) => {
      maxIterations = parseInt(e.target.value);
      document.getElementById('iter-val').textContent = maxIterations;
      draw();
    });

    // Julia constant sliders
    const jrSlider = document.getElementById('jr-slider');
    const jiSlider = document.getElementById('ji-slider');

    jrSlider.addEventListener('input', (e) => {
      juliaCR = parseFloat(e.target.value);
      document.getElementById('jr-val').textContent = juliaCR.toFixed(2);
      draw();
    });

    jiSlider.addEventListener('input', (e) => {
      juliaCI = parseFloat(e.target.value);
      document.getElementById('ji-val').textContent = juliaCI.toFixed(2);
      draw();
    });

    // Zoom Bounds dragging interactions
    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('dblclick', resetBounds);

    resetBounds();
    draw();
  }

  function resetBounds() {
    if (fractalType === 'mandelbrot') {
      minR = -2.1;
      maxR = 1.0;
      minI = -1.2;
      maxI = 1.2;
    } else {
      minR = -1.5;
      maxR = 1.5;
      minI = -1.2;
      maxI = 1.2;
    }
    draw();
  }

  function onMouseDown(e) {
    const rect = canvas.getBoundingClientRect();
    isDragging = true;
    dragStartX = ((e.clientX - rect.left) / rect.width) * canvas.width;
    dragStartY = ((e.clientY - rect.top) / rect.height) * canvas.height;
    dragCurrentX = dragStartX;
    dragCurrentY = dragStartY;
  }

  function onMouseMove(e) {
    if (!isDragging) return;
    const rect = canvas.getBoundingClientRect();
    dragCurrentX = ((e.clientX - rect.left) / rect.width) * canvas.width;
    dragCurrentY = ((e.clientY - rect.top) / rect.height) * canvas.height;
    
    // Draw box preview directly on top of draw frame
    draw();
    ctx.strokeStyle = 'var(--cyan)';
    ctx.lineWidth = 1;
    ctx.strokeRect(dragStartX, dragStartY, dragCurrentX - dragStartX, dragCurrentY - dragStartY);
  }

  function onMouseUp(e) {
    if (!isDragging) return;
    isDragging = false;

    // Calculate new coordinate bounds from select box
    const w = canvas.width;
    const h = canvas.height;
    
    const x1 = Math.min(dragStartX, dragCurrentX);
    const x2 = Math.max(dragStartX, dragCurrentX);
    const y1 = Math.min(dragStartY, dragCurrentY);
    const y2 = Math.max(dragStartY, dragCurrentY);

    // Prevent zoom on trivial clicks
    if (x2 - x1 < 5 || y2 - y1 < 5) {
      draw();
      return;
    }

    const newMinR = minR + (x1 / w) * (maxR - minR);
    const newMaxR = minR + (x2 / w) * (maxR - minR);
    const newMinI = minI + (y1 / h) * (maxI - minI);
    const newMaxI = minI + (y2 / h) * (maxI - minI);

    minR = newMinR;
    maxR = newMaxR;
    minI = newMinI;
    maxI = newMaxI;

    draw();
  }

  // Fractal drawing engine using ImageData loops
  function draw() {
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;

    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    const factorR = (maxR - minR) / w;
    const factorI = (maxI - minI) / h;

    for (let y = 0; y < h; y++) {
      const ci = minI + y * factorI;
      
      for (let x = 0; x < w; x++) {
        const cr = minR + x * factorR;
        
        let zr = 0;
        let zi = 0;
        let cReal = 0;
        let cImag = 0;

        if (fractalType === 'mandelbrot') {
          // Mandelbrot: z_0 = 0, c = cr + i*ci
          zr = 0;
          zi = 0;
          cReal = cr;
          cImag = ci;
        } else {
          // Julia Set: z_0 = cr + i*ci, c = juliaCR + i*juliaCI
          zr = cr;
          zi = ci;
          cReal = juliaCR;
          cImag = juliaCI;
        }

        let n = 0;
        let zr2 = zr * zr;
        let zi2 = zi * zi;
        
        while (zr2 + zi2 <= 4.0 && n < maxIterations) {
          zi = 2.0 * zr * zi + cImag;
          zr = zr2 - zi2 + cReal;
          
          zr2 = zr * zr;
          zi2 = zi * zi;
          n++;
        }

        const pixelIndex = (y * w + x) * 4;

        if (n === maxIterations) {
          // Inside set: Midnight cosmic black
          data[pixelIndex] = 3;
          data[pixelIndex + 1] = 3;
          data[pixelIndex + 2] = 13;
          data[pixelIndex + 3] = 255;
        } else {
          // Beautiful continuous coloring gradient
          const nu = Math.log(Math.log(zr2 + zi2) / 2) / Math.log(2);
          const iterColor = n + 1 - nu;
          
          // Sine mapping for nice gradients
          const r = Math.sin(0.12 * iterColor + 1.0) * 127 + 128;
          const g = Math.sin(0.08 * iterColor + 2.0) * 127 + 128;
          const b = Math.sin(0.05 * iterColor + 4.0) * 127 + 128;

          // Introduce cyan/purple accents
          data[pixelIndex] = Math.round(r * 0.7); // Purple shift
          data[pixelIndex + 1] = Math.round(g * 0.9); // Cyan shift
          data[pixelIndex + 2] = Math.round(b);
          data[pixelIndex + 3] = 255;
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }

  function destroy() {
    containerRef = null;
  }

  return { init, destroy };
})();
