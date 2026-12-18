(() => {
  const heroCopy = document.querySelector('.hero-copy > p.text-gray-400');
  if (heroCopy) {
    heroCopy.innerHTML = 'I am a BCA student specializing in data analytics, with hands-on experience in <strong class="text-gray-200">Excel, SQL, Python and Power BI</strong>.<br>I turn complex datasets into clear insights through analytical thinking, strong data cleaning and interactive dashboards.<br>Actively seeking internship and entry-level opportunities to create measurable business impact.';
  }

  const aboutHeading = document.querySelector('#about + section h2');
  if (aboutHeading) aboutHeading.textContent = 'About Me';

  const aboutParagraph = document.querySelector('#about + section p.text-gray-300');
  if (aboutParagraph) {
    aboutParagraph.innerHTML = 'My name is Nikita. I am a BCA student with a growing specialization in data analytics. I enjoy transforming raw, unorganized information into meaningful insights that support practical decisions.<br>I work with Excel, SQL, Python, Pandas, NumPy and Power BI, with a strong focus on data cleaning, structured analysis, clear visualization and well-documented project workflows. I continuously strengthen my analytical and problem-solving skills and am seeking internship or entry-level opportunities where I can contribute, learn and add measurable value.';
  }

  document.querySelectorAll('#education').forEach(section => {
    section.querySelectorAll('*').forEach(node => {
      if (node.children.length === 0 && node.textContent.trim() === 'Ongoing') node.textContent = 'In Progress';
    });

    const collegeText = Array.from(section.querySelectorAll('p')).find(p => p.textContent.includes('Government Girls College'));
    if (collegeText) {
      collegeText.innerHTML = '<span class="block font-semibold text-gray-300 mb-1">Indira Gandhi University</span><span>Government Girls College, Rewari, Haryana</span>';
    }

    const institute = Array.from(section.querySelectorAll('p')).find(p => p.textContent.includes('Zillion'));
    if (institute) {
      institute.innerHTML = '<a href="https://zillionsoftech.com/" target="_blank" rel="noopener noreferrer" class="font-medium text-gray-300 hover:text-[#f15bb5] transition">Zillionsoftech IT Institute</a>, Rewari';
    }

    const focus = Array.from(section.querySelectorAll('p')).find(p => p.textContent.trim().startsWith('Focus:'));
    if (focus) focus.innerHTML = 'Focus: <span class="text-gray-400">Advanced Excel</span> · <span class="text-gray-400">SQL</span> · <span class="text-gray-400">Python</span> · <span class="text-gray-400">Power BI</span> · <span class="text-gray-400">DAX</span>';
  });

  const cards = document.querySelectorAll('#projectGrid .project-card');
  cards.forEach((card, index) => {
    card.style.setProperty('--project-accent', card.dataset.category === 'excel' ? '#83d39a' : card.dataset.category === 'powerbi' ? '#34d399' : card.dataset.category === 'numpy' ? '#69b8ef' : card.dataset.category === 'mysql' ? '#a99aff' : card.dataset.category === 'fullstack' ? '#f187a9' : '#f4c46a');

    const content = card.querySelector('.p-5:not(.pt-0)') || card.querySelector('div.p-5');
    if (content && !content.querySelector('.project-summary-line')) {
      const line = document.createElement('p');
      line.className = 'project-summary-line';
      line.textContent = index < 8 ? 'Clear analysis • practical insights • reproducible workflow' : 'Structured implementation • measurable outcomes • documented results';
      content.appendChild(line);
    }

    const actionRow = card.querySelector(':scope > div:last-child');
    if (actionRow) {
      actionRow.classList.add('project-actions');
      actionRow.style.gridTemplateColumns = '1fr 1fr';
      actionRow.querySelectorAll('a').forEach((link, linkIndex) => {
        link.classList.add('project-action', linkIndex === 0 ? 'primary' : 'secondary');
        link.classList.remove('w-full', 'text-center', 'block', 'text-xs');
      });
    }

    const firstLink = card.querySelector('.project-actions a');
    if (firstLink && firstLink.textContent.includes('Open dashboard')) {
      firstLink.setAttribute('aria-label', 'Open interactive dashboard');
    }
  });

  const style = document.createElement('style');
  style.textContent = `
    #projectGrid .project-card { border-radius: 18px !important; min-height: 430px; }
    #projectGrid .project-card > div:first-child { min-height: 372px; }
    #projectGrid .project-thumb { height: 190px; }
    #projectGrid .project-summary-line { margin-top: 14px; padding-top: 12px; border-top: 1px solid #30231f; color: #918681; font-size: 10px; letter-spacing: .02em; }
    #projectGrid .project-actions { display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 8px !important; height: 58px; padding: 9px 10px !important; border-top: 1px solid #30231f; }
    #projectGrid .project-action { height: 40px; display: flex !important; align-items: center; justify-content: center; border-radius: 8px !important; font-size: 11px !important; font-weight: 850; transition: .25s; }
    #projectGrid .project-action.primary { border: 1px solid var(--project-accent) !important; background: var(--project-accent) !important; color: #090807 !important; }
    #projectGrid .project-action.secondary { border: 1px solid #3a2d29 !important; background: #171210 !important; color: #ddd5d1 !important; }
    #projectGrid .project-action:hover { filter: brightness(1.08); transform: translateY(-1px); }
    @media(max-width:640px){ #projectGrid .project-thumb { height: 175px; } #projectGrid .project-card { min-height: 410px; } }
  `;
  document.head.appendChild(style);

  const cleanupScript = document.createElement('script');
  cleanupScript.src = 'portfolio-cleanup.js?v=20261218-clean1';
  document.body.appendChild(cleanupScript);
})();
