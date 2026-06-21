// ==========================================================================
// CONJECTURA — CORE APPLICATION LOGIC
// ==========================================================================

const App = {
  activeMode: 'explorer', // explorer, student, research
  currentView: 'dashboard',
  searchQuery: '',
  connectionsGraphInstance: null,

  renderDifficultyStars(numStars) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= numStars) {
        html += '<i class="fa-solid fa-star"></i>';
      } else {
        html += '<i class="fa-regular fa-star"></i>';
      }
    }
    return html;
  },

  init() {
    // 1. Initialize PWA Service Worker
    this.registerServiceWorker();

    // 2. Initialize Dashboard Manager
    window.DashboardManager.init();

    // 3. Bind UI Event Listeners
    this.bindEvents();

    // 4. Set up Client-Side Routing
    this.handleRouting();
    window.addEventListener('hashchange', () => this.handleRouting());

    // 5. Populate Main Content Grids
    this.populateProblemsGrid();
    this.populateEncyclopediaGrid();
    this.populateVisualizersGrid();
    this.populateRoadmaps();
    this.populateMathematiciansGrid();
    this.populateTheoremsGrid();
    this.populateTimeline();

    console.log("Conjectura Application Initialized.");
  },

  // ==========================================================================
  // PWA REGISTRATION & INSTALLATION HANDLER
  // ==========================================================================
  registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
          .then(reg => console.log('Service Worker registered successfully:', reg.scope))
          .catch(err => console.log('Service Worker registration failed:', err));
      });
    }

    // PWA Install Prompt Capture
    let deferredPrompt;
    const installBtn = document.getElementById('pwa-install-btn');
    const installBtnHeader = document.getElementById('pwa-install-header');

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn) installBtn.classList.remove('hide');
      if (installBtnHeader) installBtnHeader.classList.remove('hide');
    });

    const triggerPrompt = () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
          if (choiceResult.outcome === 'accepted') {
            console.log('User accepted the PWA install prompt');
          }
          deferredPrompt = null;
          if (installBtn) installBtn.classList.add('hide');
          if (installBtnHeader) installBtnHeader.classList.add('hide');
        });
      }
    };

    if (installBtn) {
      installBtn.addEventListener('click', triggerPrompt);
    }
    if (installBtnHeader) {
      installBtnHeader.addEventListener('click', triggerPrompt);
    }
  },

  // ==========================================================================
  // ROUTING & NAVIGATION
  // ==========================================================================
  handleRouting() {
    const hash = window.location.hash.substring(1) || 'dashboard';
    
    // De-activate all sidebar links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
    });

    // Activate selected sidebar link
    const targetLink = document.querySelector(`.nav-link[data-target="${hash}"]`);
    if (targetLink) targetLink.classList.add('active');

    // De-activate all view panels
    document.querySelectorAll('.view-panel').forEach(panel => {
      panel.classList.remove('active');
    });

    // Activate targeted panel
    const targetPanel = document.getElementById(`view-${hash}`);
    if (targetPanel) {
      targetPanel.classList.add('active');
      this.currentView = hash;
      
      // Special action: scroll to top
      targetPanel.scrollTop = 0;
    }

    // Close detail slideout on navigate
    this.closeDetailSlideout();

    // Trigger visualizer close if navigating away from lab
    if (hash !== 'visualizers') {
      this.closeActiveVisualizer();
    }
  },

  // ==========================================================================
  // EVENT BINDINGS
  // ==========================================================================
  bindEvents() {
    // Theme toggling (Dark/Light)
    const themeBtn = document.getElementById('theme-toggle');
    const themeBtnHeader = document.getElementById('theme-toggle-header');

    const toggleTheme = () => {
      document.body.classList.toggle('light-theme');
      document.body.classList.toggle('dark-theme');
      const isLight = document.body.classList.contains('light-theme');
      
      if (themeBtn) {
        themeBtn.querySelector('i').className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        themeBtn.querySelector('span').textContent = isLight ? 'Light Mode' : 'Dark Mode';
      }
      if (themeBtnHeader) {
        themeBtnHeader.querySelector('i').className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
      }
    };

    if (themeBtn) {
      themeBtn.addEventListener('click', toggleTheme);
    }
    if (themeBtnHeader) {
      themeBtnHeader.addEventListener('click', toggleTheme);
    }

    // Learning Mode Switching
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const newMode = btn.dataset.mode;
        
        // Remove old mode class on body, add new
        document.body.className = document.body.className.replace(/mode-\w+/, `mode-${newMode}`);
        this.activeMode = newMode;

        // Re-render open detail panel if active to update depth of explanation
        const slideout = document.getElementById('details-slideout');
        if (slideout && !slideout.classList.contains('hide')) {
          const currentId = slideout.dataset.activeId;
          this.openProblemDetail(currentId, false); // open without pushing history
        }
      });
    });

    // Encyclopedia Difficulty Filtering
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.populateEncyclopediaGrid(btn.dataset.filter);
      });
    });

    // Global Search Bar
    const searchInput = document.getElementById('global-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase();
        this.executeSearch();
      });
    }

    // Close Visualizer Button
    const closeVisBtn = document.getElementById('close-visualizer-btn');
    if (closeVisBtn) {
      closeVisBtn.addEventListener('click', () => this.closeActiveVisualizer());
    }
  },

  // ==========================================================================
  // SEARCH IMPLEMENTATION
  // ==========================================================================
  executeSearch() {
    const q = this.searchQuery;
    if (q === '') {
      // Re-populate everything normally
      this.populateProblemsGrid();
      this.populateEncyclopediaGrid();
      this.populateMathematiciansGrid();
      this.populateTheoremsGrid();
      return;
    }

    // Filter problems
    const filteredProblems = window.problemsData.filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.summary.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );

    // Split filtered back to respective views
    this.renderProblems(filteredProblems.filter(p => p.type === 'millennium'), 'millennium-grid');
    this.renderProblems(filteredProblems.filter(p => p.type === 'encyclopedia'), 'encyclopedia-grid');

    // Filter mathematicians
    const filteredMathers = window.mathematiciansData.filter(m => 
      m.name.toLowerCase().includes(q) || 
      m.bio.toLowerCase().includes(q) ||
      m.researchAreas.some(area => area.toLowerCase().includes(q))
    );
    this.renderMathematicians(filteredMathers);

    // Filter theorems
    const filteredTheorems = window.theoremsData.filter(t => 
      t.title.toLowerCase().includes(q) || 
      t.eli10.toLowerCase().includes(q)
    );
    this.renderTheorems(filteredTheorems);
  },

  // ==========================================================================
  // PROBLEMS & ENCYCLOPEDIA POPULATION
  // ==========================================================================
  populateProblemsGrid() {
    const millenniums = window.problemsData.filter(p => p.type === 'millennium');
    this.renderProblems(millenniums, 'millennium-grid');
  },

  populateEncyclopediaGrid(diffFilter = 'all') {
    let list = window.problemsData.filter(p => p.type === 'encyclopedia');
    if (diffFilter !== 'all') {
      list = list.filter(p => p.difficulty === diffFilter);
    }
    this.renderProblems(list, 'encyclopedia-grid');
  },

  renderProblems(problems, gridId) {
    const grid = document.getElementById(gridId);
    if (!grid) return;

    if (problems.length === 0) {
      grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">No conjectures matched your filters.</div>`;
      return;
    }

    grid.innerHTML = problems.map(p => {
      const isBookmarked = window.DashboardManager.state.bookmarks.includes(p.id);
      return `
        <div class="glass-card" onclick="App.openProblemDetail('${p.id}')">
          <div class="card-header-meta">
            <div class="star-rating">${App.renderDifficultyStars(p.difficultyStars)}</div>
            <span class="badge-status ${p.status.toLowerCase()}">${p.status}</span>
          </div>
          <h3 class="card-title">${p.title}</h3>
          <p class="card-desc">${p.summary}</p>
          <div class="card-footer">
            <span class="card-math-preview">$${p.formula}$</span>
            <div class="card-actions" onclick="event.stopPropagation()">
              <button class="bookmark-btn ${isBookmarked ? 'active' : ''}" onclick="App.toggleBookmark('${p.id}', this)" title="Bookmark Article">
                <i class="${isBookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Trigger math equations typesetting
    this.typesetMath(grid);
  },

  toggleBookmark(problemId, buttonEl) {
    const isAdded = window.DashboardManager.toggleBookmark(problemId);
    const icon = buttonEl.querySelector('i');
    if (isAdded) {
      buttonEl.classList.add('active');
      icon.className = 'fa-solid fa-bookmark';
    } else {
      buttonEl.classList.remove('active');
      icon.className = 'fa-regular fa-bookmark';
    }
  },

  // ==========================================================================
  // DETAIL SLIDEOUT VIEW CONTROLLER (DYNAMIC EXPLANATIONS & ATTEMPTS)
  // ==========================================================================
  openProblemDetail(problemId, pushToHistory = true) {
    const problem = window.problemsData.find(p => p.id === problemId);
    if (!problem) return;

    if (pushToHistory) {
      window.DashboardManager.addToHistory(problemId);
    }

    const slideout = document.getElementById('details-slideout');
    const mount = document.getElementById('details-content-mount');
    if (!slideout || !mount) return;

    slideout.dataset.activeId = problemId;
    slideout.classList.remove('hide');
    setTimeout(() => slideout.classList.add('show'), 10);

    const isBookmarked = window.DashboardManager.state.bookmarks.includes(problem.id);

    // Build Tab contents
    const el10Content = `<div class="eli10-block"><p>${problem.eli10}</p></div>`;
    const undergradContent = `<div style="font-size:1rem; line-height:1.7;"><p>${problem.undergraduate}</p></div>`;
    const advancedContent = `<div style="font-size:1rem; line-height:1.7; font-family: monospace, sans-serif; background:rgba(0,0,0,0.2); padding:16px; border-radius:8px;"><p>$${problem.advanced}$</p></div>`;

    // Attempt cards compilation
    const attemptsHtml = problem.famousAttempts && problem.famousAttempts.length > 0
      ? problem.famousAttempts.map(a => `
          <div class="attempt-card">
            <h4 class="attempt-title">${a.attemptName}</h4>
            <p style="font-size:0.95rem; margin-bottom:8px;">${a.summary}</p>
            <div class="attempt-grid">
              <div class="attempt-section-sub">
                <i class="fa-solid fa-circle-check" style="color:var(--green); margin-right:6px;"></i>
                <span>Partial Success:</span> ${a.successes}
              </div>
              <div class="attempt-section-sub">
                <i class="fa-solid fa-circle-xmark" style="color:var(--orange); margin-right:6px;"></i>
                <span>Why it Failed:</span> ${a.failureReason}
              </div>
            </div>
          </div>
        `).join('')
      : `<p style="color:var(--text-muted); font-style:italic;">No formal solution attempts documented in this database yet.</p>`;

    // Timeline items compilation
    const timelineHtml = problem.timeline && problem.timeline.length > 0
      ? `
        <div class="detail-timeline-list">
          ${problem.timeline.map(t => `
            <div class="detail-timeline-item">
              <div class="detail-timeline-year">${t.year}</div>
              <div class="detail-timeline-desc">${t.event}</div>
            </div>
          `).join('')}
        </div>
      `
      : `<p style="color:var(--text-muted); font-style:italic;">No historical timeline events mapped yet.</p>`;

    // Important Papers compilation
    const papersHtml = problem.papers && problem.papers.length > 0
      ? `
        <div class="detail-papers-list">
          ${problem.papers.map(p => `
            <div class="paper-item">
              <div>
                <div class="paper-title">${p.title}</div>
                <div class="paper-author">${p.authors} (${p.year})</div>
              </div>
              <a href="${p.link}" target="_blank" class="btn btn-secondary" style="padding:6px 12px; font-size:0.75rem;"><i class="fa-solid fa-arrow-up-right-from-square"></i> Read</a>
            </div>
          `).join('')}
        </div>
      `
      : `<p style="color:var(--text-muted); font-style:italic;">No academic publications logged yet.</p>`;

    mount.innerHTML = `
      <button class="slideout-close-btn" onclick="App.closeDetailSlideout()"><i class="fa-solid fa-xmark"></i></button>
      
      <div class="detail-header">
        <span class="detail-category">${problem.category}</span>
        <h2 class="detail-title font-title text-glow">${problem.title}</h2>
        <div class="detail-meta">
          <div class="star-rating" style="font-size:1.1rem; margin-right:8px;">${App.renderDifficultyStars(problem.difficultyStars)}</div>
          <span class="badge-status ${problem.status.toLowerCase()}">${problem.status}</span>
          <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="App.toggleBookmark('${problem.id}', this)">
            <i class="${isBookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark" style="color:var(--gold);"></i> Save
          </button>
          ${problem.visualizer ? `
            <button class="btn btn-primary" style="padding:6px 12px; font-size:0.8rem;" onclick="App.launchVisualizer('${problem.visualizer}', '${problem.title}')">
              <i class="fa-solid fa-compass-drafting"></i> Launch Lab
            </button>
          ` : ''}
        </div>
      </div>

      <!-- Detail Sub-tabs -->
      <div class="detail-tabs">
        <button class="detail-tab-btn active" data-pane="tab-overview">Overview</button>
        <button class="detail-tab-btn" data-pane="tab-explanation">Explanation</button>
        <button class="detail-tab-btn" data-pane="tab-attempts">Attempts</button>
        <button class="detail-tab-btn" data-pane="tab-connections">Connections</button>
        <button class="detail-tab-btn" data-pane="tab-history">History</button>
      </div>

      <!-- Tab Panes -->
      <div class="detail-panes">
        <!-- 1. Overview Pane -->
        <div class="tab-pane active" id="tab-overview">
          <div class="detail-text-block">
            <h3 class="detail-section-title font-title">Problem Statement</h3>
            <div style="font-size:1.4rem; padding:20px; text-align:center; background:rgba(0,0,0,0.1); border-radius:8px; border-left:4px solid var(--cyan); margin:16px 0;">
              $${problem.formula}$
            </div>
            <p style="font-size:1.1rem; color:#fff;">${problem.summary}</p>
          </div>
          <div class="detail-text-block">
            <h3 class="detail-section-title font-title">Why it Matters</h3>
            <p>${problem.whyItMatters}</p>
          </div>
          
          <!-- Why It's Still Unsolved Grid -->
          <div class="detail-text-block">
            <h3 class="detail-section-title font-title">Why It's Still Unsolved</h3>
            <div class="why-unsolved-container">
              <div class="why-unsolved-card">
                <div class="why-unsolved-title"><i class="fa-solid fa-graduation-cap" style="color:var(--green)"></i> Known Results</div>
                <ul class="why-unsolved-list">
                  ${problem.whyUnsolved.knownResults.map(r => `<li>${r}</li>`).join('')}
                </ul>
              </div>
              <div class="why-unsolved-card">
                <div class="why-unsolved-title"><i class="fa-solid fa-circle-exclamation" style="color:var(--orange)"></i> Remaining Obstacles</div>
                <ul class="why-unsolved-list">
                  ${problem.whyUnsolved.remainingObstacles.map(o => `<li>${o}</li>`).join('')}
                </ul>
              </div>
              <div class="why-unsolved-card">
                <div class="why-unsolved-title"><i class="fa-solid fa-compass" style="color:var(--cyan)"></i> Current Directions</div>
                <ul class="why-unsolved-list">
                  ${problem.whyUnsolved.currentDirections.map(d => `<li>${d}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>

          <div class="detail-text-block">
            <h3 class="detail-section-title font-title">Key Publications</h3>
            ${papersHtml}
          </div>
        </div>

        <!-- 2. Progressive Explanation Pane -->
        <div class="tab-pane" id="tab-explanation">
          <div class="detail-text-block">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
              <h3 class="detail-section-title font-title" style="margin-bottom:0;">Depth of Concept</h3>
              <span class="badge-status ${this.activeMode}" style="background:var(--bg-tertiary); color:var(--cyan); border-color:var(--cyan); text-transform:uppercase;">${this.activeMode} Mode</span>
            </div>
            
            <div class="mode-details explorer-details ${this.activeMode === 'explorer' ? 'active' : ''}">
              <h4 style="color:#fff; margin-bottom:8px;"><i class="fa-solid fa-child" style="color:var(--green); margin-right:8px;"></i> ELI10 (Explain Like I'm 10)</h4>
              ${el10Content}
            </div>
            <div class="mode-details student-details ${this.activeMode === 'student' ? 'active' : ''}">
              <h4 style="color:#fff; margin-bottom:8px;"><i class="fa-solid fa-user-graduate" style="color:var(--cyan); margin-right:8px;"></i> Student Level Details</h4>
              ${undergradContent}
            </div>
            <div class="mode-details research-details ${this.activeMode === 'research' ? 'active' : ''}">
              <h4 style="color:#fff; margin-bottom:8px;"><i class="fa-solid fa-microscope" style="color:var(--purple); margin-right:8px;"></i> Advanced Formulation</h4>
              ${advancedContent}
            </div>
          </div>
        </div>

        <!-- 3. Attempts & Obstacles Pane -->
        <div class="tab-pane" id="tab-attempts">
          <div class="detail-text-block">
            <h3 class="detail-section-title font-title">Famous Research Approaches</h3>
            ${attemptsHtml}
          </div>
        </div>

        <!-- 4. Research Timeline Pane -->
        <div class="tab-pane" id="tab-history">
          <div class="detail-text-block">
            <h3 class="detail-section-title font-title">Key Milestones</h3>
            ${timelineHtml}
          </div>
        </div>

        <!-- 5. Connections Graph & Research Tree Pane -->
        <div class="tab-pane" id="tab-connections">
          <div class="detail-text-block" style="margin-bottom:0;">
            <h3 class="detail-section-title font-title">Research Connections Graph</h3>
            <p style="font-size:0.9rem; color:var(--text-secondary);">Click on any node to view concepts and prerequisites. Double-click a node to navigate directly to its related problem or theorem.</p>
            
            <div class="connections-graph-container" id="connections-graph-box">
              <canvas id="connections-canvas-element" class="connections-canvas"></canvas>
              <div id="connections-tooltip-box" class="connections-tooltip">
                <div class="connections-tooltip-title" id="connections-tooltip-title">Node Label</div>
                <div id="connections-tooltip-desc">Description of the mathematical concept.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind local tab toggle clicks
    mount.querySelectorAll('.detail-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        mount.querySelectorAll('.detail-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        mount.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
        const paneId = btn.dataset.pane;
        mount.querySelector(`#${paneId}`).classList.add('active');

        // Initialize connections graph when its tab is opened
        if (paneId === 'tab-connections') {
          App.initConnectionsGraph(problem);
        } else {
          App.destroyConnectionsGraph();
        }
      });
    });

    // Compile math equations in details slideout
    this.typesetMath(mount);
  },

  closeDetailSlideout() {
    App.destroyConnectionsGraph();
    const slideout = document.getElementById('details-slideout');
    if (slideout) {
      slideout.classList.remove('show');
      setTimeout(() => slideout.classList.add('hide'), 400);
    }
  },

  // ==========================================================================
  // MATHEMATICIANS ARCHIVE VIEW
  // ==========================================================================
  populateMathematiciansGrid() {
    this.renderMathematicians(window.mathematiciansData);
  },

  renderMathematicians(mathers) {
    const grid = document.getElementById('mathematicians-grid');
    if (!grid) return;

    if (mathers.length === 0) {
      grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">No mathematicians matched your filters.</div>`;
      return;
    }

    grid.innerHTML = mathers.map(m => `
      <div class="glass-card mathematician-card" onclick="App.openMathematicianDetail('${m.id}')">
        <div class="mather-avatar">
          <i class="fa-solid fa-user-tie"></i>
        </div>
        <h3 class="mather-name">${m.name}</h3>
        <span class="mather-years">${m.years}</span>
        <div class="mather-tags">
          ${m.researchAreas.map(area => `<span class="mather-tag">${area}</span>`).join('')}
        </div>
      </div>
    `).join('');
  },

  openMathematicianDetail(matherId) {
    const mather = window.mathematiciansData.find(m => m.id === matherId);
    if (!mather) return;

    const slideout = document.getElementById('details-slideout');
    const mount = document.getElementById('details-content-mount');
    if (!slideout || !mount) return;

    slideout.dataset.activeId = matherId;
    slideout.classList.remove('hide');
    setTimeout(() => slideout.classList.add('show'), 10);

    const papersHtml = mather.papers && mather.papers.length > 0
      ? mather.papers.map(p => `
          <div class="paper-item">
            <div>
              <div class="paper-title">${p.title}</div>
              <div class="paper-author">${mather.name} (${p.year})</div>
            </div>
          </div>
        `).join('')
      : `<p style="color:var(--text-muted); font-style:italic;">No major papers logged.</p>`;

    const relatedHtml = mather.relatedProblems && mather.relatedProblems.length > 0
      ? mather.relatedProblems.map(pId => {
          const prob = window.problemsData.find(p => p.id === pId);
          return prob ? `<button class="btn btn-secondary" onclick="App.openProblemDetail('${prob.id}')">${prob.title}</button>` : '';
        }).join('')
      : `<p style="color:var(--text-muted);">None linked.</p>`;

    mount.innerHTML = `
      <button class="slideout-close-btn" onclick="App.closeDetailSlideout()"><i class="fa-solid fa-xmark"></i></button>
      
      <div class="detail-header" style="text-align:center;">
        <div class="mather-avatar" style="width:120px; height:120px; font-size:3rem; margin:0 auto 16px;">
          <i class="fa-solid fa-user-tie"></i>
        </div>
        <h2 class="detail-title font-title text-glow" style="margin-bottom:4px;">${mather.name}</h2>
        <span style="color:var(--cyan); font-weight:bold; font-size:1rem;">${mather.years}</span>
        <div style="color:var(--text-muted); font-size:0.9rem; margin-top:4px;">Nationality: ${mather.nationality}</div>
      </div>

      <div class="detail-tabs">
        <button class="detail-tab-btn active" data-pane="math-bio">Biography</button>
        <button class="detail-tab-btn" data-pane="math-contributions">Contributions</button>
        <button class="detail-tab-btn" data-pane="math-history">Timeline</button>
      </div>

      <div class="detail-panes">
        <!-- Biography Pane -->
        <div class="tab-pane active" id="math-bio">
          <div class="detail-text-block">
            <h3 class="detail-section-title font-title">Overview</h3>
            <p style="font-size:1.1rem; line-height:1.7;">${mather.bio}</p>
          </div>
          <div class="detail-text-block">
            <h3 class="detail-section-title font-title">Related Research Problems</h3>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:8px;">
              ${relatedHtml}
            </div>
          </div>
        </div>

        <!-- Contributions Pane -->
        <div class="tab-pane" id="math-contributions">
          <div class="detail-text-block">
            <h3 class="detail-section-title font-title">Major Breakthroughs</h3>
            <p style="font-size:1.05rem; line-height:1.7;">${mather.contributions}</p>
          </div>
          <div class="detail-text-block">
            <h3 class="detail-section-title font-title">Significant Publications</h3>
            <div class="detail-papers-list">
              ${papersHtml}
            </div>
          </div>
        </div>

        <!-- Timeline Pane -->
        <div class="tab-pane" id="math-history">
          <div class="detail-text-block">
            <h3 class="detail-section-title font-title">Key Milestones</h3>
            <div class="detail-timeline-list">
              ${mather.timeline.map(t => `
                <div class="detail-timeline-item">
                  <div class="detail-timeline-year">${t.year}</div>
                  <div class="detail-timeline-desc">${t.event}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind sub-tabs
    mount.querySelectorAll('.detail-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        mount.querySelectorAll('.detail-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        mount.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
        const paneId = btn.dataset.pane;
        mount.querySelector(`#${paneId}`).classList.add('active');
      });
    });
  },

  // ==========================================================================
  // THEOREM EXPLORER POPULATION
  // ==========================================================================
  populateTheoremsGrid() {
    this.renderTheorems(window.theoremsData);
  },

  renderTheorems(theorems) {
    const grid = document.getElementById('theorems-grid');
    if (!grid) return;

    if (theorems.length === 0) {
      grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">No theorems matched your search.</div>`;
      return;
    }

    grid.innerHTML = theorems.map(t => `
      <div class="glass-card theorem-card" style="cursor:default;">
        <h3 class="card-title" style="color:var(--cyan);">${t.title}</h3>
        <div class="theorem-math-block">
          $${t.formula}$
        </div>
        <p style="font-size:0.95rem; margin-bottom:12px; color:#fff;"><strong>Intuition:</strong> ${t.eli10}</p>
        <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:16px;">${t.description}</p>
        <div style="border-top: 1px solid rgba(255,255,255,0.05); padding-top:12px; display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase;">Related Open Conjectures:</span>
          <div style="display:flex; gap:8px;">
            ${t.relatedProblems.map(pId => {
              const p = window.problemsData.find(prob => prob.id === pId);
              return p ? `<button class="btn btn-secondary" style="padding:4px 8px; font-size:0.7rem;" onclick="App.openProblemDetail('${p.id}')">${p.title}</button>` : '';
            }).join('')}
          </div>
        </div>
      </div>
    `).join('');

    this.typesetMath(grid);
  },

  // ==========================================================================
  // ROADMAPS PROGRESSION & VISUALIZATION
  // ==========================================================================
  populateRoadmaps() {
    const container = document.getElementById('roadmaps-list');
    if (!container) return;

    let html = '';
    for (const [id, r] of Object.entries(window.roadmapsData)) {
      html += `
        <div class="roadmap-card">
          <div class="roadmap-header">
            <h3 class="roadmap-title font-title text-glow">${r.title}</h3>
            <p class="roadmap-desc">${r.description}</p>
          </div>
          <div class="roadmap-nodes-container">
            ${r.steps.map((step, idx) => {
              const isCompleted = window.DashboardManager.state.completedRoadmapSteps[step.id] === true;
              const hasPrereqs = step.prereqs && step.prereqs.length > 0;
              const isUnlocked = !hasPrereqs || step.prereqs.every(pId => window.DashboardManager.state.completedRoadmapSteps[pId]);
              
              const connector = idx > 0 
                ? `<div class="roadmap-connector ${isUnlocked ? 'active' : ''}"><i class="fa-solid fa-chevron-right"></i></div>` 
                : '';

              let nodeClass = 'roadmap-node';
              if (isCompleted) nodeClass += ' completed';
              else if (isUnlocked) nodeClass += ' unlocked';

              return `
                ${connector}
                <div class="${nodeClass}" onclick="App.openRoadmapStepDetail('${step.id}', '${id}')">
                  <div class="node-title">${step.title}</div>
                  <div class="node-diff">${step.difficulty} • ${step.xp} XP</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    container.innerHTML = html;
  },

  openRoadmapStepDetail(stepId, roadmapId) {
    const roadmap = window.roadmapsData[roadmapId];
    const stepIndex = roadmap.steps.findIndex(s => s.id === stepId);
    const step = roadmap.steps[stepIndex];

    const isCompleted = window.DashboardManager.state.completedRoadmapSteps[stepId] === true;
    const hasPrereqs = step.prereqs && step.prereqs.length > 0;
    const isUnlocked = !hasPrereqs || step.prereqs.every(pId => window.DashboardManager.state.completedRoadmapSteps[pId]);

    const slideout = document.getElementById('details-slideout');
    const mount = document.getElementById('details-content-mount');
    if (!slideout || !mount) return;

    slideout.classList.remove('hide');
    setTimeout(() => slideout.classList.add('show'), 10);

    const completeBtnHtml = isCompleted
      ? `<span class="badge-status solved" style="background:rgba(0, 230, 118, 0.15); color:var(--green); border-color:var(--green);"><i class="fa-solid fa-check"></i> Mastered</span>`
      : isUnlocked
        ? `<button class="btn btn-primary" onclick="App.markStepComplete('${step.id}', '${roadmapId}')"><i class="fa-solid fa-graduation-cap"></i> Mark as Mastered (+${step.xp} XP)</button>`
        : `<span class="badge-status unsolved" style="background:rgba(255,255,255,0.05); color:var(--text-muted); border-color:var(--text-muted);"><i class="fa-solid fa-lock"></i> Prerequisites Locked</span>`;

    let explanationHtml = `<p style="font-size:1.05rem; line-height:1.7; color:var(--text-secondary);">${step.desc}</p>`;
    
    // Add links to final open problems if linked
    if (step.problemId) {
      explanationHtml += `
        <div style="margin-top:24px; padding:20px; background:rgba(0,242,254,0.05); border:1px solid var(--cyan); border-radius:12px;">
          <h4 style="color:#fff; margin-bottom:8px;">Target Unsolved Mystery</h4>
          <p style="font-size:0.9rem; margin-bottom:16px;">Mastering this path unlocks the advanced details and visual tools for the target problem.</p>
          <button class="btn btn-primary" onclick="App.openProblemDetail('${step.problemId}')">Go to ${window.problemsData.find(p => p.id === step.problemId).title}</button>
        </div>
      `;
    }

    mount.innerHTML = `
      <button class="slideout-close-btn" onclick="App.closeDetailSlideout()"><i class="fa-solid fa-xmark"></i></button>
      
      <div class="detail-header">
        <span class="detail-category">${roadmap.title} — Topic #${stepIndex + 1}</span>
        <h2 class="detail-title font-title text-glow">${step.title}</h2>
        <div class="detail-meta">
          <span class="badge-difficulty ${step.difficulty.toLowerCase()}">${step.difficulty}</span>
          ${completeBtnHtml}
        </div>
      </div>

      <div class="detail-text-block" style="margin-top:40px;">
        <h3 class="detail-section-title font-title">Core Topic Concept</h3>
        ${explanationHtml}
      </div>
    `;

    this.typesetMath(mount);
  },

  markStepComplete(stepId, roadmapId) {
    window.DashboardManager.completeRoadmapStep(stepId, roadmapId);
    
    // Close panel
    this.closeDetailSlideout();

    // Re-render roadmaps
    this.populateRoadmaps();
  },

  // ==========================================================================
  // MATHEMATICAL TIMELINE SCROLLER
  // ==========================================================================
  populateTimeline() {
    const markers = document.getElementById('timeline-year-markers');
    const slider = document.getElementById('timeline-slider');
    if (!markers || !slider) return;

    // Load markers
    markers.innerHTML = window.timelineData.map((t, idx) => `
      <div class="year-marker ${idx === 0 ? 'active' : ''}" onclick="App.setTimelineIndex(${idx})">${t.yearStr}</div>
    `).join('');

    // Bind slider input
    slider.addEventListener('input', (e) => {
      this.setTimelineIndex(parseInt(e.target.value));
    });

    // Initial render
    this.renderTimelineCard(0);
  },

  setTimelineIndex(index) {
    const slider = document.getElementById('timeline-slider');
    if (slider) slider.value = index;

    // Highlight markers
    const markers = document.querySelectorAll('.year-marker');
    markers.forEach((m, idx) => {
      if (idx === index) m.classList.add('active');
      else m.classList.remove('active');
    });

    this.renderTimelineCard(index);
  },

  renderTimelineCard(index) {
    const display = document.getElementById('timeline-display-area');
    if (!display) return;

    const data = window.timelineData[index];
    if (!data) return;

    let relatedBtnHtml = '';
    if (data.relatedProblemId) {
      const prob = window.problemsData.find(p => p.id === data.relatedProblemId);
      if (prob) {
        relatedBtnHtml = `<button class="btn btn-primary" onclick="App.openProblemDetail('${prob.id}')"><i class="fa-solid fa-circle-question"></i> View Problem: ${prob.title}</button>`;
      }
    } else if (data.relatedTheoremId) {
      const theo = window.theoremsData.find(t => t.id === data.relatedTheoremId);
      if (theo) {
        relatedBtnHtml = `<button class="btn btn-primary" onclick="window.location.hash='#theorems'"><i class="fa-solid fa-scroll"></i> View Theorem: ${theo.title}</button>`;
      }
    }

    display.innerHTML = `
      <div class="glass-card timeline-card">
        <div class="timeline-card-header">
          <span class="timeline-year">${data.yearStr}</span>
          <span class="timeline-epoch">${data.category}</span>
        </div>
        <h3 class="timeline-card-title font-title">${data.title}</h3>
        <p class="timeline-mather"><i class="fa-solid fa-user-circle"></i> Champion: <strong>${data.mathematician}</strong></p>
        <p class="timeline-desc">${data.desc}</p>
        <div style="margin-top:20px; display:flex; gap:12px;">
          ${relatedBtnHtml}
          <button class="btn btn-secondary" onclick="App.searchMathematician('${data.mathematician}')"><i class="fa-solid fa-user-graduate"></i> Search Scholar</button>
        </div>
      </div>
    `;
  },

  searchMathematician(name) {
    // Navigate to archive
    window.location.hash = '#mathematicians';
    const searchInput = document.getElementById('global-search');
    if (searchInput) {
      // Find matching scholar ID
      const m = window.mathematiciansData.find(mather => mather.name.includes(name) || name.includes(mather.name));
      if (m) {
        setTimeout(() => this.openMathematicianDetail(m.id), 100);
      }
    }
  },

  // ==========================================================================
  // VISUALIZERS SYSTEM CONTROLLER
  // ==========================================================================
  populateVisualizersGrid() {
    const container = document.getElementById('visualizer-menu');
    if (!container) return;

    const list = [
      { id: "prime-visualizer", title: "Prime Number Visualizer", icon: "fa-calculator", desc: "Animate the Sieve of Eratosthenes and graph prime counting distributions." },
      { id: "ulam-spiral", title: "Ulam Spiral Explorer", icon: "fa-vortex", desc: "Zoom and drag a canvas grid showing the diagonal alignments of primes." },
      { id: "collatz-simulator", title: "Collatz Sequence Simulator", icon: "fa-chart-line", desc: "Inspect trajectory stopping paths and loops for any positive integer orbit." },
      { id: "graph-coloring", title: "Graph Coloring Playground", icon: "fa-circle-nodes", desc: "Add vertices/edges to test graph boundaries and calculate chromatic limits." },
      { id: "riemann-zeta", title: "Riemann Zeta Explorer", icon: "fa-wave-square", desc: "Trace complex deforms of the critical line $Re(s)=1/2$ wrapping around zero." },
      { id: "fractal-explorer", title: "Fractal Explorer", icon: "fa-shapes", desc: "Inspect coordinates of Mandelbrot and Julia boundary coordinates." },
      { id: "topology-demo", title: "Topology Demonstrations", icon: "fa-cube", desc: "Rotate projected 3D topological manifolds like Möbius strips and tori." },
      { id: "fluid-dynamics", title: "Fluid Dynamics Simulator", icon: "fa-wind", desc: "Interact with Navier-Stokes velocity vectors and smoke flows." },
      { id: "probability-lab", title: "Probability Experiment Lab", icon: "fa-dice", desc: "Release beads down a physical pegboard to view binomial distributions." }
    ];

    container.innerHTML = list.map(v => `
      <div class="glass-card" onclick="App.launchVisualizer('${v.id}', '${v.title}')" style="display:flex; flex-direction:column; gap:12px;">
        <div style="width:48px; height:48px; border-radius:8px; background:rgba(0, 242, 254, 0.1); border:1px solid rgba(0, 242, 254, 0.2); display:flex; justify-content:center; align-items:center; font-size:1.5rem; color:var(--cyan);">
          <i class="fa-solid ${v.icon}"></i>
        </div>
        <h3 class="card-title" style="font-size:1.15rem; margin-bottom:0;">${v.title}</h3>
        <p style="font-size:0.85rem; color:var(--text-secondary); margin:0;">${v.desc}</p>
        <div style="margin-top:8px; display:flex; justify-content:flex-end;">
          <span class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;">Open Lab <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </div>
    `).join('');
  },

  launchVisualizer(visId, visTitle) {
    // Navigate to visualizers panel if not already there
    window.location.hash = '#visualizers';

    // Hide selection menu, show playground
    const menu = document.getElementById('visualizer-menu');
    const playground = document.getElementById('visualizer-playground-container');
    const titleEl = document.getElementById('current-visualizer-title');
    const mount = document.getElementById('visualizer-mount');

    if (!menu || !playground || !titleEl || !mount) return;

    // Reset mount area
    this.closeActiveVisualizer();

    menu.classList.add('hide');
    playground.classList.remove('hide');
    titleEl.textContent = visTitle;

    // Run initializer if present in window.visualizerRegistry
    const initializer = window.visualizerRegistry[visId];
    if (initializer && typeof initializer.init === 'function') {
      try {
        initializer.init(mount);
        this.activeVisualizerId = visId;
        this.activeVisualizerInstance = initializer;
      } catch (err) {
        console.error(`Error initializing visualizer: ${visId}`, err);
        mount.innerHTML = `<div style="padding:40px; color:var(--orange);">Error loading visualizer canvas.</div>`;
      }
    } else {
      mount.innerHTML = `<div style="padding:40px; color:var(--text-muted); text-align:center;">Visualizer code module "${visId}" not registered yet.</div>`;
    }
  },

  closeActiveVisualizer() {
    // Clean up animation frames/timers in active instance
    if (this.activeVisualizerInstance && typeof this.activeVisualizerInstance.destroy === 'function') {
      try {
        this.activeVisualizerInstance.destroy();
      } catch (err) {
        console.error("Error destroying visualizer instance", err);
      }
    }
    
    this.activeVisualizerId = null;
    this.activeVisualizerInstance = null;

    const menu = document.getElementById('visualizer-menu');
    const playground = document.getElementById('visualizer-playground-container');
    const mount = document.getElementById('visualizer-mount');

    if (menu) menu.classList.remove('hide');
    if (playground) playground.classList.add('hide');
    if (mount) mount.innerHTML = '';
  },

  // ==========================================================================
  // MATHEMATICS TYPESETTING HELPER (KaTeX BINDER)
  // ==========================================================================
  typesetMath(element) {
    if (window.renderMathInElement) {
      // Small timeout to allow nodes to bind fully to DOM
      setTimeout(() => {
        window.renderMathInElement(element, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      }, 50);
    }
  },

  initConnectionsGraph(problem) {
    this.destroyConnectionsGraph();

    const canvas = document.getElementById('connections-canvas-element');
    const container = document.getElementById('connections-graph-box');
    if (!canvas || !container) return;

    // Sizing
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;

    const ctx = canvas.getContext('2d');
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    const isMobile = canvas.width < 600;
    const scaleFactor = isMobile ? Math.max(0.55, canvas.width / 600) : 1;

    const nodes = problem.connections.nodes.map(n => ({
      ...n,
      drawX: cx + n.x * scaleFactor,
      drawY: cy + n.y * scaleFactor,
      radius: (n.id.includes('root') ? 24 : 18) * (isMobile ? 0.8 : 1)
    }));

    const links = problem.connections.links.map(l => ({
      source: nodes.find(n => n.id === l.source),
      target: nodes.find(n => n.id === l.target)
    })).filter(l => l.source && l.target);

    let activeNode = null;
    let dragNode = null;
    let offsetX = 0;
    let offsetY = 0;

    const tooltip = document.getElementById('connections-tooltip-box');
    const tooltipTitle = document.getElementById('connections-tooltip-title');
    const tooltipDesc = document.getElementById('connections-tooltip-desc');

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw background grid subtly
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 0.5;
      for (let x = 0; x < canvas.width; x += 30) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 30) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      // Draw Links
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1.5;
      links.forEach(l => {
        ctx.beginPath();
        ctx.moveTo(l.source.drawX, l.source.drawY);
        ctx.lineTo(l.target.drawX, l.target.drawY);
        ctx.stroke();
      });

      // Draw Nodes
      nodes.forEach(n => {
        let fill = 'var(--bg-tertiary)';
        let stroke = 'var(--glass-border)';

        if (n.id.includes('root')) {
          fill = 'rgba(0, 242, 254, 0.15)';
          stroke = 'var(--cyan)';
        } else if (n.type === 'theorem') {
          fill = 'rgba(177, 0, 255, 0.15)';
          stroke = 'var(--purple)';
        } else if (n.type === 'problem') {
          fill = 'rgba(255, 215, 0, 0.15)';
          stroke = 'var(--gold)';
        }

        const isHovered = activeNode && activeNode.id === n.id;
        if (isHovered) {
          stroke = '#fff';
          ctx.shadowBlur = 15;
          ctx.shadowColor = n.id.includes('root') ? 'var(--cyan)' : (n.type === 'theorem' ? 'var(--purple)' : 'var(--gold)');
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = isHovered ? 2.5 : 1.5;
        
        ctx.beginPath();
        ctx.arc(n.drawX, n.drawY, n.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0; // reset

        ctx.fillStyle = isHovered ? '#fff' : 'var(--text-primary)';
        ctx.font = `bold ${n.radius > 20 ? '11px' : '9px'} var(--font-family-title)`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        const words = n.label.split(' ');
        if (words.length > 1 && n.radius > 15) {
          ctx.fillText(words.slice(0, Math.ceil(words.length / 2)).join(' '), n.drawX, n.drawY - 5);
          ctx.fillText(words.slice(Math.ceil(words.length / 2)).join(' '), n.drawX, n.drawY + 5);
        } else {
          ctx.fillText(n.label, n.drawX, n.drawY);
        }
      });
    };

    const getHitNode = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      for (let i = 0; i < Math.min(nodes.length, 100); i++) {
        const n = nodes[i];
        const dist = Math.hypot(n.drawX - x, n.drawY - y);
        if (dist <= n.radius + 5) {
          return n;
        }
      }
      return null;
    };

    const onMouseDown = (e) => {
      const hit = getHitNode(e.clientX, e.clientY);
      if (hit) {
        dragNode = hit;
        canvas.style.cursor = 'grabbing';
        const rect = canvas.getBoundingClientRect();
        offsetX = e.clientX - rect.left - hit.drawX;
        offsetY = e.clientY - rect.top - hit.drawY;

        activeNode = hit;
        showTooltip(hit);
        draw();
      }
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      if (dragNode) {
        dragNode.drawX = mouseX - offsetX;
        dragNode.drawY = mouseY - offsetY;
        draw();
      } else {
        const hit = getHitNode(e.clientX, e.clientY);
        if (hit !== activeNode) {
          activeNode = hit;
          if (hit) {
            showTooltip(hit);
            canvas.style.cursor = 'pointer';
          } else {
            hideTooltip();
            canvas.style.cursor = 'grab';
          }
          draw();
        }
      }
    };

    const onMouseUp = () => {
      dragNode = null;
      canvas.style.cursor = activeNode ? 'pointer' : 'grab';
    };

    const onDblClick = (e) => {
      const hit = getHitNode(e.clientX, e.clientY);
      if (hit && hit.linkId) {
        App.closeDetailSlideout();
        if (window.problemsData.some(p => p.id === hit.linkId)) {
          setTimeout(() => App.openProblemDetail(hit.linkId), 450);
        } else if (window.theoremsData.some(t => t.id === hit.linkId)) {
          window.location.hash = '#theorems';
        }
      }
    };

    const showTooltip = (node) => {
      if (!tooltip || !tooltipTitle || !tooltipDesc) return;
      tooltipTitle.innerHTML = `<span>${node.label}</span> <span style="font-size:0.7rem; color:var(--gold); text-transform:uppercase;">${node.type}</span>`;
      
      let linkNote = '';
      if (node.linkId) {
        linkNote = `<div style="margin-top:4px; font-size:0.75rem; color:var(--cyan); font-weight:bold;"><i class="fa-solid fa-angles-right"></i> Double-click to navigate</div>`;
      }
      
      tooltipDesc.innerHTML = `${node.desc}${linkNote}`;
      tooltip.classList.add('show');
    };

    const hideTooltip = () => {
      if (tooltip) tooltip.classList.remove('show');
    };

    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('dblclick', onDblClick);

    this.connectionsGraphInstance = {
      canvas,
      onMouseDown,
      onMouseMove,
      onMouseUp,
      onDblClick
    };

    canvas.style.cursor = 'grab';
    draw();
  },

  destroyConnectionsGraph() {
    if (this.connectionsGraphInstance) {
      const { canvas, onMouseDown, onMouseMove, onMouseUp, onDblClick } = this.connectionsGraphInstance;
      if (canvas) {
        canvas.removeEventListener('mousedown', onMouseDown);
        canvas.removeEventListener('mousemove', onMouseMove);
        canvas.removeEventListener('mouseup', onMouseUp);
        canvas.removeEventListener('dblclick', onDblClick);
      }
      this.connectionsGraphInstance = null;
    }
  }
};

window.App = App;

// Bootstrap Application
window.addEventListener('DOMContentLoaded', () => {
  App.init();
});
