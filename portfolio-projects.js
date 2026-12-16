(() => {
  const grid = document.getElementById('projectGrid');
  const filters = document.getElementById('projectFilters');
  if (!grid || !filters) return;

  const projects = [
    {
      category: 'workforce',
      title: 'HR Attrition & Workforce Analytics',
      tag: 'Workforce Analytics · DAX · Interactive Web Dashboard',
      description: 'Explore attrition by department, tenure, gender and overtime using a synthetic workforce dataset, dynamic KPI cards, charts and slicers.',
      repo: 'https://github.com/NikitaGulia/HR-Attrition-Workforce-Analytics-Dashboard',
      dashboard: 'https://nikitagulia.github.io/HR-Attrition-Workforce-Analytics-Dashboard/dashboard/',
      screenshot: 'https://raw.githubusercontent.com/NikitaGulia/HR-Attrition-Workforce-Analytics-Dashboard/main/screenshots/dashboard-overview.png',
      color: '#34d399',
    },
    {
      category: 'python-pandas',
      title: 'Sales Performance Analytics',
      tag: 'Python · DAX · Interactive Dashboard',
      description: 'Analyze revenue, gross profit, margin, product mix and regional trends with responsive KPI cards, charts and interactive filters.',
      repo: 'https://github.com/NikitaGulia/Sales-Performance-Analytics',
      dashboard: 'https://nikitagulia.github.io/Sales-Performance-Analytics/dashboard/',
      screenshot: 'https://raw.githubusercontent.com/NikitaGulia/Sales-Performance-Analytics/main/screenshots/dashboard-overview.png',
      color: '#c4a5fd'
    }
  ];

  filters.innerHTML = '';
  const filterNames = { all: 'All projects', workforce: 'Workforce Analytics', 'python-pandas': 'Python & Analytics' };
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
        <div class="project-thumb" style="position:relative;background:radial-gradient(ellipse at 50% 120%,${project.color}25,transparent 65%),#090807">
          <img src="${project.screenshot}" alt="${project.title} interactive dashboard screenshot" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:top;opacity:.92">
          <span style="position:absolute;right:10px;top:10px;padding:5px 8px;border:1px solid ${project.color}66;border-radius:999px;background:#0d0b0add;color:${project.color};font-size:8px;letter-spacing:.12em;font-weight:800">LIVE DASHBOARD</span>
        </div>
        <div class="p-5"><div class="flex flex-wrap gap-1.5 mb-3"><span class="bg-amber-950/40 text-amber-400 text-[10px] px-2 py-1 rounded border border-amber-900/50 font-bold">${project.tag}</span></div><h3 class="text-lg font-bold text-white">${project.title}</h3><p class="text-sm text-gray-400 mt-2">${project.description}</p></div>
      </div>
      <div class="p-5 pt-0 project-actions"><a href="${project.dashboard}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center bg-[#e5383b] hover:bg-[#ba181b] text-white transition">Open dashboard ↗</a><a href="${project.repo}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center bg-[#2b1f1d] hover:bg-[#e5383b] hover:text-white text-gray-300 transition">GitHub repository ↗</a></div>`;
    grid.appendChild(card);
  });
})();
