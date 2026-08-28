document.getElementById('year').textContent = new Date().getFullYear();

/* =========================================================
   1) HERO TERMINAL TYPING SEQUENCE
========================================================= */
const terminalBody = document.getElementById('terminalBody');

const bootLines = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', html: '<span class="out-name">Omar</span>' },
  { type: 'cmd', text: 'cat role.txt' },
  { type: 'out', html: '<span class="out-role">Software Developer — Python &amp; Automation</span>' },
  { type: 'cmd', text: 'echo $STATUS' },
  { type: 'out', html: 'building things that save time.' },
];

function typeText(el, text, speed = 32) {
  return new Promise(resolve => {
    let i = 0;
    (function step() {
      if (i <= text.length) {
        el.textContent = text.slice(0, i);
        i++;
        setTimeout(step, speed);
      } else {
        resolve();
      }
    })();
  });
}

async function runBoot() {
  for (const line of bootLines) {
    const lineEl = document.createElement('div');
    lineEl.className = 'terminal__line';

    if (line.type === 'cmd') {
      const prompt = document.createElement('span');
      prompt.className = 'prompt';
      prompt.textContent = '$';
      const cmdSpan = document.createElement('span');
      lineEl.appendChild(prompt);
      lineEl.appendChild(cmdSpan);
      terminalBody.appendChild(lineEl);
      await typeText(cmdSpan, line.text);
      await wait(180);
    } else {
      lineEl.innerHTML = line.html;
      terminalBody.appendChild(lineEl);
      await wait(220);
    }
  }
  const cursorLine = document.createElement('div');
  cursorLine.className = 'terminal__line';
  cursorLine.innerHTML = '<span class="prompt">$</span><span class="terminal__cursor"></span>';
  terminalBody.appendChild(cursorLine);
}

function wait(ms){ return new Promise(r => setTimeout(r, ms)); }

runBoot();

/* =========================================================
   2) TABS + EXPLORER + SCROLLSPY SYNC
========================================================= */
const tabs = Array.from(document.querySelectorAll('.tab'));
const explorerFiles = Array.from(document.querySelectorAll('.explorer__file'));
const sections = Array.from(document.querySelectorAll('.section[id]'));

function setActive(targetId){
  tabs.forEach(t => t.classList.toggle('is-active', t.dataset.target === targetId));
  explorerFiles.forEach(f => f.classList.toggle('is-active', f.dataset.target === targetId));
}

function goTo(targetId){
  const el = document.getElementById(targetId);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  setActive(targetId);
  closeExplorerOnMobile();
}

tabs.forEach(tab => tab.addEventListener('click', () => goTo(tab.dataset.target)));
explorerFiles.forEach(f => f.addEventListener('click', () => goTo(f.dataset.target)));

const spy = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) setActive(entry.target.id);
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

sections.forEach(s => spy.observe(s));

/* mobile explorer toggle */
const explorer = document.getElementById('explorer');
const explorerToggle = document.getElementById('explorerToggle');
explorerToggle.addEventListener('click', () => explorer.classList.toggle('is-open'));
function closeExplorerOnMobile(){
  if (window.innerWidth <= 900) explorer.classList.remove('is-open');
}

/* =========================================================
   3) SCROLL REVEAL
========================================================= */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

/* =========================================================
   4) SKILLS (edit this small array to change the grid)
========================================================= */
const SKILLS = [
  { key: 'lang',  val: 'Python' },
  { key: 'lang',  val: 'JavaScript' },
  { key: 'field', val: 'Automation' },
  { key: 'tools', val: 'Git' },
  { key: 'tools', val: 'Linux / Bash' },
  { key: 'field', val: 'Scripting' },
];

const skillsGrid = document.getElementById('skillsGrid');
SKILLS.forEach(s => {
  const card = document.createElement('div');
  card.className = 'skill-card';
  card.innerHTML = `<span class="skill-card__key">${s.key}</span><span class="skill-card__val">${s.val}</span>`;
  skillsGrid.appendChild(card);
});

/* =========================================================
   5) PROJECTS — rendered from projects-data.js (window.PROJECTS)
========================================================= */
const projectsList = document.getElementById('projectsList');
const viewerFilename = document.getElementById('viewerFilename');
const viewerSummary = document.getElementById('viewerSummary');
const viewerTags = document.getElementById('viewerTags');
const viewerLinks = document.getElementById('viewerLinks');
const viewerCode = document.getElementById('viewerCode');

function langClass(language){
  const map = { Python: 'python', JavaScript: 'javascript', TypeScript: 'typescript', HTML: 'xml', CSS: 'css', Bash: 'bash' };
  return map[language] || 'plaintext';
}

function renderProject(index){
  const p = PROJECTS[index];
  if (!p) return;

  Array.from(projectsList.children).forEach((li, i) => li.classList.toggle('is-active', i === index));

  viewerFilename.textContent = p.filename || p.title;
  viewerSummary.textContent = p.summary || '';
  viewerTags.innerHTML = (p.tags || []).map(t => `<span>${t}</span>`).join('');

  viewerLinks.innerHTML = '';
  if (p.github) viewerLinks.innerHTML += `<a href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>`;
  if (p.demo)   viewerLinks.innerHTML += `<a href="${p.demo}" target="_blank" rel="noopener">Live demo ↗</a>`;

  viewerCode.className = 'language-' + langClass(p.language);
  viewerCode.textContent = p.code || '// no code preview provided';

  if (window.hljs) hljs.highlightElement(viewerCode);
}

function initProjects(){
  if (!window.PROJECTS || !PROJECTS.length) return;

  PROJECTS.forEach((p, i) => {
    const li = document.createElement('li');
    li.className = 'project-item';
    li.innerHTML = `<span class="project-item__dot"></span>${p.filename || p.title}`;
    li.addEventListener('click', () => renderProject(i));
    projectsList.appendChild(li);
  });

  renderProject(0);
}

initProjects();
