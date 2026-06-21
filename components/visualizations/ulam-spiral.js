// ==========================================================================
// CONJECTURA — ULAM SPIRAL EXPLORER
// ==========================================================================

window.visualizerRegistry['ulam-spiral'] = (function() {
  let containerRef = null;
  let canvas = null;
  let ctx = null;
  
  // View State
  let panX = 0;
  let panY = 0;
  let zoom = 20; // Size of each cell in pixels
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  
  // Data cache
  let maxCached = 15000;
  let numbers = []; // Index is value-1, contains { val, x, y, isPrime }
  let selectedNumber = null;

  function init(container) {
    containerRef = container;
    container.innerHTML = `
      <div class="vis-container">
        <!-- Canvas View -->
        <div class="vis-canvas-area">
          <canvas id="ulam-canvas" style="cursor: grab; width:100%; height:100%;"></canvas>
          
          <!-- Quick overlay stats -->
          <div style="position:absolute; top:12px; left:12px; background:rgba(0,0,0,0.8); border:1px solid var(--glass-border); padding:8px 12px; border-radius:6px; font-size:0.75rem; pointer-events:none; font-family:var(--font-family-title); color:var(--text-secondary);">
            <span>Pan: Drag Mouse | Zoom: Scroll Wheel</span>
          </div>
        </div>

        <!-- Sidebar controls -->
        <div class="vis-controls-area">
          <div class="vis-control-group">
            <span class="vis-control-label">Ulam Controls</span>
            <button class="btn btn-secondary" id="btn-ulam-reset-view"><i class="fa-solid fa-arrows-to-center"></i> Center View</button>
          </div>

          <div class="vis-control-group" id="ulam-inspector" style="background:rgba(255,255,255,0.02); border:1px solid var(--glass-border); padding:16px; border-radius:8px;">
            <span class="vis-control-label" style="color:var(--gold); margin-bottom:8px; display:block;">Cell Inspector</span>
            <div id="inspector-content">
              <p style="color:var(--text-muted); font-style:italic;">Click on any number node in the spiral grid to inspect its arithmetic properties and factorization.</p>
            </div>
          </div>

          <div class="vis-control-group" style="margin-top:auto; font-size:0.85rem; color:var(--text-secondary); border-top:1px solid rgba(255,255,255,0.05); padding-top:16px;">
            <p><strong>Ulam Prime Alignment:</strong></p>
            <p style="margin-top:6px; line-height:1.4;">Notice how prime numbers (cyan cells) tend to cluster along diagonals. This phenomenon, discovered by Stanislaw Ulam in 1963, indicates that quadratic equations like $4n^2 + bn + c$ generate primes at high rates.</p>
          </div>
        </div>
      </div>
    `;

    canvas = document.getElementById('ulam-canvas');
    ctx = canvas.getContext('2d');
    
    // Set sizing
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Generate Spiral coordinates cache
    generateSpiral();

    // Set initial center pan
    panX = canvas.width / 2;
    panY = canvas.height / 2;

    // Bind Interaction Events
    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('wheel', onWheel);
    canvas.addEventListener('click', onClick);

    document.getElementById('btn-ulam-reset-view').addEventListener('click', () => {
      panX = canvas.width / 2;
      panY = canvas.height / 2;
      zoom = 20;
      draw();
    });

    draw();
  }

  // Generate coordinate spiral loop
  function generateSpiral() {
    numbers = [];
    let x = 0;
    let y = 0;
    let dx = 1;
    let dy = 0;
    let segmentLength = 1;
    let segmentPassed = 0;
    let turns = 0;

    for (let i = 1; i <= maxCached; i++) {
      numbers.push({
        val: i,
        x: x,
        y: y,
        isPrime: checkIsPrime(i)
      });

      x += dx;
      y += dy;
      segmentPassed++;

      if (segmentPassed === segmentLength) {
        segmentPassed = 0;
        // Turn 90 degrees counter-clockwise (in screen space)
        // dx, dy coordinates mapping rotation
        const temp = dx;
        dx = -dy;
        dy = temp;

        turns++;
        if (turns % 2 === 0) {
          segmentLength++;
        }
      }
    }
  }

  function checkIsPrime(num) {
    if (num < 2) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;
    for (let i = 3; i * i <= num; i += 2) {
      if (num % i === 0) return false;
    }
    return true;
  }

  function getFactorization(num) {
    if (num < 1) return [];
    if (num === 1) return [1];
    let temp = num;
    let factors = [];
    
    // Check 2s
    while (temp % 2 === 0) {
      factors.push(2);
      temp /= 2;
    }
    
    // Check odds
    for (let i = 3; i * i <= temp; i += 2) {
      while (temp % i === 0) {
        factors.push(i);
        temp /= i;
      }
    }
    
    if (temp > 1) {
      factors.push(temp);
    }
    return factors;
  }

  function resizeCanvas() {
    if (!canvas) return;
    const box = canvas.parentElement;
    canvas.width = box.clientWidth;
    canvas.height = box.clientHeight;
    draw();
  }

  // Draw Ulam Spiral Grid
  function draw() {
    if (!ctx) return;
    ctx.fillStyle = 'var(--bg-primary)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw coordinate grids subtly
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
    ctx.lineWidth = 0.5;
    const startX = panX % zoom;
    const startY = panY % zoom;
    ctx.beginPath();
    for (let x = startX; x < canvas.width; x += zoom) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
    }
    for (let y = startY; y < canvas.height; y += zoom) {
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
    }
    ctx.stroke();

    // Render cells
    numbers.forEach(n => {
      // Calculate screen coordinates
      const screenX = panX + n.x * zoom;
      const screenY = panY - n.y * zoom; // negative y is UP on graph, screen Y is down

      // Cull cells off screen
      if (screenX < -zoom || screenX > canvas.width + zoom ||
          screenY < -zoom || screenY > canvas.height + zoom) {
        return;
      }

      // Highlight colors
      if (selectedNumber && selectedNumber.val === n.val) {
        ctx.fillStyle = 'var(--gold)';
        ctx.shadowColor = 'var(--gold)';
        ctx.shadowBlur = 10;
      } else if (n.isPrime) {
        ctx.fillStyle = 'rgba(0, 242, 254, 0.8)';
        ctx.shadowColor = 'var(--cyan)';
        ctx.shadowBlur = zoom > 10 ? 4 : 0;
      } else {
        ctx.fillStyle = 'rgba(107, 102, 132, 0.2)';
        ctx.shadowBlur = 0;
      }

      // Render cell
      if (zoom > 5) {
        ctx.fillRect(screenX + 1, screenY + 1, zoom - 2, zoom - 2);
      } else {
        ctx.fillRect(screenX, screenY, zoom, zoom);
      }
      ctx.shadowBlur = 0; // reset

      // Draw values if zoomed in enough
      if (zoom > 18) {
        ctx.fillStyle = n.isPrime ? '#000' : 'var(--text-secondary)';
        ctx.font = `${Math.floor(zoom * 0.4)}px var(--font-family-title)`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(n.val, screenX + zoom/2, screenY + zoom/2);
      }
    });
  }

  // Interaction handlers
  function onMouseDown(e) {
    isDragging = true;
    dragStartX = e.clientX - panX;
    dragStartY = e.clientY - panY;
    canvas.style.cursor = 'grabbing';
  }

  function onMouseMove(e) {
    if (!isDragging) return;
    panX = e.clientX - dragStartX;
    panY = e.clientY - dragStartY;
    draw();
  }

  function onMouseUp() {
    isDragging = false;
    canvas.style.cursor = 'grab';
  }

  function onWheel(e) {
    e.preventDefault();
    const zoomIntensity = 0.1;
    const mouseX = e.clientX - canvas.getBoundingClientRect().left;
    const mouseY = e.clientY - canvas.getBoundingClientRect().top;
    
    // Zoom centering calculations
    const wheel = e.deltaY < 0 ? 1 : -1;
    const newZoom = Math.max(2, Math.min(60, zoom + wheel * zoomIntensity * zoom));
    
    panX = mouseX - (mouseX - panX) * (newZoom / zoom);
    panY = mouseY - (mouseY - panY) * (newZoom / zoom);
    zoom = newZoom;
    
    draw();
  }

  function onClick(e) {
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Convert screen coordinates back to grid coordinates
    const gridX = Math.floor((clickX - panX) / zoom);
    const gridY = -Math.ceil((clickY - panY) / zoom); // Negative because grid y goes UP

    // Find the number in cache matching (gridX, gridY)
    const match = numbers.find(n => n.x === gridX && n.y === gridY);
    
    if (match) {
      selectedNumber = match;
      inspectCell(match);
      draw();
    }
  }

  function inspectCell(cell) {
    const content = document.getElementById('inspector-content');
    if (!content) return;

    const factors = getFactorization(cell.val);
    const factorsStr = factors.length > 0 ? factors.join(' \u00d7 ') : 'None';

    content.innerHTML = `
      <div style="font-size:1.15rem; color:#fff; font-family:var(--font-family-title); margin-bottom:8px;">Number: ${cell.val}</div>
      <p style="margin-bottom:6px;"><strong>Type:</strong> ${cell.isPrime ? '<span style="color:var(--cyan);">PRIME</span>' : '<span style="color:var(--purple);">COMPOSITE</span>'}</p>
      <p style="margin-bottom:6px;"><strong>Grid Coordinate:</strong> (${cell.x}, ${cell.y})</p>
      <p style="margin-bottom:6px;"><strong>Factorization:</strong><br><span style="font-family:monospace; color:var(--gold); font-size:1rem;">${factorsStr}</span></p>
    `;
  }

  function destroy() {
    window.removeEventListener('resize', resizeCanvas);
    containerRef = null;
  }

  return { init, destroy };
})();
