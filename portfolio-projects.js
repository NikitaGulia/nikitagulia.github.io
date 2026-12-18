(() => {
  const grid = document.getElementById('projectGrid');
  const filters = document.getElementById('projectFilters');
  if (!grid || !filters) return;

  const projects = [
    { category: 'powerbi', title: 'HR Attrition & Workforce Analytics Dashboard', tag: 'Power BI · DAX', description: 'Interactive synthetic workforce dashboard with department, tenure, gender and overtime filters.', repo: 'HR-Attrition-Workforce-Analytics-Dashboard', dashboard: 'https://nikitagulia.github.io/HR-Attrition-Workforce-Analytics-Dashboard/dashboard/', screenshot: 'HR-Attrition-Workforce-Analytics-Dashboard', thumbnail: 'Images/project12.png' },
    { category: 'powerbi', title: 'Supply Chain & Logistics Performance Tracker', tag: 'Power BI · DAX', description: 'Explore supplier, warehouse, inventory, fulfillment and delivery performance.', repo: 'supply-chain-logistics-performance-tracker', dashboard: 'https://nikitagulia.github.io/supply-chain-logistics-performance-tracker/dashboard/', screenshot: 'supply-chain-logistics-performance-tracker', thumbnail: 'Images/project13.png' },
    { category: 'powerbi', title: 'Financial Revenue & Profit Margin KPI Dashboard', tag: 'Power BI · DAX', description: 'Review fictional revenue, expenses, margins and budget-versus-actual measures.', repo: 'financial-revenue-profit-margin-dashboard', dashboard: 'https://nikitagulia.github.io/financial-revenue-profit-margin-dashboard/dashboard/', screenshot: 'financial-revenue-profit-margin-dashboard', thumbnail: 'Images/project14.png' },
    { category: 'powerbi', title: 'Healthcare Patient Flow & Diagnostics Insights', tag: 'Power BI · DAX', description: 'Analyze synthetic, de-identified visits, wait times, length of stay and return patterns.', repo: 'healthcare-patient-flow-diagnostics', dashboard: 'https://nikitagulia.github.io/healthcare-patient-flow-diagnostics/dashboard/', screenshot: 'healthcare-patient-flow-diagnostics', thumbnail: 'Images/project15.png' },
    { category: 'excel', title: 'Raw Data Analysis & Sales Dashboard', tag: 'Excel · PivotTables', description: 'Clean fictional sales records and compare regions, products and monthly trends.', repo: 'raw-data-analysis-sales-dashboard', dashboard: 'https://nikitagulia.github.io/raw-data-analysis-sales-dashboard/dashboard/', screenshot: 'raw-data-analysis-sales-dashboard', thumbnail: 'Images/project1.png' },
    { category: 'excel', title: 'Sales Performance Dashboard', tag: 'Excel · Sales Analytics', description: 'Interactive sales KPIs, revenue trend, product mix and region filters using synthetic order data.', repo: 'Sales-Performance-Analytics', dashboard: 'https://nikitagulia.github.io/Sales-Performance-Analytics/dashboard/', screenshot: 'Sales-Performance-Analytics', thumbnail: 'Images/project2.png' },
    { category: 'excel', title: 'E-commerce Data & Dashboard Analysis', tag: 'Excel · E-commerce', description: 'Explore synthetic order volume, category mix, regions and order status.', repo: 'ecommerce-data-dashboard-analysis', dashboard: 'https://nikitagulia.github.io/ecommerce-data-dashboard-analysis/dashboard/', screenshot: 'ecommerce-data-dashboard-analysis', thumbnail: 'Images/project3.png' },
    { category: 'excel', title: 'Automated Inventory & Demand Forecasting Model', tag: 'Excel · Forecasting', description: 'Model synthetic demand, stock coverage, reorder points and seasonal planning.', repo: 'automated-inventory-demand-forecasting', dashboard: 'https://nikitagulia.github.io/automated-inventory-demand-forecasting/dashboard/', screenshot: 'automated-inventory-demand-forecasting', thumbnail: 'Images/project16.png' },
    { category: 'python-pandas', title: 'Advanced Data Wrangling Framework', tag: 'Python · Pandas', description: 'Reusable CSV profiling, validation, normalization and data-quality checks.', repo: 'advanced-data-wrangling-framework', dashboard: 'https://nikitagulia.github.io/advanced-data-wrangling-framework/dashboard/', screenshot: 'advanced-data-wrangling-framework', thumbnail: 'Images/project6.png' },
    { category: 'python-pandas', title: 'Dataset Merging & Aggregation System', tag: 'Python · Pandas', description: 'Validated synthetic order-to-dimension joins, merge audit and interactive regional summaries.', repo: 'dataset-merging-aggregation-system', dashboard: 'https://nikitagulia.github.io/dataset-merging-aggregation-system/dashboard/', screenshot: 'dataset-merging-aggregation-system', thumbnail: 'Images/project7.png' },
    { category: 'python-pandas', title: 'Statistical GroupBy Processing Tool', tag: 'Python · Pandas', description: 'Descriptive summaries of synthetic observations with group filters and a reproducible Python report.', repo: 'statistical-groupby-processing-tool', dashboard: 'https://nikitagulia.github.io/statistical-groupby-processing-tool/dashboard/', screenshot: 'statistical-groupby-processing-tool', thumbnail: 'Images/project8.png' },
    { category: 'python-pandas', title: 'E-Commerce Customer Segmentation RFM Analysis', tag: 'Python · Pandas · RFM', description: 'Transparent recency/frequency/monetary heuristics on fictional orders and customer-level dashboard filters.', repo: 'ecommerce-customer-rfm-segmentation', dashboard: 'https://nikitagulia.github.io/ecommerce-customer-rfm-segmentation/dashboard/', screenshot: 'ecommerce-customer-rfm-segmentation', thumbnail: 'Images/project17.png' },
    { category: 'numpy', title: 'Business Metrics Array Computations', tag: 'Python · NumPy', description: 'Vectorized synthetic growth, profit, weighted margin, target variance and cumulative revenue.', repo: 'business-metrics-array-computations', dashboard: 'https://nikitagulia.github.io/business-metrics-array-computations/dashboard/', screenshot: 'business-metrics-array-computations', thumbnail: 'Images/project9.png' },
    { category: 'numpy', title: 'Monte Carlo Stock Risk & Portfolio Simulation', tag: 'Python · NumPy', description: 'Seeded hypothetical scenario outcomes and drawdown measures; educational only, not financial advice.', repo: 'monte-carlo-stock-risk-portfolio-simulation', dashboard: 'https://nikitagulia.github.io/monte-carlo-stock-risk-portfolio-simulation/dashboard/', screenshot: 'monte-carlo-stock-risk-portfolio-simulation', thumbnail: 'Images/project18.png' },
    { category: 'mysql', title: 'Relational Database Connector Interface', tag: 'Python · SQLite · MySQL schema', description: 'Parameterized relational queries and schema constraints over a fictional order dataset.', repo: 'relational-database-connector-interface', dashboard: 'https://nikitagulia.github.io/relational-database-connector-interface/dashboard/', screenshot: 'relational-database-connector-interface', thumbnail: 'Images/project10.png' },
    { category: 'mysql', title: 'Automated SQL Database CRUD Pipeline', tag: 'SQLite · MySQL schema', description: 'Transactional inventory CRUD, quantity checks and stock-movement audit with a sample dashboard.', repo: 'automated-sql-crud-pipeline', dashboard: 'https://nikitagulia.github.io/automated-sql-crud-pipeline/dashboard/', screenshot: 'automated-sql-crud-pipeline', thumbnail: 'Images/project11.png' },
    { category: 'mysql', title: 'Banking Fraud Detection & Stored Procedures System', tag: 'MySQL · SQL', description: 'Explainable review rules on entirely synthetic transactions; flags only request human review.', repo: 'banking-fraud-detection-stored-procedures', dashboard: 'https://nikitagulia.github.io/banking-fraud-detection-stored-procedures/dashboard/', screenshot: 'banking-fraud-detection-stored-procedures', thumbnail: 'Images/project19.png' },
    { category: 'fullstack', title: 'Student Management System Console', tag: 'Python · SQLite · CLI', description: 'Runnable console CRUD workflow, validation and local SQLite persistence for fictional student records.', repo: 'student-management-system-console', dashboard: 'https://nikitagulia.github.io/student-management-system-console/dashboard/', screenshot: 'student-management-system-console', thumbnail: 'Images/project4.png' },
    { category: 'fullstack', title: 'Student Management System GUI', tag: 'Python · Tkinter · SQLite', description: 'Runnable desktop student CRUD interface with selection, form validation and delete confirmation.', repo: 'student-management-system-gui', dashboard: 'https://nikitagulia.github.io/student-management-system-gui/dashboard/', screenshot: 'student-management-system-gui', thumbnail: 'Images/project5.png' },
    { category: 'fullstack', title: 'Retail Inventory & Billing Desktop App', tag: 'Python · Tkinter · SQLite', description: 'Checkout demo with inventory decrement, atomic transactions, stock validation and illustrative tax.', repo: 'retail-inventory-billing-desktop-app', dashboard: 'https://nikitagulia.github.io/retail-inventory-billing-desktop-app/dashboard/', screenshot: 'retail-inventory-billing-desktop-app', thumbnail: 'Images/project20.png' }
  ].map(project => ({
    ...project,
    repo: `https://github.com/NikitaGulia/${project.repo}`,
    repoAvailable: new Set(['HR-Attrition-Workforce-Analytics-Dashboard', 'supply-chain-logistics-performance-tracker', 'financial-revenue-profit-margin-dashboard', 'healthcare-patient-flow-diagnostics', 'raw-data-analysis-sales-dashboard', 'Sales-Performance-Analytics', 'ecommerce-data-dashboard-analysis', 'automated-inventory-demand-forecasting', 'advanced-data-wrangling-framework', 'dataset-merging-aggregation-system', 'statistical-groupby-processing-tool', 'ecommerce-customer-rfm-segmentation', 'business-metrics-array-computations', 'monte-carlo-stock-risk-portfolio-simulation', 'relational-database-connector-interface', 'automated-sql-crud-pipeline', 'banking-fraud-detection-stored-procedures', 'student-management-system-console', 'student-management-system-gui', 'retail-inventory-billing-desktop-app']).has(project.repo),
    screenshot: project.screenshot ? `https://raw.githubusercontent.com/NikitaGulia/${project.screenshot}/main/screenshots/dashboard-overview.png` : null,
    color: { powerbi: '#34d399', excel: '#83d39a', 'python-pandas': '#f4c46a', numpy: '#69b8ef', mysql: '#a99aff', fullstack: '#f187a9' }[project.category]
  }));

  filters.innerHTML = '';
  const filterNames = { all: 'All', powerbi: 'Power BI', excel: 'MS Excel', 'python-pandas': 'Python & Pandas', numpy: 'NumPy', mysql: 'MySQL', fullstack: 'Python + MySQL + Tkinter' };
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
    const preview = project.thumbnail
      ? `<img src="${project.thumbnail}" alt="${project.title} project screenshot" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:top;opacity:.92">`
      : project.screenshot
      ? `<img src="${project.screenshot}" alt="${project.title} interactive dashboard screenshot" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:top;opacity:.92">`
      : `<div style="height:100%;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 115%,${project.color}35,transparent 65%),#0b0909"><div style="width:80%;padding:16px;border:1px solid #332a36;border-radius:12px;background:#111014"><div style="font-size:9px;color:${project.color};letter-spacing:.14em;text-transform:uppercase">${project.tag}</div><div style="font-size:19px;color:#f4f3ee;font-weight:800;margin:10px 0">${project.title}</div><div style="height:26px;display:flex;align-items:end;gap:6px;border-bottom:1px solid #463c47">${[34,59,46,74,55,92,68].map(height => `<i style="height:${height}%;flex:1;background:linear-gradient(180deg,${project.color},#e5383b);border-radius:3px 3px 0 0"></i>`).join('')}</div></div></div>`;
    const dashboard = project.dashboard
      ? `<a href="${project.dashboard}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center bg-[#e5383b] hover:bg-[#ba181b] text-white transition">Open dashboard ↗</a>`
      : '';
    const repository = project.repoAvailable
      ? `<a href="${project.repo}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center bg-[#2b1f1d] hover:bg-[#e5383b] hover:text-white text-gray-300 transition">GitHub repository ↗</a>`
      : `<span aria-disabled="true" title="GitHub temporarily rate-limited repository creation" class="flex items-center justify-center bg-[#191412] text-gray-500 border border-[#2d221f]">GitHub link pending</span>`;
    card.innerHTML = `
      <div>
        <div class="project-thumb" style="position:relative;background:radial-gradient(ellipse at 50% 120%,${project.color}25,transparent 65%),#090807">
          ${preview}
          ${project.dashboard ? `<span style="position:absolute;right:10px;top:10px;padding:5px 8px;border:1px solid ${project.color}66;border-radius:999px;background:#0d0b0add;color:${project.color};font-size:8px;letter-spacing:.12em;font-weight:800">LIVE DASHBOARD</span>` : ''}
        </div>
        <div class="p-5"><div class="flex flex-wrap gap-1.5 mb-3"><span class="bg-amber-950/40 text-amber-400 text-[10px] px-2 py-1 rounded border border-amber-900/50 font-bold">${project.tag}</span></div><h3 class="text-lg font-bold text-white">${project.title}</h3><p class="text-sm text-gray-400 mt-2">${project.description}</p></div>
      </div>
      <div class="p-5 pt-0 project-actions" style="grid-template-columns:${project.dashboard || !project.repoAvailable ? '1fr 1fr' : '1fr'}">${dashboard}${repository}</div>`;
    grid.appendChild(card);
  });
})();
