(() => {
  const grid = document.getElementById('projectGrid');
  const filters = document.getElementById('projectFilters');
  if (!grid || !filters) return;

  const projects = [
    {
      category: 'powerbi',
      title: 'HR Attrition & Workforce Analytics',
      tag: 'Power BI · DAX · Interactive Web Dashboard',
      description: 'Explore attrition by department, tenure, gender and overtime using a synthetic workforce dataset, dynamic KPI cards, charts and slicers.',
      repo: 'https://github.com/NikitaGulia/HR-Attrition-Workforce-Analytics-Dashboard',
      dashboard: 'https://nikitagulia.github.io/HR-Attrition-Workforce-Analytics-Dashboard/dashboard/',
      color: '#34d399',
      metric: '30 synthetic records',
      finding: '73% early-tenure sample attrition'
    },
    {
      category: 'python-pandas',
      title: 'Sales Performance Analytics',
      tag: 'Python-ready CSV · DAX · Interactive Dashboard',
      description: 'Analyze revenue, gross profit, margin, product mix and regional trends with responsive KPI cards, charts and interactive filters.',
      repo: 'https://github.com/NikitaGulia/Sales-Performance-Analytics',
      dashboard: 'https://nikitagulia.github.io/Sales-Performance-Analytics/dashboard/',
      color: '#c4a5fd',
      metric: '36 synthetic order lines',
      finding: '36.5% sample gross margin'
    }
  ];

  filters.innerHTML = '';
  const filterNames = { all: 'All projects', powerbi: 'Power BI', 'python-pandas': 'Python & Analytics' };
  Object.entries(filterNames).forEach(([category, label], index) => {
    const button = document.createElement('button');
    button.className = `filter-btn${index === 0 ? ' active' : ''}`;
    button.dataset.filter = category;
    button.textContent = `${label} (${category === 'all' ? projects.length : projects.filter(p => p.category === category).length})`;
    button.addEventListener('click', () => {
      filters.querySelectorAll('.filter-btn').forEach(item => item.classList.toggle('active', item === button));
      grid.querySelectorAll('.project-card').forEach(card => {
        const visible = category === 'all' || card.dataset.category === category;
        card.classList.toggle('hidden-card', !visible);
        if (visible) card.classList.add('entering');
      });
    });
    filters.appendChild(button);
  });

  grid.innerHTML = '';
  projects.forEach(project => {
    const card = document.createElement('article');
    card.className = 'project-card rounded-xl overflow-hidden flex flex-col justify-between';
    card.dataset.category = project.category;
    card.innerHTML = `
      <div>
        <div class="project-thumb" style="display:grid;place-items:center;background:radial-gradient(ellipse at 50% 120%,${project.color}25,transparent 65%),#090807">
          <div style="width:84%;padding:14px;border:1px solid #332a36;border-radius:12px;background:#111014;box-shadow:0 12px 30px #0008">
            <div style="display:flex;justify-content:space-between;color:#b9aaa3;font-size:9px;letter-spacing:.1em;text-transform:uppercase"><span>${project.title}</span><span style="color:${project.color}">LIVE DEMO</span></div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:12px 0">
              <div style="padding:8px;background:#1a171c;border-radius:6px"><small style="display:block;color:#938993;font-size:8px">DATASET</small><b style="font-size:11px;color:#f4f3ee">${project.metric}</b></div>
              <div style="padding:8px;background:#1a171c;border-radius:6px"><small style="display:block;color:#938993;font-size:8px">KEY SIGNAL</small><b style="font-size:11px;color:${project.color}">${project.finding}</b></div>
              <div style="padding:8px;background:#1a171c;border-radius:6px"><small style="display:block;color:#938993;font-size:8px">FILTERS</small><b style="font-size:11px;color:#f4f3ee">Interactive</b></div>
            </div>
            <div style="height:38px;display:flex;align-items:end;gap:6px;border-bottom:1px solid #463c47;padding:0 6px">${[34,59,46,74,55,92,68,82].map((height, i) => `<i style="height:${height}%;flex:1;background:linear-gradient(180deg,${project.color},#e5383b);border-radius:3px 3px 0 0;opacity:${.55 + i * .06}"></i>`).join('')}</div>
          </div>
        </div>
        <div class="p-5"><div class="flex flex-wrap gap-1.5 mb-3"><span class="bg-amber-950/40 text-amber-400 text-[10px] px-2 py-1 rounded border border-amber-900/50 font-bold">${project.tag}</span></div><h3 class="text-lg font-bold text-white">${project.title}</h3><p class="text-sm text-gray-400 mt-2">${project.description}</p></div>
      </div>
      <div class="p-5 pt-0 project-actions"><a href="${project.dashboard}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center bg-[#e5383b] hover:bg-[#ba181b] text-white transition">Open dashboard ↗</a><a href="${project.repo}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center bg-[#2b1f1d] hover:bg-[#e5383b] hover:text-white text-gray-300 transition">GitHub repository ↗</a></div>`;
    grid.appendChild(card);
  });
})();
