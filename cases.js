const caseFlows = [
  {
    id: 'interview',
    label: 'Interview kit',
    time: '08:02',
    progress: 82,
    agents: [
      { icon: '🛰️', task: 'Calendar sync', state: 'done' },
      { icon: '🔗', task: 'Interviewer intel', state: 'live' },
      { icon: '🧠', task: 'News pulse', state: 'live' },
      { icon: '🧩', task: 'Drill picker', state: 'queue' }
    ],
    tray: ['Calendar', 'Gmail', 'LinkedIn', 'LeetCode'],
    steps: [
      { label: 'Prep time blocked', state: 'done' },
      { label: 'Intel cards ready', state: 'live' },
      { label: 'Practice queued', state: 'queue' }
    ],
    orbit: [
      { icon: '📅', top: '-30px', left: '55%' },
      { icon: '✉️', top: '40%', left: '-30px' },
      { icon: '🔗', top: '40%', right: '-25px' },
      { icon: '🧩', bottom: '-20px', left: '35%' }
    ]
  },
  {
    id: 'student',
    label: 'Finals sprint',
    time: '14:10',
    progress: 68,
    agents: [
      { icon: '📚', task: 'Syllabus import', state: 'done' },
      { icon: '🧪', task: 'Weak spot scan', state: 'live' },
      { icon: '🧠', task: 'Plan builder', state: 'live' },
      { icon: '📅', task: 'Calendar drop', state: 'queue' }
    ],
    tray: ['Canvas', 'Grades', 'Notion', 'Calendar'],
    steps: [
      { label: 'Topics prioritized', state: 'done' },
      { label: 'Board generated', state: 'live' },
      { label: 'Daily blocks syncing', state: 'queue' }
    ],
    orbit: [
      { icon: '📚', top: '-20px', left: '50%' },
      { icon: '🧠', top: '20%', right: '-25px' },
      { icon: '📅', bottom: '10%', left: '-25px' },
      { icon: '✅', bottom: '-15px', right: '30%' }
    ]
  },
  {
    id: 'engineer',
    label: 'Shipping mode',
    time: '17:45',
    progress: 74,
    agents: [
      { icon: '💻', task: 'PR triage', state: 'done' },
      { icon: '🧪', task: 'CI watcher', state: 'live' },
      { icon: '💬', task: 'Slack mute', state: 'live' },
      { icon: '⚡', task: 'Ship list', state: 'queue' }
    ],
    tray: ['GitHub', 'CI', 'Slack', 'Focus block'],
    steps: [
      { label: 'Blocking issues tagged', state: 'done' },
      { label: 'Noise paused', state: 'live' },
      { label: 'Ship list staged', state: 'queue' }
    ],
    orbit: [
      { icon: '💻', top: '-25px', left: '60%' },
      { icon: '💬', top: '10%', left: '-25px' },
      { icon: '🧪', bottom: '15%', right: '-20px' },
      { icon: '⚡', bottom: '-20px', left: '30%' }
    ]
  },
  {
    id: 'founder',
    label: 'Operator brief',
    time: '06:40',
    progress: 90,
    agents: [
      { icon: '🧠', task: 'KPI sweep', state: 'done' },
      { icon: '💵', task: 'Revenue pulse', state: 'done' },
      { icon: '👥', task: 'Hiring loops', state: 'live' },
      { icon: '📊', task: 'Calendar remix', state: 'live' }
    ],
    tray: ['Notion', 'Stripe', 'ATS / CRM', 'Calendar'],
    steps: [
      { label: 'Brief drafted', state: 'done' },
      { label: 'Risks surfaced', state: 'live' },
      { label: 'Day reshaped', state: 'live' }
    ],
    orbit: [
      { icon: '🧠', top: '-30px', left: '45%' },
      { icon: '💵', top: '15%', right: '-25px' },
      { icon: '👥', bottom: '5%', left: '-25px' },
      { icon: '📊', bottom: '-25px', right: '35%' }
    ]
  }
];

const selectors = Array.from(document.querySelectorAll('#caseSelector button'));
const agentStreamEl = document.getElementById('agentStream');
const agentTrayEl = document.getElementById('agentTray');
const agentStepsEl = document.getElementById('agentSteps');
const progressRingEl = document.getElementById('agentProgress');
const progressValueEl = document.getElementById('agentProgressValue');
const labelEl = document.getElementById('caseLabel');
const timeEl = document.getElementById('caseTime');
const orbitEl = document.getElementById('caseOrbit');

let activeIndex = 0;
let autoTimer;

function renderAgents(agents) {
  agentStreamEl.innerHTML = '';
  agents.forEach(agent => {
    const card = document.createElement('div');
    card.className = 'agent-card';
    card.dataset.state = agent.state;
    card.innerHTML = `
      <div class="agent-avatar">${agent.icon}</div>
      <div class="agent-info">
        <h4>${agent.task}</h4>
        <span class="agent-status">${agent.state === 'done' ? 'Complete' : agent.state === 'live' ? 'In flight' : 'Queued'}</span>
      </div>
    `;
    agentStreamEl.appendChild(card);
  });
}

function renderTray(chips = []) {
  agentTrayEl.innerHTML = '';
  chips.forEach(chip => {
    const span = document.createElement('span');
    span.className = 'agent-chip';
    span.textContent = chip;
    agentTrayEl.appendChild(span);
  });
}

function renderSteps(steps = []) {
  agentStepsEl.innerHTML = '';
  steps.forEach(step => {
    const li = document.createElement('li');
    li.dataset.state = step.state;
    li.textContent = step.label;
    agentStepsEl.appendChild(li);
  });
}

function renderOrbit(points = []) {
  orbitEl.innerHTML = '';
  points.forEach(point => {
    const dot = document.createElement('div');
    dot.className = 'orbit-dot active';
    dot.textContent = point.icon;
    Object.entries(point).forEach(([key, value]) => {
      if (key !== 'icon') {
        dot.style[key] = value;
      }
    });
    orbitEl.appendChild(dot);
  });
}

function setProgress(value = 0) {
  const clamped = Math.max(0, Math.min(100, value));
  progressRingEl.style.background = `conic-gradient(#38bdf8 ${clamped}%, rgba(248, 250, 252, 0.08) ${clamped}% 100%)`;
  progressValueEl.textContent = `${clamped}%`;
}

function setActiveFlow(index) {
  activeIndex = index;
  const flow = caseFlows[index];
  selectors.forEach((btn, idx) => btn.classList.toggle('active', idx === index));
  labelEl.textContent = flow.label;
  timeEl.textContent = flow.time;
  renderAgents(flow.agents);
  renderTray(flow.tray);
  renderSteps(flow.steps);
  renderOrbit(flow.orbit);
  setProgress(flow.progress);
}

function autoplay() {
  autoTimer = setInterval(() => {
    const next = (activeIndex + 1) % caseFlows.length;
    setActiveFlow(next);
  }, 7000);
}

selectors.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    clearInterval(autoTimer);
    setActiveFlow(idx);
    autoplay();
  });
});

if (agentStreamEl && progressRingEl) {
  setActiveFlow(0);
  autoplay();
}

