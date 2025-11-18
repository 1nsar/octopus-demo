// ============================================
// HERO ANIMATION - MARKETING EXPERIENCE
// ============================================

class HeroAnimation {
  constructor(options = {}) {
    this.onToast = options.onToast;
    this.steps = [
      {
        user: 'Octopus, sync everything before I start.',
        octopus: 'Already done. Gmail, Slack, Drive, GitHub, and Calendar were indexed quietly while you made coffee.',
        report: [
          '3 unread client emails — replies drafted and ready.',
          'Drive · New client brief uploaded at 07:12 — summary attached.',
          'Slack #support escalation assigned to Priya 7 mins ago.'
        ],
        memory: {
          primary: 'Protects deep focus block from 8–10 AM unless it is a Sev1 pager.',
          meta: 'Context synced · 07:55',
          secondary: 'Prefers async updates — nudges if replies go beyond 4 hours.'
        },
        step: 'connect',
        stepDetail: 'Resynced 5 data sources in 13 seconds.'
      },
      {
        user: 'Can you watch GitHub while I debug the API?',
        octopus: 'On it. Tracking PR #142, error-rate spikes, and related Slack threads — I’ll surface anomalies instantly.',
        report: [
          'API debugging yesterday · 2 hrs — error rate down 18%.',
          'GitHub PR #142 pending review from Maya.',
          'Slack #infra alert acknowledged by Priya at 07:20.'
        ],
        memory: {
          primary: 'Understands you are shipping the billing API this week.',
          meta: 'Systems monitored · 08:10',
          secondary: 'Knows Maya and Priya are the fastest reviewers for this repo.'
        },
        step: 'analyze',
        stepDetail: 'Pattern detection across Gmail, Calendar, GitHub, and Slack.'
      },
      {
        user: 'Give me today’s cognitive report.',
        octopus: 'Here is the snapshot: meetings, key docs, and preserved focus blocks so nothing slips.',
        report: [
          '3 meetings today — product sync moved to 3:30 PM.',
          'Client brief summary ready · 5 actionable bullets.',
          'Blocked 1 hr at 13:00 for focused coding based on calendar load.'
        ],
        memory: {
          primary: 'Flags when meetings invade your afternoon focus block.',
          meta: 'Report generated · 08:30',
          secondary: 'Knows you prefer digestible bullet summaries for new briefs.'
        },
        step: 'report',
        stepDetail: 'Delivered a fresh cognitive report with ranked priorities.'
      },
      {
        user: 'Anything I’m missing before tomorrow?',
        octopus: 'Yes. Tomorrow’s investor prep overlaps with your focus block and two client emails still need replies.',
        report: [
          'Calendar clash tomorrow · Investor prep vs focus block.',
          '3 unread client emails older than 2 hours — drafts ready.',
          'Reminder: follow up on contract redlines for ACME.'
        ],
        memory: {
          primary: 'Remembers you owe ACME a contract response within 24 hrs.',
          meta: 'Reasoning updated · 08:45',
          secondary: 'Surfaced tomorrow’s overlap so you can re-book before EOD.'
        },
        step: 'reason',
        stepDetail: 'Anticipated conflicts and surfaced proactive nudges.'
      }
    ];

    this.userMessageEl = document.getElementById('heroUserMessage');
    this.octopusMessageEl = document.getElementById('heroOctopusMessage');
    this.reportListEl = document.getElementById('heroReportList');
    this.memoryPrimaryEl = document.getElementById('heroMemoryPrimary');
    this.memoryMetaEl = document.getElementById('heroMemoryMeta');
    this.memorySecondaryEl = document.getElementById('heroMemorySecondary');
    this.systemSteps = document.querySelectorAll('.system-step');
    this.triggerBtn = document.getElementById('heroTriggerBtn');

    this.currentIndex = 0;
    this.intervalId = null;
    this.activeTimers = [];

    if (this.userMessageEl && this.octopusMessageEl && this.reportListEl) {
      this.init();
    }
  }

  init() {
    this.renderStep();
    this.intervalId = setInterval(() => this.advance(), 7000);

    if (this.triggerBtn) {
      this.triggerBtn.addEventListener('click', () => {
        this.handleTrigger();
      });
    }
  }

