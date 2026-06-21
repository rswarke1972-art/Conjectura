// ==========================================================================
// CONJECTURA — FLUID DYNAMICS NAVIER-STOKES SOLVER LAB
// ==========================================================================

window.visualizerRegistry['fluid-dynamics'] = (function() {
  let containerRef = null;
  let canvas = null;
  let ctx = null;
  let animFrameId = null;

  // Fluid Grid Configuration
  const N = 36; // Grid cells count (N x N)
  const size = (N + 2) * (N + 2);
  
  // Fluid fields
  let u = new Float32Array(size); // Horiz velocity
  let v = new Float32Array(size); // Vert velocity
  let u_prev = new Float32Array(size);
  let v_prev = new Float32Array(size);
  let d = new Float32Array(size); // Smoke density
  let d_prev = new Float32Array(size);

  // Constants
  const dt = 0.1; // time delta step
  const diff = 0.0001; // diffusion rate
  const visc = 0.0001; // viscosity friction

  // Drag interaction state
  let isDrawing = false;
  let lastX = 0;
  let lastY = 0;

  function init(container) {
    containerRef = container;
    container.innerHTML = `
      <div class="vis-container">
        <!-- Canvas view -->
        <div class="vis-canvas-area" style="position:relative;">
          <canvas id="fluid-canvas" style="cursor: pointer; width:100%; height:100%;"></canvas>
          
          <div style="position:absolute; top:12px; left:12px; background:rgba(0,0,0,0.8); border:1px solid var(--glass-border); padding:8px 12px; border-radius:6px; font-size:0.75rem; pointer-events:none; font-family:var(--font-family-title); color:var(--text-secondary); line-height:1.4;">
            <span>Drag mouse on canvas to inject fluids and forces.</span>
          </div>
        </div>

        <!-- Sidebar controls -->
        <div class="vis-controls-area">
          <div class="vis-control-group">
            <span class="vis-control-label">Fluid Actions</span>
            <button class="btn btn-secondary btn-block" id="btn-fluid-clear">Reset Fluid Field</button>
          </div>
          
          <div class="vis-control-group" style="margin-top:auto; font-size:0.85rem; color:var(--text-secondary); border-top:1px solid rgba(255,255,255,0.05); padding-top:16px;">
            <p><strong>Smooth Turbulence:</strong></p>
            <p style="margin-top:6px; line-height:1.4;">This solver computes Navier-Stokes pressure equations dynamically. Proving mathematically whether such equations always yield smooth solutions without singularities is one of the unsolved Millennium Problems.</p>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('fluid-canvas');
    ctx = canvas.getContext('2d');

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Bind Interaction Events
    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseup', () => isDrawing = false);

    document.getElementById('btn-fluid-clear').addEventListener('click', clearFields);

    clearFields();
    animate();
  }

  function resizeCanvas() {
    if (!canvas) return;
    const box = canvas.parentElement;
    canvas.width = box.clientWidth;
    canvas.height = box.clientHeight;
  }

  function clearFields() {
    u.fill(0);
    v.fill(0);
    u_prev.fill(0);
    v_prev.fill(0);
    d.fill(0);
    d_prev.fill(0);
  }

  function IX(i, j) {
    // Helper to map 2D coordinates to 1D index
    // Clamp indices to grid bounds
    i = Math.max(0, Math.min(N + 1, i));
    j = Math.max(0, Math.min(N + 1, j));
    return i + (N + 2) * j;
  }

  // ==========================================================================
  // JOS STAM'S REAL-TIME INCOMPRESSIBLE NAVIER-STOKES GRID SOLVER IMPLEMENTATION
  // ==========================================================================
  
  function addSource(x, x0) {
    for (let i = 0; i < size; i++) {
      x[i] += dt * x0[i];
    }
  }

  // Boundary condition helper
  function setBnd(b, x) {
    for (let i = 1; i <= N; i++) {
      x[IX(0, i)] = b === 1 ? -x[IX(1, i)] : x[IX(1, i)];
      x[IX(N + 1, i)] = b === 1 ? -x[IX(N, i)] : x[IX(N, i)];
      x[IX(i, 0)] = b === 2 ? -x[IX(i, 1)] : x[IX(i, 1)];
      x[IX(i, N + 1)] = b === 2 ? -x[IX(i, N)] : x[IX(i, N)];
    }
    
    // Corners
    x[IX(0, 0)] = 0.5 * (x[IX(1, 0)] + x[IX(0, 1)]);
    x[IX(0, N + 1)] = 0.5 * (x[IX(1, N + 1)] + x[IX(0, N)]);
    x[IX(N + 1, 0)] = 0.5 * (x[IX(N, 0)] + x[IX(N + 1, 1)]);
    x[IX(N + 1, N + 1)] = 0.5 * (x[IX(N, N + 1)] + x[IX(N + 1, N)]);
  }

  // Diffuse velocities or density
  function diffuse(b, x, x0, diff) {
    const a = dt * diff * N * N;
    // Jacobi relaxation cycles
    for (let k = 0; k < 20; k++) {
      for (let i = 1; i <= N; i++) {
        for (let j = 1; j <= N; j++) {
          x[IX(i, j)] = (x0[IX(i, j)] + a * (x[IX(i + 1, j)] + x[IX(i - 1, j)] + x[IX(i, j + 1)] + x[IX(i, j - 1)])) / (1 + 4 * a);
        }
      }
      setBnd(b, x);
    }
  }

  // Advect: move values along velocities
  function advect(b, d, d0, u, v) {
    const dt0 = dt * N;
    for (let i = 1; i <= N; i++) {
      for (let j = 1; j <= N; j++) {
        let x = i - dt0 * u[IX(i, j)];
        let y = j - dt0 * v[IX(i, j)];
        
        if (x < 0.5) x = 0.5;
        if (x > N + 0.5) x = N + 0.5;
        let i0 = Math.floor(x);
        let i1 = i0 + 1;
        
        if (y < 0.5) y = 0.5;
        if (y > N + 0.5) y = N + 0.5;
        let j0 = Math.floor(y);
        let j1 = j0 + 1;
        
        let s1 = x - i0;
        let s0 = 1 - s1;
        let t1 = y - j0;
        let t0 = 1 - t1;

        d[IX(i, j)] = s0 * (t0 * d0[IX(i0, j0)] + t1 * d0[IX(i0, j1)]) +
                      s1 * (t0 * d0[IX(i1, j0)] + t1 * d0[IX(i1, j1)]);
      }
    }
    setBnd(b, d);
  }

  // Project: enforce mass conservation (divergence-free flow)
  function project(u, v, p, div) {
    for (let i = 1; i <= N; i++) {
      for (let j = 1; j <= N; j++) {
        div[IX(i, j)] = -0.5 * (u[IX(i + 1, j)] - u[IX(i - 1, j)] + v[IX(i, j + 1)] - v[IX(i, j - 1)]) / N;
        p[IX(i, j)] = 0;
      }
    }
    setBnd(0, div);
    setBnd(0, p);

    for (let k = 0; k < 20; k++) {
      for (let i = 1; i <= N; i++) {
        for (let j = 1; j <= N; j++) {
          p[IX(i, j)] = (div[IX(i, j)] + p[IX(i + 1, j)] + p[IX(i - 1, j)] + p[IX(i, j + 1)] + p[IX(i, j - 1)]) / 4;
        }
      }
      setBnd(0, p);
    }

    for (let i = 1; i <= N; i++) {
      for (let j = 1; j <= N; j++) {
        u[IX(i, j)] -= 0.5 * N * (p[IX(i + 1, j)] - p[IX(i - 1, j)]);
        v[IX(i, j)] -= 0.5 * N * (p[IX(i, j + 1)] - p[IX(i, j - 1)]);
      }
    }
    setBnd(1, u);
    setBnd(2, v);
  }

  // Main step
  function step() {
    // 1. Solve Velocities
    addSource(u, u_prev);
    addSource(v, v_prev);
    
    // swap fields
    let temp = u; u = u_prev; u_prev = temp;
    diffuse(1, u, u_prev, visc);
    
    temp = v; v = v_prev; v_prev = temp;
    diffuse(2, v, v_prev, visc);
    
    project(u, v, u_prev, v_prev);
    
    temp = u; u = u_prev; u_prev = temp;
    temp = v; v = v_prev; v_prev = temp;
    advect(1, u, u_prev, u_prev, v_prev);
    advect(2, v, v_prev, u_prev, v_prev);
    
    project(u, v, u_prev, v_prev);

    // 2. Solve Density
    addSource(d, d_prev);
    temp = d; d = d_prev; d_prev = temp;
    diffuse(0, d, d_prev, diff);
    temp = d; d = d_prev; d_prev = temp;
    advect(0, d, d_prev, u, v);
    
    // Decay density slowly to clear out old smoke
    for (let i = 0; i < size; i++) {
      d[i] *= 0.99;
      u_prev[i] = 0; // reset inputs
      v_prev[i] = 0;
      d_prev[i] = 0;
    }
  }

  // Draw density map
  function draw() {
    if (!ctx) return;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const cellW = canvas.width / N;
    const cellH = canvas.height / N;

    for (let i = 1; i <= N; i++) {
      const x = (i - 1) * cellW;
      for (let j = 1; j <= N; j++) {
        const y = (j - 1) * cellH;
        
        const density = d[IX(i, j)];
        if (density > 0.05) {
          // Glow map: Royal Purple at lower density, turning into Cyan at high density
          const intensity = Math.min(density * 1.5, 1.0);
          
          const r = Math.round(177 * intensity * (1 - intensity));
          const g = Math.round(242 * intensity);
          const b = Math.round(255 * intensity);

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(intensity, 0.95)})`;
          ctx.fillRect(x, y, cellW + 1, cellH + 1);
        }
      }
    }
  }

  // Interaction mappings
  function onMouseDown(e) {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    lastX = e.clientX - rect.left;
    lastY = e.clientY - rect.top;
  }

  function onMouseMove(e) {
    if (!isDrawing) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convert mouse pixels to grid coordinates
    const i = Math.floor((x / canvas.width) * N) + 1;
    const j = Math.floor((y / canvas.height) * N) + 1;

    if (i > 0 && i <= N && j > 0 && j <= N) {
      // Calculate drag vector force
      const forceX = (x - lastX) * 0.4;
      const forceY = (y - lastY) * 0.4;

      // Inject to source buffers
      const idx = IX(i, j);
      u_prev[idx] += forceX;
      v_prev[idx] += forceY;
      d_prev[idx] += 12; // Inject smoke density

      // Inject into neighboring cells as well for smoothness
      d_prev[IX(i+1, j)] += 6;
      d_prev[IX(i-1, j)] += 6;
      d_prev[IX(i, j+1)] += 6;
      d_prev[IX(i, j-1)] += 6;
    }

    lastX = x;
    lastY = y;
  }

  function animate() {
    step();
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
