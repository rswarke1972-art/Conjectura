// ==========================================================================
// CONJECTURA — GRAPH COLORING PLAYGROUND LAB
// ==========================================================================

window.visualizerRegistry['graph-coloring'] = (function() {
  let containerRef = null;
  let canvas = null;
  let ctx = null;
  
  // Graph State
  let vertices = []; // Array of { id, x, y, colorId: 0-5 (0 = uncolored) }
  let edges = []; // Array of { u, v } (indices of vertices)
  let nextVertexId = 1;
  let selectedVertex = null;
  
  // Color palette definition
  const colors = [
    { id: 0, name: "Uncolored", hex: "#6b6684" }, // Muted slate
    { id: 1, name: "Cyan", hex: "#00f2fe" },
    { id: 2, name: "Purple", hex: "#b100ff" },
    { id: 3, name: "Gold", hex: "#ffd700" },
    { id: 4, name: "Green", hex: "#00e676" },
    { id: 5, name: "Orange", hex: "#ff5722" }
  ];
  
  // Drag state for linking or moving
  let activeAction = "add-link"; // "add-link" | "move"
  let dragStartNode = null;
  let dragCurrentX = 0;
  let dragCurrentY = 0;
  let isMovingNode = false;
  let movingNode = null;

  function init(container) {
    containerRef = container;
    container.innerHTML = `
      <div class="vis-container">
        <!-- Canvas view -->
        <div class="vis-canvas-area">
          <canvas id="graph-canvas" style="cursor: crosshair; width:100%; height:100%;"></canvas>
          
          <!-- Instructions overlay -->
          <div style="position:absolute; top:12px; left:12px; background:rgba(0,0,0,0.8); border:1px solid var(--glass-border); padding:8px 12px; border-radius:6px; font-size:0.75rem; pointer-events:none; font-family:var(--font-family-title); color:var(--text-secondary); line-height:1.4;">
            <span>Click empty space to add Node.<br>Drag from Node to Node to connect.<br>Click Node to select and color.</span>
          </div>
        </div>

        <!-- Sidebar controls -->
        <div class="vis-controls-area">
          <div class="vis-control-group">
            <span class="vis-control-label">Action Mode</span>
            <div style="display:flex; gap:6px;">
              <button class="btn btn-secondary btn-block active" id="btn-mode-link" style="padding:6px 12px; font-size:0.8rem;"><i class="fa-solid fa-link"></i> Add/Link</button>
              <button class="btn btn-secondary btn-block" id="btn-mode-move" style="padding:6px 12px; font-size:0.8rem;"><i class="fa-solid fa-arrows-up-down-left-right"></i> Drag Node</button>
            </div>
          </div>

          <div class="vis-control-group" id="node-painter" style="background:rgba(255,255,255,0.02); border:1px solid var(--glass-border); padding:16px; border-radius:8px;">
            <span class="vis-control-label" style="color:var(--gold); margin-bottom:8px; display:block;">Node Painter</span>
            <div id="painter-content">
              <p style="color:var(--text-muted); font-style:italic; font-size:0.85rem;">Click on a node to color it.</p>
            </div>
          </div>

          <div class="vis-control-group">
            <span class="vis-control-label">Graph Presets</span>
            <button class="btn btn-secondary" id="btn-preset-petersen" style="padding:8px; font-size:0.8rem;">Petersen Graph</button>
            <button class="btn btn-secondary" id="btn-preset-k5" style="padding:8px; font-size:0.8rem;">Complete K5 Graph</button>
            <button class="btn btn-secondary" id="btn-preset-clear" style="border-color:var(--orange); color:var(--orange); padding:8px; font-size:0.8rem;"><i class="fa-solid fa-trash-can"></i> Clear Sandbox</button>
          </div>

          <div class="vis-control-group" id="graph-stats" style="background:rgba(0, 0, 0, 0.2); padding:12px; border-radius:8px; font-size:0.85rem;">
            <div>Chromatic Index: <span id="stat-chromatic" style="font-weight:bold; color:var(--cyan);">0</span></div>
            <div style="margin-top:4px;">Color Violations: <span id="stat-violations" style="font-weight:bold; color:var(--orange);">0</span></div>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('graph-canvas');
    ctx = canvas.getContext('2d');

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Bind canvas event listeners
    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseup', onMouseUp);

    // Bind control buttons
    const linkBtn = document.getElementById('btn-mode-link');
    const moveBtn = document.getElementById('btn-mode-move');

    linkBtn.addEventListener('click', () => {
      activeAction = "add-link";
      linkBtn.classList.add('active');
      moveBtn.classList.remove('active');
      canvas.style.cursor = 'crosshair';
    });

    moveBtn.addEventListener('click', () => {
      activeAction = "move";
      moveBtn.classList.add('active');
      linkBtn.classList.remove('active');
      canvas.style.cursor = 'grab';
    });

    document.getElementById('btn-preset-petersen').addEventListener('click', loadPetersenGraph);
    document.getElementById('btn-preset-k5').addEventListener('click', loadK5Graph);
    document.getElementById('btn-preset-clear').addEventListener('click', () => {
      vertices = [];
      edges = [];
      nextVertexId = 1;
      selectedVertex = null;
      document.getElementById('painter-content').innerHTML = `<p style="color:var(--text-muted); font-style:italic; font-size:0.85rem;">Click on a node to color it.</p>`;
      calculateStats();
      draw();
    });

    loadPetersenGraph();
  }

  function resizeCanvas() {
    if (!canvas) return;
    const box = canvas.parentElement;
    canvas.width = box.clientWidth;
    canvas.height = box.clientHeight;
    draw();
  }

  // Petersen Graph (Needs 3 colors, non-planar, classic graph theory example)
  function loadPetersenGraph() {
    vertices = [];
    edges = [];
    nextVertexId = 11;
    selectedVertex = null;

    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const rOuter = Math.min(w, h) * 0.35;
    const rInner = rOuter * 0.5;

    // Outer 5 vertices
    for (let i = 0; i < 5; i++) {
      const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      vertices.push({
        id: i + 1,
        x: cx + rOuter * Math.cos(angle),
        y: cy + rOuter * Math.sin(angle),
        colorId: 0
      });
    }

    // Inner 5 vertices
    for (let i = 0; i < 5; i++) {
      const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      vertices.push({
        id: i + 6,
        x: cx + rInner * Math.cos(angle),
        y: cy + rInner * Math.sin(angle),
        colorId: 0
      });
    }

    // Connect outer ring
    for (let i = 0; i < 5; i++) {
      edges.push({ u: i, v: (i + 1) % 5 });
    }

    // Connect inner star
    edges.push({ u: 5, v: 7 });
    edges.push({ u: 7, v: 9 });
    edges.push({ u: 9, v: 6 });
    edges.push({ u: 6, v: 8 });
    edges.push({ u: 8, v: 5 });

    // Connect spokes
    for (let i = 0; i < 5; i++) {
      edges.push({ u: i, v: i + 5 });
    }

    calculateStats();
    draw();
  }

  // Complete K5 graph (needs exactly 5 colors)
  function loadK5Graph() {
    vertices = [];
    edges = [];
    nextVertexId = 6;
    selectedVertex = null;

    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(w, h) * 0.35;

    for (let i = 0; i < 5; i++) {
      const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      vertices.push({
        id: i + 1,
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle),
        colorId: 0
      });
    }

    for (let i = 0; i < 5; i++) {
      for (let j = i + 1; j < 5; j++) {
        edges.push({ u: i, v: j });
      }
    }

    calculateStats();
    draw();
  }

  function getVertexAt(x, y) {
    const radius = 18;
    for (let i = 0; i < vertices.length; i++) {
      const v = vertices[i];
      const dist = Math.hypot(v.x - x, v.y - y);
      if (dist <= radius) {
        return { index: i, vertex: v };
      }
    }
    return null;
  }

  function onMouseDown(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const hit = getVertexAt(x, y);

    if (activeAction === "add-link") {
      if (hit) {
        dragStartNode = hit.index;
        dragCurrentX = x;
        dragCurrentY = y;
      } else {
        // Place new node
        vertices.push({
          id: nextVertexId++,
          x: x,
          y: y,
          colorId: 0
        });
        calculateStats();
        draw();
      }
    } else {
      // Move mode
      if (hit) {
        isMovingNode = true;
        movingNode = hit.index;
        canvas.style.cursor = 'grabbing';
      }
    }

    if (hit) {
      selectedVertex = hit.vertex;
      renderPainter();
      draw();
    }
  }

  function onMouseMove(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (isMovingNode && movingNode !== null) {
      vertices[movingNode].x = x;
      vertices[movingNode].y = y;
      draw();
    } else if (dragStartNode !== null) {
      dragCurrentX = x;
      dragCurrentY = y;
      draw();
    }
  }

  function onMouseUp(e) {
    if (isMovingNode) {
      isMovingNode = false;
      movingNode = null;
      canvas.style.cursor = 'grab';
      draw();
      return;
    }

    if (dragStartNode !== null) {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const hit = getVertexAt(x, y);
      if (hit && hit.index !== dragStartNode) {
        // Check if edge already exists
        const u = Math.min(dragStartNode, hit.index);
        const v = Math.max(dragStartNode, hit.index);
        const exists = edges.some(edge => edge.u === u && edge.v === v);
        
        if (!exists) {
          edges.push({ u, v });
          calculateStats();
        }
      }
      
      dragStartNode = null;
      draw();
    }
  }

  // Check graph parameters
  let violations = [];
  function calculateStats() {
    violations = [];
    const colorCount = new Set();

    edges.forEach(e => {
      const uNode = vertices[e.u];
      const vNode = vertices[e.v];
      if (uNode.colorId !== 0 && uNode.colorId === vNode.colorId) {
        violations.push(e);
      }
    });

    vertices.forEach(v => {
      if (v.colorId !== 0) {
        colorCount.add(v.colorId);
      }
    });

    const chromaticEl = document.getElementById('stat-chromatic');
    const violationsEl = document.getElementById('stat-violations');

    if (chromaticEl) chromaticEl.textContent = colorCount.size;
    if (violationsEl) {
      violationsEl.textContent = violations.length;
      violationsEl.style.color = violations.length > 0 ? 'var(--orange)' : 'var(--green)';
    }
  }

  function renderPainter() {
    const painter = document.getElementById('painter-content');
    if (!painter || !selectedVertex) return;

    painter.innerHTML = `
      <div style="font-size:0.9rem; color:#fff; font-family:var(--font-family-title); margin-bottom:12px;">Node #${selectedVertex.id} Selected</div>
      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
        ${colors.map(c => `
          <button class="btn btn-secondary" onclick="window.visualizerRegistry['graph-coloring'].paintNode(${c.id})" style="padding:6px; font-size:0.75rem; border-color:${selectedVertex.colorId === c.id ? 'var(--cyan)' : 'transparent'}; background:${c.hex}; color:${c.id === 0 ? 'var(--text-primary)' : '#000'};">
            ${c.name}
          </button>
        `).join('')}
      </div>
    `;
  }

  // Paint nodes dynamically from button
  function paintNode(colorId) {
    if (selectedVertex) {
      selectedVertex.colorId = colorId;
      calculateStats();
      renderPainter();
      draw();
    }
  }

  // Rendering Loop
  function draw() {
    if (!ctx) return;
    ctx.fillStyle = 'var(--bg-primary)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 1. Draw Edges
    edges.forEach(edge => {
      const u = vertices[edge.u];
      const v = vertices[edge.v];
      if (!u || !v) return;

      const isViolating = violations.some(viol => viol.u === edge.u && viol.v === edge.v);
      
      ctx.strokeStyle = isViolating ? 'var(--orange)' : 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = isViolating ? 3 : 1.5;
      
      if (isViolating) {
        ctx.shadowColor = 'var(--orange)';
        ctx.shadowBlur = 8;
      } else {
        ctx.shadowBlur = 0;
      }
      
      ctx.beginPath();
      ctx.moveTo(u.x, u.y);
      ctx.lineTo(v.x, v.y);
      ctx.stroke();
      ctx.shadowBlur = 0;
    });

    // Draw active link drag line
    if (dragStartNode !== null && vertices[dragStartNode]) {
      const node = vertices[dragStartNode];
      ctx.strokeStyle = 'var(--cyan)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(node.x, node.y);
      ctx.lineTo(dragCurrentX, dragCurrentY);
      ctx.stroke();
      ctx.setLineDash([]); // Reset
    }

    // 2. Draw Nodes
    vertices.forEach(v => {
      const color = colors.find(c => c.id === v.colorId);
      
      // Node circle
      ctx.fillStyle = color.hex;
      
      // Highlight selected
      const isSelected = selectedVertex && selectedVertex.id === v.id;
      if (isSelected) {
        ctx.shadowColor = 'var(--cyan)';
        ctx.shadowBlur = 12;
      } else {
        ctx.shadowBlur = 0;
      }

      // Check if node is part of violation
      const inViolation = violations.some(e => vertices[e.u].id === v.id || vertices[e.v].id === v.id);

      ctx.beginPath();
      ctx.arc(v.x, v.y, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Draw violation red outline
      if (inViolation) {
        ctx.strokeStyle = 'var(--orange)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(v.x, v.y, 19.5, 0, Math.PI * 2);
        ctx.stroke();
      } else if (isSelected) {
        ctx.strokeStyle = 'var(--cyan)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(v.x, v.y, 19.5, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw label number
      ctx.fillStyle = v.colorId === 0 ? 'var(--text-primary)' : '#000';
      ctx.font = 'bold 11px var(--font-family-title)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(v.id, v.x, v.y);
    });
  }

  function destroy() {
    window.removeEventListener('resize', resizeCanvas);
    containerRef = null;
  }

  return { init, destroy, paintNode };
})();
