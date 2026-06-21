// ==========================================================================
// CONJECTURA — TOPOLOGY DEMONSTRATION LAB (3D PROJECTOR)
// ==========================================================================

window.visualizerRegistry['topology-demo'] = (function() {
  let containerRef = null;
  let canvas = null;
  let ctx = null;
  let animFrameId = null;

  // View state
  let shapeType = 'mobius'; // 'mobius' | 'torus'
  let angleX = 0.5; // Rotations
  let angleY = 0.5;
  let isDragging = false;
  let lastMouseX = 0;
  let lastMouseY = 0;
  
  // Parametric Points Cache
  let points = []; // Array of { x, y, z }

  function init(container) {
    containerRef = container;
    container.innerHTML = `
      <div class="vis-container">
        <!-- Canvas view -->
        <div class="vis-canvas-area">
          <canvas id="topo-canvas" style="cursor: grab; width:100%; height:100%;"></canvas>
          
          <div style="position:absolute; top:12px; left:12px; background:rgba(0,0,0,0.8); border:1px solid var(--glass-border); padding:8px 12px; border-radius:6px; font-size:0.75rem; pointer-events:none; font-family:var(--font-family-title); color:var(--text-secondary); line-height:1.4;">
            <span>Drag mouse to rotate 3D manifolds.</span>
          </div>
        </div>

        <!-- Sidebar controls -->
        <div class="vis-controls-area">
          <div class="vis-control-group">
            <span class="vis-control-label">Manifold Selection</span>
            <div style="display:flex; flex-direction:column; gap:8px;">
              <button class="btn btn-secondary btn-block active" id="btn-topo-mobius">Möbius Strip</button>
              <button class="btn btn-secondary btn-block" id="btn-topo-torus">Standard Torus</button>
            </div>
          </div>

          <div class="vis-control-group" style="margin-top:auto; font-size:0.85rem; color:var(--text-secondary); border-top:1px solid rgba(255,255,255,0.05); padding-top:16px;">
            <p><strong>Topological Properties:</strong></p>
            <p style="margin-top:6px; line-height:1.4;">A Möbius Strip is a classic non-orientable surface with only <strong>one side</strong> and <strong>one boundary component</strong>. A Torus is a donut-shaped closed surface with a genus of 1 (containing one hole).</p>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('topo-canvas');
    ctx = canvas.getContext('2d');

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Bind Buttons
    const mobiusBtn = document.getElementById('btn-topo-mobius');
    const torusBtn = document.getElementById('btn-topo-torus');

    mobiusBtn.addEventListener('click', () => {
      shapeType = 'mobius';
      mobiusBtn.classList.add('active');
      torusBtn.classList.remove('active');
      generatePoints();
    });

    torusBtn.addEventListener('click', () => {
      shapeType = 'torus';
      torusBtn.classList.add('active');
      mobiusBtn.classList.remove('active');
      generatePoints();
    });

    // Interaction Events
    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseup', onMouseUp);

    generatePoints();
    animate();
  }

  function resizeCanvas() {
    if (!canvas) return;
    const box = canvas.parentElement;
    canvas.width = box.clientWidth;
    canvas.height = box.clientHeight;
  }

  // Generate parametric surface meshes
  function generatePoints() {
    points = [];

    if (shapeType === 'mobius') {
      const uSteps = 80;
      const vSteps = 20;
      // Möbius Strip parametrization
      for (let i = 0; i < uSteps; i++) {
        const u = (i * 2 * Math.PI) / uSteps;
        for (let j = 0; j < vSteps; j++) {
          const v = -0.4 + (j * 0.8) / (vSteps - 1); // width between [-0.4, 0.4]
          
          const x = (1 + (v / 2) * Math.cos(u / 2)) * Math.cos(u);
          const y = (1 + (v / 2) * Math.cos(u / 2)) * Math.sin(u);
          const z = (v / 2) * Math.sin(u / 2);

          points.push({ x, y, z });
        }
      }
    } else {
      // Torus parametrization
      const uSteps = 60;
      const vSteps = 30;
      const R = 1.0; // Outer radius
      const r = 0.4; // Inner radius
      
      for (let i = 0; i < uSteps; i++) {
        const u = (i * 2 * Math.PI) / uSteps;
        for (let j = 0; j < vSteps; j++) {
          const v = (j * 2 * Math.PI) / vSteps;
          
          const x = (R + r * Math.cos(v)) * Math.cos(u);
          const y = (R + r * Math.cos(v)) * Math.sin(u);
          const z = r * Math.sin(v);

          points.push({ x, y, z });
        }
      }
    }
  }

  function onMouseDown(e) {
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    canvas.style.cursor = 'grabbing';
  }

  function onMouseMove(e) {
    if (!isDragging) return;
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;

    angleY += dx * 0.007; // Rotate around Y based on horizontal movement
    angleX += dy * 0.007; // Rotate around X based on vertical movement

    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  }

  function onMouseUp() {
    isDragging = false;
    canvas.style.cursor = 'grab';
  }

  function draw() {
    if (!ctx) return;
    ctx.fillStyle = 'var(--bg-primary)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const w = canvas.width;
    const h = canvas.height;
    const scale = Math.min(w, h) * 0.3; // Projection scaling factor

    // Rotation Trigonometrics
    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);
    const cosY = Math.cos(angleY);
    const sinY = Math.sin(angleY);

    // Render nodes projected from 3D to 2D
    // First, rotate points and calculate screen projection coordinates
    const projected = points.map(pt => {
      // 1. Rotate around Y axis
      let x1 = pt.x * cosY - pt.z * sinY;
      let z1 = pt.x * sinY + pt.z * cosY;

      // 2. Rotate around X axis
      let y2 = pt.y * cosX - z1 * sinX;
      let z2 = pt.y * sinX + z1 * cosX;

      // 3. Project to screen (Perspective effect using depth z2)
      const distance = 2.5; // Camera distance
      const projFactor = 1 / (distance - z2);
      
      const screenX = w / 2 + x1 * projFactor * scale;
      const screenY = h / 2 - y2 * projFactor * scale; // negative y screen space

      return { x: screenX, y: screenY, z: z2 };
    });

    // Sort by depth (z coordinate) to perform painters algorithm
    projected.sort((a, b) => a.z - b.z);

    // Draw holographic point cloud
    projected.forEach(pt => {
      // Map depth to point color & size
      const alpha = (pt.z + 1.0) / 2.0; // map [-1.0, 1.0] -> [0.0, 1.0]
      const ptRadius = Math.max(0.8, (alpha * 3.5));
      
      // Interpolate colors: foreground is Cyan, background is Purple
      const r = Math.round(177 * (1 - alpha));
      const g = Math.round(242 * alpha);
      const b = Math.round(255);

      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.max(0.15, alpha * 0.85)})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, ptRadius, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Smooth rotation decay
  function animate() {
    if (!isDragging) {
      angleY += 0.003; // Slowly drift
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