  advance() {
    this.currentIndex = (this.currentIndex + 1) % this.steps.length;
    this.renderStep();
  }

  handleTrigger() {
    this.triggerBtn?.classList.add('pressed');
    setTimeout(() => this.triggerBtn?.classList.remove('pressed'), 280);
    this.toast('Octopus surfaced a fresh snapshot');
    this.advance();
    this.restartInterval();
  }

  restartInterval() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    this.intervalId = setInterval(() => this.advance(), 7000);
  }

  renderStep() {
    this.clearTimers();
    const step = this.steps[this.currentIndex];

    if (this.userMessageEl) this.userMessageEl.textContent = '';
    if (this.octopusMessageEl) this.octopusMessageEl.textContent = '';

    this.typeText(this.userMessageEl, step.user, () => {
      this.typeText(this.octopusMessageEl, step.octopus);
    });
    this.updateReport(step.report);
    this.updateMemories(step.memory);
    this.highlightSystem(step.step, step.stepDetail);
  }

  typeText(element, text, onComplete) {
    if (!element) return;

    let index = 0;
    const interval = setInterval(() => {
      element.textContent = text.slice(0, index + 1);
      index += 1;
      if (index >= text.length) {
        clearInterval(interval);
        this.activeTimers = this.activeTimers.filter((timer) => timer !== interval);
        if (onComplete) onComplete();
      }
    }, 25);

    this.activeTimers.push(interval);
  }

  clearTimers() {
    this.activeTimers.forEach((timer) => clearInterval(timer));
    this.activeTimers = [];
  }

  updateReport(items = []) {
    if (!this.reportListEl) return;
    this.reportListEl.innerHTML = '';

    items.forEach((item, index) => {
      const li = document.createElement('li');
      li.textContent = item;
      li.style.animationDelay = `${index * 0.12}s`;
      this.reportListEl.appendChild(li);
    });
  }

  updateMemories(memory = {}) {
    if (this.memoryPrimaryEl) this.memoryPrimaryEl.textContent = memory.primary || '';
    if (this.memoryMetaEl) this.memoryMetaEl.textContent = memory.meta || '';
    if (this.memorySecondaryEl) this.memorySecondaryEl.textContent = memory.secondary || '';
  }

  highlightSystem(activeStep, detail) {
    this.systemSteps.forEach((stepEl) => {
      const isActive = stepEl.dataset.step === activeStep;
      stepEl.classList.toggle('active', isActive);
      const detailEl = stepEl.querySelector('.step-detail');
      const defaultText = detailEl?.getAttribute('data-default');
      if (detailEl) {
        detailEl.textContent = isActive && detail ? detail : defaultText || detailEl.textContent;
      }
    });
  }

  toast(message) {
    if (typeof this.onToast === 'function') {
      this.onToast(message);
      return;
    }

    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  }
}

// ============================================
// OCTOPUS AI - INTERACTIVE FUNCTIONALITY
// ============================================

class OctopusApp {
  constructor() {
    this.init();
  }

  init() {
    this.updateGreeting();
    this.animateStats();
    this.setupInteractions();
    this.observeCards();
  }

  // Update greeting based on time of day
  updateGreeting() {
    const greetingEl = document.getElementById('greetingText');
    const timeLabelEl = document.getElementById('timeLabel');
    const greetingWordEl = greetingEl?.querySelector('.greeting-word');
    
    if (!greetingEl || !timeLabelEl || !greetingWordEl) return;

    const hour = new Date().getHours();
    let greeting, timeLabel;

    if (hour < 12) {
      greeting = 'Morning';
      timeLabel = 'Morning Report';
    } else if (hour < 17) {
      greeting = 'Afternoon';
      timeLabel = 'Afternoon Report';
    } else {
      greeting = 'Evening';
      timeLabel = 'Evening Report';
    }

    greetingWordEl.textContent = greeting;
    timeLabelEl.textContent = timeLabel;
  }

