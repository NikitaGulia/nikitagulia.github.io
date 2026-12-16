const palette = ['#b69aff', '#55c9b2', '#f4c46a', '#ef87a9', '#69b8ef', '#e78672'];
const settings = {
  'supply-chain-logistics-performance-tracker': { title: 'Supply Chain & Logistics Performance', subtitle: 'Supplier reliability, warehouse fulfillment and delivery service from a fictional order sample.', file: 'sample.csv', date: 'OrderDate', group: 'Region', metric: 'OrderValue', metricFormat: 'money', filters: ['Region', 'Warehouse', 'Supplier'], columns: ['OrderID', 'OrderDate', 'Region', 'Supplier', 'UnitsOrdered', 'UnitsShipped', 'LeadDays', 'OnTime'], bar: 'Order value by region', trend: 'Monthly order value', kpis: [{label:'Orders',type:'count'}, {label:'Fill rate',type:'ratio',num:'UnitsShipped',den:'UnitsOrdered',format:'percent'}, {label:'On-time delivery',type:'percent',field:'OnTime',yes:'Yes',format:'percent'}, {label:'Avg lead time',type:'average',field:'LeadDays',suffix:' days'}] },
  'financial-revenue-profit-margin-dashboard': { title: 'Revenue & Profitability Overview', subtitle: 'Budget-versus-actual and margin analysis using fictional monthly department accounts.', file: 'sample.csv', date: 'Month', group: 'Department', metric: 'Revenue', metricFormat: 'money', filters: ['Department', 'Account'], columns: ['Month', 'Department', 'Account', 'Revenue', 'Expense', 'Budget'], bar: 'Revenue by department', trend: 'Monthly revenue', kpis: [{label:'Revenue',type:'sum',field:'Revenue',format:'money'}, {label:'Gross profit',type:'sum',field:'Profit',format:'money'}, {label:'Profit margin',type:'ratio',num:'Profit',den:'Revenue',format:'percent'}, {label:'Budget variance',type:'variance',actual:'Revenue',budget:'Budget',format:'money'}] },
  'healthcare-patient-flow-diagnostics': { title: 'Patient Flow & Diagnostics', subtitle: 'A privacy-safe example built from synthetic, aggregated visits; no real patient records.', file: 'sample.csv', date: 'VisitDate', group: 'Department', metric: 'Visits', metricFormat: 'number', filters: ['Department', 'Diagnosis'], columns: ['VisitDate', 'Department', 'Diagnosis', 'Visits', 'WaitMinutes', 'LengthOfStayHours', 'Return30d'], bar: 'Visits by department', trend: 'Daily visit volume', kpis: [{label:'Visits',type:'sum',field:'Visits'}, {label:'Avg wait',type:'weightedAverage',field:'WaitMinutes',weight:'Visits',suffix:' min'}, {label:'Avg stay',type:'weightedAverage',field:'LengthOfStayHours',weight:'Visits',suffix:' hrs'}, {label:'30-day return',type:'weightedPercent',field:'Return30d',weight:'Visits',yes:'Yes',format:'percent'}] },
  'raw-data-analysis-sales-dashboard': { title: 'Sales Data Quality & Performance', subtitle: 'Synthetic order lines are ready for region, product, discount and monthly analysis.', file: 'sample.csv', date: 'OrderDate', group: 'Region', metric: 'Revenue', metricFormat: 'money', filters: ['Region', 'Category', 'Channel'], columns: ['OrderID', 'OrderDate', 'Region', 'Category', 'Channel', 'Units', 'Revenue', 'DiscountPct'], bar: 'Revenue by region', trend: 'Monthly revenue', kpis: [{label:'Revenue',type:'sum',field:'Revenue',format:'money'}, {label:'Order lines',type:'count'}, {label:'Units sold',type:'sum',field:'Units'}, {label:'Avg discount',type:'average',field:'DiscountPct',suffix:'%'}] },
  'ecommerce-data-dashboard-analysis': { title: 'E-commerce Orders & Category Mix', subtitle: 'Explore a fictional online store sample by channel, category, geography and order status.', file: 'sample.csv', date: 'OrderDate', group: 'Category', metric: 'Revenue', metricFormat: 'money', filters: ['Region', 'Channel', 'OrderStatus'], columns: ['OrderID', 'OrderDate', 'Region', 'Channel', 'Category', 'Units', 'Revenue', 'OrderStatus'], bar: 'Revenue by category', trend: 'Monthly revenue', kpis: [{label:'Net revenue',type:'sum',field:'NetRevenue',format:'money'}, {label:'Orders',type:'count'}, {label:'Units',type:'sum',field:'Units'}, {label:'Cancellation rate',type:'percent',field:'OrderStatus',yes:'Cancelled',format:'percent'}] },
  'automated-inventory-demand-forecasting': { title: 'Inventory & Demand Planning', subtitle: 'Weekly fictional product-location stock, demand, receipts and reorder signals.', file: 'sample.csv', date: 'Week', group: 'Product', metric: 'ClosingStock', metricFormat: 'number', filters: ['Product', 'Warehouse'], columns: ['Week', 'Product', 'Warehouse', 'OpeningStock', 'Demand', 'Receipts', 'ClosingStock', 'LeadDays', 'Stockout'], bar: 'Closing stock by product', trend: 'Weekly demand', kpis: [{label:'Closing stock',type:'sum',field:'ClosingStock'}, {label:'Avg weekly demand',type:'average',field:'Demand'}, {label:'Stockout rows',type:'percent',field:'Stockout',yes:'Yes',format:'count'}, {label:'Avg lead time',type:'average',field:'LeadDays',suffix:' days'}] },
  'advanced-data-wrangling-framework': { title: 'Data Wrangling Quality Report', subtitle: 'Synthetic messy order records are normalized and profiled by the accompanying Python script.', file: 'cleaned_sales.csv', date: 'OrderDate', group: 'Region', metric: 'Revenue', metricFormat: 'money', filters: ['Region', 'Category'], columns: ['OrderID', 'OrderDate', 'Region', 'Category', 'Units', 'Revenue'], bar: 'Clean revenue by region', trend: 'Monthly cleaned revenue', kpis: [{label:'Clean records',type:'count'}, {label:'Revenue',type:'sum',field:'Revenue',format:'money'}, {label:'Units',type:'sum',field:'Units'}, {label:'Regions',type:'distinct',field:'Region'}] }
};
const projectId = new URLSearchParams(location.search).get('project');
const config = settings[projectId];
const fmtMoney = value => '₹' + Math.round(value).toLocaleString('en-IN');
let rows = [], charts = {};
function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/), headers = lines.shift().split(',');
  return lines.map(line => { const cells = line.split(','); return Object.fromEntries(headers.map((h, i) => [h, cells[i] ?? ''])); });
}
function numeric(value) { const result = Number(value); return Number.isFinite(result) ? result : 0; }
function measure(records, spec) {
  const sum = field => records.reduce((total, row) => total + numeric(row[field]), 0);
  if (spec.type === 'count') return records.length;
  if (spec.type === 'distinct') return new Set(records.map(row => row[spec.field])).size;
  if (spec.type === 'sum') return sum(spec.field);
  if (spec.type === 'average') return records.length ? sum(spec.field) / records.length : 0;
  if (spec.type === 'weightedAverage') { const weight = sum(spec.weight); return weight ? records.reduce((total,row)=>total+numeric(row[spec.field])*numeric(row[spec.weight]),0)/weight : 0; }
  if (spec.type === 'weightedPercent') { const weight = records.filter(row=>row[spec.field]===spec.yes).reduce((total,row)=>total+numeric(row[spec.weight]),0); const total = sum(spec.weight); return total ? weight/total : 0; }
  if (spec.type === 'ratio') return sum(spec.den) ? sum(spec.num) / sum(spec.den) : 0;
  if (spec.type === 'variance') return sum(spec.actual) - sum(spec.budget);
  if (spec.type === 'percent') {
    const matches = records.filter(row => spec.yes ? row[spec.field] === spec.yes : row[spec.field] === 'Yes').length;
    return spec.format === 'count' ? matches : (records.length ? matches / records.length : 0);
  }
  return 0;
}
function formatted(value, spec) {
  if (spec.format === 'money') return fmtMoney(value);
  if (spec.format === 'percent') return `${(value * 100).toFixed(1)}%`;
  return `${Number(value).toLocaleString('en-IN', {maximumFractionDigits: 1})}${spec.suffix || ''}`;
}
function groupSum(records, field, metric) {
  const values = new Map();
  for (const row of records) values.set(row[field], (values.get(row[field]) || 0) + numeric(row[metric]));
  return [...values.entries()].sort((a,b) => b[1] - a[1]);
}
function filteredRows() {
  return rows.filter(row => config.filters.every(field => {
    const select = document.getElementById(`filter-${field}`);
    return !select || select.value === 'All' || row[field] === select.value;
  }));
}
function drawChart(id, chartConfig) {
  if (charts[id]) charts[id].destroy();
  charts[id] = new Chart(document.getElementById(id), chartConfig);
}
function render() {
  const records = filteredRows();
  const kpis = document.getElementById('kpis');
  kpis.innerHTML = config.kpis.map(spec => `<article class="card kpi"><span>${spec.label}</span><strong>${formatted(measure(records, spec), spec)}</strong><small>Based on ${records.length.toLocaleString()} selected rows</small></article>`).join('');
  const groups = groupSum(records, config.group, config.metric);
  drawChart('barChart', {type:'bar',data:{labels:groups.map(item=>item[0]),datasets:[{label:config.metric,data:groups.map(item=>item[1]),backgroundColor:groups.map((_,i)=>palette[i%palette.length]),borderRadius:6}]},options:{maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#aaa6c1'},grid:{display:false}},y:{beginAtZero:true,ticks:{color:'#aaa6c1'},grid:{color:'#34324a'}}}}});
  const periods = new Map();
  for (const row of records) { const period = (row[config.date] || 'Unknown').slice(0,7); periods.set(period,(periods.get(period)||0)+numeric(row[config.metric])); }
  const periodValues = [...periods.entries()].sort((a,b)=>a[0].localeCompare(b[0]));
  drawChart('trendChart', {type:'line',data:{labels:periodValues.map(x=>x[0]),datasets:[{label:config.metric,data:periodValues.map(x=>x[1]),borderColor:'#b69aff',backgroundColor:'#b69aff22',fill:true,tension:.34,pointRadius:3}]},options:{maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#aaa6c1'},grid:{display:false}},y:{beginAtZero:true,ticks:{color:'#aaa6c1'},grid:{color:'#34324a'}}}}});
  const leader = groups[0];
  const leaderValue = leader ? (config.metricFormat === 'money' ? fmtMoney(leader[1]) : Number(leader[1]).toLocaleString('en-IN')) : '';
  document.getElementById('insights').innerHTML = `<div class="insight">Largest selected segment: <b>${leader ? leader[0] : '—'}</b>${leader ? ` · ${leaderValue} ${config.metric}` : ''}.</div><div class="insight">Metrics recalculate with every filter. Small synthetic samples demonstrate method only and should not be treated as forecasts or causal findings.</div>`;
  document.getElementById('recordCount').textContent = `${records.length} rows · first 12 shown`;
  document.getElementById('tableHead').innerHTML = `<tr>${config.columns.map(field=>`<th>${field}</th>`).join('')}</tr>`;
  document.getElementById('tableBody').innerHTML = records.slice(0,12).map(row=>`<tr>${config.columns.map(field=>`<td>${row[field] ?? ''}</td>`).join('')}</tr>`).join('');
}
async function start() {
  if (!config) { document.getElementById('title').textContent = 'Project not found'; document.getElementById('insights').innerHTML = '<p class="error">Choose a project from the portfolio links.</p>'; return; }
  document.title = `${config.title} | Nikita Gulia`;
  document.getElementById('title').textContent = config.title;
  document.getElementById('subtitle').textContent = config.subtitle;
  document.getElementById('barTitle').textContent = config.bar;
  document.getElementById('trendTitle').textContent = config.trend;
  document.getElementById('repoLink').href = `https://github.com/NikitaGulia/${projectId}`;
  try {
    const base = `https://raw.githubusercontent.com/NikitaGulia/${projectId}/main/data/`;
    const response = await fetch(base + config.file);
    if (!response.ok) throw new Error('Sample data could not be loaded yet.');
    rows = parseCsv(await response.text());
    for (const row of rows) for (const field of Object.keys(row)) if (!Number.isNaN(Number(row[field])) && row[field] !== '') row[field] = Number(row[field]);
    const root = document.getElementById('filters');
    for (const field of config.filters) {
      const select = document.createElement('select'); select.id = `filter-${field}`;
      select.add(new Option('All ' + field, 'All'));
      [...new Set(rows.map(row=>row[field]))].sort().forEach(value=>select.add(new Option(value,value)));
      select.addEventListener('change',render);
      const label = document.createElement('label'); label.textContent = field; label.appendChild(select); root.appendChild(label);
    }
    const reset = document.createElement('button'); reset.className = 'reset'; reset.textContent = 'Reset filters'; reset.onclick = () => {config.filters.forEach(field=>document.getElementById(`filter-${field}`).value='All');render();}; root.appendChild(reset);
    render();
  } catch (error) { document.getElementById('insights').innerHTML = `<p class="error">${error.message} Open the project repository for the dataset and run instructions.</p>`; }
}
start();