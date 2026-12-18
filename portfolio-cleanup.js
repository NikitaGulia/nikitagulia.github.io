(() => {
  const replacements = {
    'â†—': '',
    'â€': '-',
    'â‚¹': '₹',
    'â€˜': "'",
    'â€™': "'",
    'Â·': '·',
    'ðŸ—£ï¸': '',
    'ðŸ“§': '',
    'ðŸ±': '',
    'ðŸ': '',
    'ðŸ“Š': '',
    'âš™ï¸': '',
    'ðŸ—„ï¸': '',
    'â–ª': ''
  };

  const cleanTextNode = node => {
    let text = node.nodeValue;
    Object.entries(replacements).forEach(([bad, good]) => {
      text = text.split(bad).join(good);
    });
    if (text.includes('ZillionSoftech')) text = text.replace(/ZillionSoftech/g, 'Zillionsoftech');
    node.nodeValue = text;
  };

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach(cleanTextNode);

  document.querySelectorAll('#skills .chocolate-box > div:first-child').forEach(box => {
    if (!box.classList.contains('skill-category-icon')) box.remove();
  });

  document.querySelectorAll('a').forEach(link => {
    let label = link.textContent.trim();
    if (/View My Projects|GitHub Profile|View on GitHub|Send Me an Email|Visit My GitHub/i.test(label)) {
      link.textContent = label.replace(/\s*([↗→])\s*$/g, '').trim();
    }
  });

  const aboutHeading = document.querySelector('#about + section h2');
  if (aboutHeading) {
    aboutHeading.textContent = 'About Me';
    aboutHeading.className = 'text-2xl sm:text-3xl font-black text-white mb-5 tracking-tight';
  }

  const institute = Array.from(document.querySelectorAll('#education a')).find(a => /Zill/i.test(a.textContent));
  if (institute) {
    institute.textContent = 'Zillionsoftech IT Institute';
    institute.href = 'https://www.zillionsoftech.com/';
    institute.target = '_blank';
    institute.rel = 'noopener noreferrer';
    institute.className = 'font-bold text-[#f39c12] underline decoration-[#f39c12]/60 underline-offset-4 hover:text-[#f15bb5] hover:decoration-[#f15bb5] transition';
  }

  const college = Array.from(document.querySelectorAll('#education p')).find(p => p.textContent.includes('Government Girls College'));
  if (college) {
    college.innerHTML = '<span class="block text-base font-bold text-gray-200 mb-1">Indira Gandhi University</span><span>Government Girls College, Rewari, Haryana</span>';
  }

  const focus = Array.from(document.querySelectorAll('#education p')).find(p => p.textContent.trim().startsWith('Focus:'));
  if (focus) {
    focus.innerHTML = 'Focus: <span class="text-gray-300">Advanced Excel</span> · <span class="text-gray-300">SQL</span> · <span class="text-gray-300">Python</span> · <span class="text-gray-300">Power BI</span> · <span class="text-gray-300">DAX</span>';
  }

  const languages = Array.from(document.querySelectorAll('p')).find(p => p.textContent.includes('Languages:'));
  if (languages) {
    languages.innerHTML = '<span class="font-bold text-white ml-1">Languages:</span> English &amp; Hindi';
  }

  const categoryIcons = {
    'Programming': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    'Data Analytics': 'https://img.icons8.com/color/48/combo-chart.png',
    'Development Tools': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
    'Data Processing': 'https://img.icons8.com/color/48/data-configuration.png'
  };

  document.querySelectorAll('#skills .chocolate-box').forEach(card => {
    const heading = card.querySelector('h3');
    if (!heading) return;

    let iconBox = card.querySelector('.skill-category-icon');
    if (!iconBox) {
      iconBox = document.createElement('div');
      iconBox.className = 'skill-category-icon';
      card.insertBefore(iconBox, heading);
    }

    iconBox.innerHTML = `<img src="${categoryIcons[heading.textContent.trim()] || ''}" alt="${heading.textContent.trim()} icon" loading="lazy">`;
  });

  const skillIcons = {
    'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    'Pandas': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg',
    'NumPy': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg',
    'Tkinter (GUI)': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    'MySQL & SQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    'MS Excel': 'https://img.icons8.com/color/48/microsoft-excel-2019--v1.png',
    'Power BI (Basic)': 'https://img.icons8.com/color/48/power-bi.png',
    'DAX & Power Query': 'https://img.icons8.com/color/48/power-bi.png',
    'Data Cleaning': 'https://img.icons8.com/color/48/data-cleaning.png',
    'VS Code': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
    'Jupyter Notebook': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg',
    'Anaconda': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/anaconda/anaconda-original.svg',
    'Git & GitHub': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    'File Handling': 'https://img.icons8.com/color/48/folder-invoices.png',
    'Data Processing': 'https://img.icons8.com/color/48/data-grid.png',
    'CRUD Operations': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    'Database Fundamentals': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg'
  };

  document.querySelectorAll('#skills .skill-pill').forEach(link => {
    if (link.querySelector('.skill-logo')) return;

    const label = Array.from(link.childNodes)
      .filter(n => n.nodeType === Node.TEXT_NODE)
      .map(n => n.textContent)
      .join('')
      .replace(/\s+/g, ' ')
      .trim();
    const icon = skillIcons[label] || '';
    if (!icon) return;

    const logo = document.createElement('img');
    logo.className = 'skill-logo';
    logo.src = icon;
    logo.alt = '';
    logo.loading = 'lazy';
    link.insertBefore(logo, link.firstChild);
  });

  const style = document.createElement('style');
  style.textContent = `
    #skills .chocolate-box { position: relative; }
    #skills .chocolate-box h3 { margin-top: 0; }
    #skills .skill-category-icon { width: 38px; height: 38px; display: grid; place-items: center; margin-bottom: 14px; border: 1px solid #3a2d29; border-radius: 10px; background: rgba(244,243,238,.035); }
    #skills .skill-category-icon img { width: 24px; height: 24px; object-fit: contain; }
    #skills .skill-pill { gap: 9px; }
    #skills .skill-logo { width: 20px; height: 20px; flex: 0 0 20px; object-fit: contain; }
    #skills .skill-pill span { display: none; }
    #education a[aria-label*="Zill"] { letter-spacing: .01em; }
    #about + section .chocolate-box {
      background: linear-gradient(145deg, rgba(229,56,59,.10), rgba(243,156,18,.035) 48%, #15100f);
      border-color: #4a332d;
      box-shadow: 0 18px 45px rgba(0,0,0,.22);
    }
    #about + section h2 {
      color: #f39c12;
      letter-spacing: .02em;
    }
    #about + section p.text-gray-300 {
      color: #ddd6d1;
      font-size: 15px;
      line-height: 1.85;
    }
    #education h2 {
      color: #f39c12;
      letter-spacing: .02em;
      margin-bottom: 1rem;
    }
    #education .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }
    #education .chocolate-box {
      background: #15100f;
      border: 1px solid #4a332d;
      border-radius: 0.5rem;
      padding: 1.5rem;
      position: relative;
      overflow: hidden;
    }
    #education .chocolate-box h3 {
      margin-top: 0;
      font-size: 1.25rem;
      color: #f39c12;
    }
    #education .chocolate-box p {
      margin: 0.5rem 0 0;
      color: #ddd6d1;
      line-height: 1.6;
    }
    #education .chocolate-box a {
      color: #f39c12;
      text-decoration: underline;
    }
    #education .chocolate-box a:hover {
      color: #f15bb5;
    }
    #education .chocolate-box .flex {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    #education .chocolate-box .flex span {
      font-size: 0.875rem;
      font-weight: 600;
      text-transform: uppercase;
    }
    #education .chocolate-box .flex span.bg-amber-950 {
      background-color: rgba(243, 156, 18, 0.1);
      color: #f39c12;
    }
    #education .chocolate-box .flex span.bg-red-950 {
      background-color: rgba(229, 56, 59, 0.1);
      color: #e5383b;
    }
    #education .chocolate-box p.text-xs {
      font-size: 0.75rem;
      color: #bbb;
      margin-top: 0.5rem;
    }
  `;
  document.head.appendChild(style);

  const educationSection = document.querySelector('#education');
  if (educationSection) {
    educationSection.querySelector('h2')?.replaceChildren(document.createTextNode('Training & Education'));
    const cards = educationSection.querySelectorAll(':scope .grid > div, :scope .grid > article');
    if (cards.length >= 2) {
      const trainingCard = cards[1];
      const educationCard = cards[0];
      educationCard.innerHTML = `
        <div>
          <div class="flex items-center justify-between mb-4">
            <span class="text-[10px] font-bold text-[#f39c12] tracking-widest uppercase">Professional Training</span>
            <span class="bg-amber-950/40 text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-900/40 uppercase tracking-wide">In Progress</span>
          </div>
          <h3 class="text-xl font-bold text-white leading-tight">Data Analytics Training</h3>
          <p class="text-sm text-gray-400 mt-3">
            <a href="https://www.zillionsoftech.com/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 font-semibold text-[#f39c12] underline decoration-[#f39c12]/50 underline-offset-4 hover:text-[#f15bb5] transition">
              Zillionsoftech IT Institute
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="M6 3h7v7M13 3l-8 8"/></svg>
            </a>
            <span class="block mt-1">Rewari, Haryana</span>
          </p>
        </div>
        <p class="text-xs text-gray-500 mt-6 pt-4 border-t border-[#2d221f]">Focus: <span class="text-gray-300">Advanced Excel</span> · <span class="text-gray-300">SQL</span> · <span class="text-gray-300">Python</span> · <span class="text-gray-300">Power BI</span> · <span class="text-gray-300">DAX</span></p>`;

      trainingCard.innerHTML = `
        <div>
          <div class="flex items-center justify-between mb-4">
            <span class="text-[10px] font-bold text-[#e5383b] tracking-widest uppercase">Academic Education</span>
            <span class="bg-red-950/40 text-red-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-red-900/40 uppercase tracking-wide">Currently Pursuing</span>
          </div>
          <h3 class="text-xl font-bold text-white leading-tight">Bachelor of Computer Applications (BCA)</h3>
          <p class="text-sm text-gray-400 mt-3"><span class="block text-base font-semibold text-gray-300 mb-1">Indira Gandhi University</span><span>Government Girls College, Rewari, Haryana</span></p>
        </div>
        <p class="text-xs text-gray-500 mt-6 pt-4 border-t border-[#2d221f]">Status: Present Continuation</p>`;

      const grid = cards[0].parentElement;
      grid.insertBefore(educationCard, grid.firstChild);
    }
  }

  const contactSection = document.querySelector('#contact');
  if (contactSection && !contactSection.querySelector('.resume-card')) {
    const resumeCard = document.createElement('div');
    resumeCard.className = 'resume-card max-w-xl mx-auto mt-10 mb-2 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-[#2d221f] bg-[#130e0c] px-5 py-4 text-left';
    resumeCard.innerHTML = `
      <div>
        <p class="text-white font-bold text-sm">My Data Analyst Resume</p>
        <p class="text-gray-500 text-xs mt-1">Skills, training, education and selected projects</p>
      </div>
      <div class="flex gap-2 flex-none">
        <a href="Nikita_Gulia_Resume_Final.html" target="_blank" rel="noopener noreferrer" class="h-10 px-4 flex items-center rounded-lg bg-[#e5383b] hover:bg-[#ba181b] text-white text-xs font-bold transition">Open Resume</a>
        <a href="Nikita_Gulia_Resume_Final.pdf" download class="h-10 px-4 flex items-center rounded-lg border border-[#42302c] bg-[#191412] hover:border-[#e5383b] text-gray-200 text-xs font-bold transition">Download PDF</a>
      </div>`;
    contactSection.appendChild(resumeCard);
  }
})();