  // Animate stat counters
  animateStats() {
    const stats = document.querySelectorAll('.stat-value');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
          this.countUp(entry.target);
          entry.target.classList.add('animated');
        }
      });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
  }

  countUp(element) {
    const target = parseInt(element.getAttribute('data-target')) || 0;
    const duration = 1500;
    const steps = 60;
    const increment = target / steps;
    const stepDuration = duration / steps;
    
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current);
      }
    }, stepDuration);
  }

  // Setup all interactive elements
  setupInteractions() {
    // Refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => this.handleRefresh());
    }

    // Action buttons
    document.querySelectorAll('.action-button').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.handleAction(e.target);
      });
    });

    // Quick actions
    document.querySelectorAll('.quick-action').forEach(btn => {
      btn.addEventListener('click', () => {
        this.handleQuickAction(btn);
      });
    });

    // Card hover effects
    document.querySelectorAll('.report-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-2px)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
      });
    });
  }

  // Handle refresh action
  handleRefresh() {
    const btn = document.getElementById('refreshBtn');
    if (!btn) return;

    btn.style.transform = 'rotate(180deg)';
    btn.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
      btn.style.transform = 'rotate(0deg)';
      this.showToast('Report refreshed');
      this.updateGreeting();
    }, 300);
  }

  // Handle action button clicks
  handleAction(button) {
    const actionText = button.textContent.trim();
    this.showToast(`${actionText} — opening...`);
    
    // Add click animation
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
      button.style.transform = 'scale(1)';
    }, 150);
  }

  // Handle quick action clicks
  handleQuickAction(button) {
    const actionText = button.querySelector('span')?.textContent || 'Action';
    this.showToast(`${actionText} — processing...`);
    
    // Add ripple effect
    const ripple = document.createElement('div');
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(94, 23, 235, 0.3);
      width: 0;
      height: 0;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      animation: ripple 0.6s ease-out;
      pointer-events: none;
    `;
    
    button.style.position = 'relative';
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  }

  // Show toast notification
  showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // Observe cards for scroll animations
  observeCards() {
    const cards = document.querySelectorAll('.report-card');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(card);
    });
  }

  // Add ripple animation CSS
  addRippleAnimation() {
    if (!document.getElementById('ripple-styles')) {
      const style = document.createElement('style');
      style.id = 'ripple-styles';
      style.textContent = `
        @keyframes ripple {
          to {
            width: 150px;
            height: 150px;
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }
  }
}

// ============================================
// INITIALIZE APP
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const app = new OctopusApp();
  new HeroAnimation({
    onToast: (message) => app.showToast(message)
  });
  app.addRippleAnimation();
  
  // Add smooth scroll behavior
  document.documentElement.style.scrollBehavior = 'smooth';
  
  // Add loading animation
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.3s ease';
    document.body.style.opacity = '1';
  }, 50);
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', (e) => {
  // R key to refresh
  if (e.key === 'r' && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
    const activeElement = document.activeElement;
    if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
      document.getElementById('refreshBtn')?.click();
    }
  }
  
  // Escape to close any modals (future feature)
  if (e.key === 'Escape') {
    // Handle escape actions
  }
});

// ============================================
// PERFORMANCE OPTIMIZATIONS
// ============================================

// Debounce function for scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Optimize scroll performance
const optimizedScroll = debounce(() => {
  // Handle scroll optimizations if needed
}, 100);

window.addEventListener('scroll', optimizedScroll, { passive: true });

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

// Add focus visible styles
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = `
    *:focus-visible {
      outline: 2px solid var(--color-accent-primary);
      outline-offset: 2px;
      border-radius: 4px;
    }
  `;
  document.head.appendChild(style);
});

// Announce dynamic content changes to screen readers
function announceToScreenReader(message) {
  const announcement = document.createElement('div');
  announcement.setAttribute('role', 'status');
  announcement.setAttribute('aria-live', 'polite');
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  document.body.appendChild(announcement);
  
  setTimeout(() => {
    announcement.remove();
  }, 1000);
}

// Make refresh button announce to screen readers
document.addEventListener('DOMContentLoaded', () => {
  const refreshBtn = document.getElementById('refreshBtn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      setTimeout(() => {
        announceToScreenReader('Report refreshed');
      }, 600);
    });
  }
});

