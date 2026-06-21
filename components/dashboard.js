// ==========================================================================
// CONJECTURA — DASHBOARD MANAGEMENT COMPONENT
// ==========================================================================

const DashboardManager = {
  // Initial state
  state: {
    xp: 0,
    level: 1,
    title: "Initiate Learner",
    bookmarks: [], // Array of problem IDs
    readingHistory: [], // Array of problem IDs (ordered last viewed first, max 5)
    completedRoadmapSteps: {}, // Map of step ID -> true
    completedRoadmaps: [] // Array of roadmap IDs
  },

  init() {
    this.loadState();
    this.render();
  },

  // Persistence
  loadState() {
    const saved = localStorage.getItem('conjectura_user_state');
    if (saved) {
      try {
        this.state = { ...this.state, ...JSON.parse(saved) };
        this.calculateLevel();
      } catch (e) {
        console.error("Error parsing user state", e);
      }
    } else {
      this.saveState();
    }
  },

  saveState() {
    localStorage.setItem('conjectura_user_state', JSON.stringify(this.state));
  },

  // State Mutators
  addXP(amount) {
    this.state.xp += amount;
    const oldLevel = this.state.level;
    this.calculateLevel();
    this.saveState();
    
    if (this.state.level > oldLevel) {
      this.showLevelUpNotification();
    }
    
    this.render();
  },

  calculateLevel() {
    // Basic level calculation: each level requires 100 XP * level
    // Level 1: 0 - 99 XP
    // Level 2: 100 XP
    // Level 3: 300 XP
    // Level 4: 600 XP, etc.
    let xpNeeded = 100;
    let lvl = 1;
    let tempXp = this.state.xp;
    
    while (tempXp >= xpNeeded) {
      tempXp -= xpNeeded;
      lvl++;
      xpNeeded = 100 * lvl;
    }
    
    this.state.level = lvl;
    
    // Assign titles based on level
    const titles = [
      "Initiate Learner",
      "Arithmetic Apprentice",
      "Algebra Associate",
      "Calculus Calculator",
      "Topology Explorer",
      "Euler Disciple",
      "Riemann Researcher",
      "Hilbert Master",
      "Gödel Logician",
      "Poincaré Pioneer",
      "Field Medalist Candidate"
    ];
    
    this.state.title = titles[Math.min(lvl - 1, titles.length - 1)];
  },

  toggleBookmark(problemId) {
    const index = this.state.bookmarks.indexOf(problemId);
    let added = false;
    if (index === -1) {
      this.state.bookmarks.push(problemId);
      added = true;
      this.addXP(10); // Reward bookmarking
    } else {
      this.state.bookmarks.splice(index, 1);
    }
    this.saveState();
    this.render();
    return added;
  },

  addToHistory(problemId) {
    // Remove if already in list to put it at the front
    const index = this.state.readingHistory.indexOf(problemId);
    if (index !== -1) {
      this.state.readingHistory.splice(index, 1);
    }
    
    this.state.readingHistory.unshift(problemId);
    
    // Cap at 5 history items
    if (this.state.readingHistory.length > 5) {
      this.state.readingHistory.pop();
    }
    
    this.addXP(5); // Reward reading
    this.saveState();
    this.render();
  },

  completeRoadmapStep(stepId, roadmapId) {
    if (!this.state.completedRoadmapSteps[stepId]) {
      this.state.completedRoadmapSteps[stepId] = true;
      
      // Find step details for XP reward
      const roadmap = window.roadmapsData[roadmapId];
      if (roadmap) {
        const step = roadmap.steps.find(s => s.id === stepId);
        if (step) {
          this.addXP(step.xp || 15);
        }
        
        // Check if entire roadmap is completed
        const allCompleted = roadmap.steps.every(s => this.state.completedRoadmapSteps[s.id]);
        if (allCompleted && !this.state.completedRoadmaps.includes(roadmapId)) {
          this.state.completedRoadmaps.push(roadmapId);
          this.addXP(100); // Massive bonus for completing a full path!
          this.showRoadmapCompletedNotification(roadmap.title);
        }
      }
      
      this.saveState();
      this.render();
    }
  },

  // Notifications UI
  showLevelUpNotification() {
    const notif = document.createElement('div');
    notif.className = 'glass-card level-up-popup animate-pulse';
    notif.innerHTML = `
      <div style="display:flex; align-items:center; gap: 16px;">
        <i class="fa-solid fa-trophy" style="color:var(--gold); font-size:2rem;"></i>
        <div>
          <h3 class="font-title text-glow" style="color:var(--cyan);">LEVEL UP!</h3>
          <p>You are now a <strong>Lvl ${this.state.level} ${this.state.title}</strong></p>
        </div>
      </div>
    `;
    notif.style.position = 'fixed';
    notif.style.bottom = '24px';
    notif.style.right = '24px';
    notif.style.zIndex = '999';
    notif.style.border = '1px solid var(--gold)';
    notif.style.boxShadow = 'var(--glow-gold)';
    notif.style.padding = '20px';
    
    document.body.appendChild(notif);
    
    setTimeout(() => {
      notif.style.transition = 'opacity 0.5s';
      notif.style.opacity = '0';
      setTimeout(() => notif.remove(), 500);
    }, 4000);
  },

  showRoadmapCompletedNotification(roadmapTitle) {
    const notif = document.createElement('div');
    notif.className = 'glass-card level-up-popup';
    notif.innerHTML = `
      <div style="display:flex; align-items:center; gap: 16px;">
        <i class="fa-solid fa-graduation-cap" style="color:var(--cyan); font-size:2rem;"></i>
        <div>
          <h3 class="font-title text-glow" style="color:var(--cyan);">PATH COMPLETED!</h3>
          <p>You mastered <strong>${roadmapTitle}</strong> (+100 XP)</p>
        </div>
      </div>
    `;
    notif.style.position = 'fixed';
    notif.style.bottom = '24px';
    notif.style.right = '24px';
    notif.style.zIndex = '999';
    notif.style.border = '1px solid var(--cyan)';
    notif.style.boxShadow = 'var(--glow-cyan)';
    notif.style.padding = '20px';
    
    document.body.appendChild(notif);
    
    setTimeout(() => {
      notif.style.transition = 'opacity 0.5s';
      notif.style.opacity = '0';
      setTimeout(() => notif.remove(), 500);
    }, 4000);
  },

  // UI Renderer
  render() {
    const container = document.getElementById('view-dashboard');
    if (!container) return;

    // Calculate level metrics
    let xpNeeded = 100;
    let tempXp = this.state.xp;
    let lvl = 1;
    while (tempXp >= xpNeeded) {
      tempXp -= xpNeeded;
      lvl++;
      xpNeeded = 100 * lvl;
    }
    const percent = Math.min((tempXp / xpNeeded) * 100, 100);

    // Get bookmarks data
    const bookmarkedProblems = window.problemsData.filter(p => this.state.bookmarks.includes(p.id));
    const bookmarkedListHtml = bookmarkedProblems.length > 0 
      ? bookmarkedProblems.map(p => `
          <div class="list-item-row">
            <span class="list-item-title" onclick="App.openProblemDetail('${p.id}')">${p.title}</span>
            <div class="star-rating" style="font-size:0.75rem;">${'★'.repeat(p.difficultyStars)}${'☆'.repeat(5 - p.difficultyStars)}</div>
          </div>
        `).join('')
      : `<p style="color:var(--text-muted); font-style:italic;">No saved conjectures yet. Bookmark problems to study them later.</p>`;

    // Get reading history
    const historyProblems = this.state.readingHistory
      .map(id => window.problemsData.find(p => p.id === id))
      .filter(p => p !== undefined);
      
    const historyListHtml = historyProblems.length > 0
      ? historyProblems.map(p => `
          <div class="list-item-row">
            <span class="list-item-title" onclick="App.openProblemDetail('${p.id}')">${p.title}</span>
            <span class="badge-status ${p.status.toLowerCase()}">${p.status}</span>
          </div>
        `).join('')
      : `<p style="color:var(--text-muted); font-style:italic;">Your history is empty. Start exploring mathematics hubs!</p>`;

    // Get active roadmap progress
    let roadmapsHtml = '';
    for (const [id, roadmap] of Object.entries(window.roadmapsData)) {
      const totalSteps = roadmap.steps.length;
      const completedSteps = roadmap.steps.filter(s => this.state.completedRoadmapSteps[s.id]).length;
      const roadmapPercent = Math.round((completedSteps / totalSteps) * 100);
      
      roadmapsHtml += `
        <div style="background:rgba(255,255,255,0.02); border:1px solid var(--glass-border); border-radius:12px; padding:16px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <h4 style="color:#fff; font-size:1rem; margin-bottom:4px;">${roadmap.title}</h4>
            <span style="font-size:0.8rem; color:var(--text-secondary);">${completedSteps} of ${totalSteps} topics mastered</span>
          </div>
          <div style="text-align:right;">
            <span class="text-glow-cyan" style="font-weight:bold; color:var(--cyan); font-family:var(--font-family-title);">${roadmapPercent}%</span>
            <div style="width:100px; height:6px; background:var(--bg-primary); border-radius:3px; margin-top:6px; overflow:hidden;">
              <div style="width:${roadmapPercent}%; height:100%; background:linear-gradient(90deg, var(--cyan), var(--purple));"></div>
            </div>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="view-header">
        <h1 class="view-title font-title text-glow">Personal Dashboard</h1>
        <p class="view-subtitle">Welcome back, explorer. Here is your mathematical progress tracker, bookmark archive, and active learning paths.</p>
      </div>

      <div class="dashboard-layout">
        <!-- Left Column: User details & history -->
        <div class="dashboard-column">
          <!-- User Profile Card -->
          <div class="glass-card" style="display:flex; flex-direction:column; gap:20px; cursor:default;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
              <div>
                <span style="font-size:0.8rem; text-transform:uppercase; letter-spacing:1px; color:var(--cyan);">Mathematical Standing</span>
                <h2 class="font-title text-glow" style="font-size:1.8rem; color:#fff; margin-top:4px;">Lvl ${this.state.level} — ${this.state.title}</h2>
              </div>
              <div style="text-align:right;">
                <span style="color:var(--text-secondary); font-size:0.9rem;">Total Experience</span>
                <p style="font-family:var(--font-family-title); font-size:1.2rem; font-weight:bold; color:var(--purple); text-shadow:var(--glow-purple);">${this.state.xp} XP</p>
              </div>
            </div>
            
            <!-- XP Progress Bar -->
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.8rem; color:var(--text-secondary); margin-bottom:8px;">
                <span>Progress to Level ${this.state.level + 1}</span>
                <span>${tempXp} / ${xpNeeded} XP</span>
              </div>
              <div style="width:100%; height:10px; background:var(--bg-primary); border-radius:5px; overflow:hidden; border:1px solid rgba(255,255,255,0.05);">
                <div style="width:${percent}%; height:100%; background:linear-gradient(90deg, var(--cyan), var(--purple)); box-shadow:var(--glow-cyan);"></div>
              </div>
            </div>
          </div>

          <!-- Stats Summary widgets -->
          <div class="stats-grid">
            <div class="glass-card stat-widget" style="cursor:default;">
              <span class="stat-val">${this.state.bookmarks.length}</span>
              <span class="stat-label">Saved Mysteries</span>
            </div>
            <div class="glass-card stat-widget" style="cursor:default;">
              <span class="stat-val">${this.state.completedRoadmaps.length}</span>
              <span class="stat-label">Paths Mastered</span>
            </div>
            <div class="glass-card stat-widget" style="cursor:default;">
              <span class="stat-val">${Object.keys(this.state.completedRoadmapSteps).length}</span>
              <span class="stat-label">Topics Solved</span>
            </div>
          </div>

          <!-- Recent Reading History -->
          <div class="glass-card list-widget" style="cursor:default;">
            <h3 class="font-title text-glow-cyan" style="font-size:1.1rem; margin-bottom:16px; border-bottom:1px solid var(--glass-border); padding-bottom:8px;">
              <i class="fa-solid fa-clock-rotate-left"></i> Quick Resume
            </h3>
            ${historyListHtml}
          </div>
        </div>

        <!-- Right Column: Bookmarks & Active paths -->
        <div class="dashboard-column">
          <!-- Saved Conjectures -->
          <div class="glass-card list-widget" style="cursor:default;">
            <h3 class="font-title text-glow" style="font-size:1.1rem; margin-bottom:16px; border-bottom:1px solid var(--glass-border); padding-bottom:8px; color:var(--gold);">
              <i class="fa-solid fa-bookmark"></i> Bookmarked Conjectures
            </h3>
            ${bookmarkedListHtml}
          </div>

          <!-- Active Learning Trails -->
          <div class="glass-card" style="cursor:default;">
            <h3 class="font-title text-glow-purple" style="font-size:1.1rem; margin-bottom:16px; border-bottom:1px solid var(--glass-border); padding-bottom:8px;">
              <i class="fa-solid fa-graduation-cap"></i> Learning Trails
            </h3>
            ${roadmapsHtml}
          </div>
        </div>
      </div>
    `;
  }
};

window.DashboardManager = DashboardManager;
