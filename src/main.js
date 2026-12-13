import './styles/main.css';

const POLICY_CONTENT = {
  'contact-support': {
    eyebrow: 'Student Support',
    title: 'Contact Growth Adda Support',
    body: 'Need help with your Harmonium or Keyboard practice plan, payment receipt, or PDF workbook download? Reach us at support@growthadda.in and our music education team responds within 24 hours (Mon–Sat, 10 AM – 6 PM IST).',
  },
  'privacy-policy': {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    body: 'Growth Adda collects only your name and email address at enrollment to generate your course receipt, deliver the 4 Days • 35 Powerful Alankars workbook, and share curriculum updates. We never sell or rent learner data to third parties.',
  },
  'terms-of-service': {
    eyebrow: 'Legal',
    title: 'Terms of Service',
    body: 'Your ₹499 enrollment grants a personal, non-transferable lifetime license to the 4 Days • 35 Powerful Alankars PDF workbook, fingering tables, and future syllabus additions for individual practice.',
  },
  'refund-policy': {
    eyebrow: 'Policy',
    title: 'Refund & Cancellation Policy',
    body: 'Because the 4-Day Alankar Workbook PDF is delivered immediately upon payment verification, completed downloads are generally non-refundable. Duplicate charges or technical delivery issues are resolved or refunded within 5–7 business days.',
  },
  'community-guidelines': {
    eyebrow: 'Community',
    title: 'Community Guidelines',
    body: 'Growth Adda is a respectful, encouraging practice space for musicians of all skill levels. Share your daily 5-minute progress milestones, offer constructive feedback, and keep discussions focused on music craft.',
  },
};

function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  if (!menuBtn || !mobileDrawer) return;

  menuBtn.addEventListener('click', () => {
    const isHidden = mobileDrawer.hasAttribute('hidden');
    if (isHidden) {
      mobileDrawer.removeAttribute('hidden');
      menuBtn.setAttribute('aria-expanded', 'true');
    } else {
      mobileDrawer.setAttribute('hidden', '');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  mobileDrawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.setAttribute('hidden', '');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

function setupTabs(groupName) {
  const tabs = document.querySelectorAll(`[data-tab-group="${groupName}"]`);
  const panels = document.querySelectorAll(`[data-panel-group="${groupName}"]`);

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');
      tabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.setAttribute('tabindex', active ? '0' : '-1');
        t.classList.toggle('bg-primary', active);
        t.classList.toggle('text-on-primary', active);
        t.classList.toggle('text-on-surface-variant', !active);
      });

      panels.forEach((panel) => {
        if (panel.id === targetId) {
          panel.removeAttribute('hidden');
        } else {
          panel.setAttribute('hidden', '');
        }
      });
    });
  });
}

function initCurriculumUnlock() {
  const unlockBtn = document.getElementById('unlock-curriculum-btn');
  const unlockOverlay = document.getElementById('curriculum-unlock-overlay');
  const tabsInner = document.getElementById('curriculum-tabs-inner');
  if (!unlockBtn || !unlockOverlay || !tabsInner) return;

  unlockBtn.addEventListener('click', () => {
    tabsInner.classList.remove('blur-md', 'select-none', 'pointer-events-none');
    unlockOverlay.setAttribute('hidden', '');
    const firstDayTab = document.getElementById('tab-day1');
    if (firstDayTab) firstDayTab.focus();
  });
}

function initScrollReveals() {
  const reveals = document.querySelectorAll('.reveal-section');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
}

function initCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  const closeBtn = document.getElementById('close-checkout');
  const form = document.getElementById('checkout-form');
  const successMsg = document.getElementById('checkout-success');

  document.querySelectorAll('[data-open-checkout]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) {
        modal.removeAttribute('hidden');
        if (successMsg) successMsg.setAttribute('hidden', '');
      }
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.setAttribute('hidden', ''));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.setAttribute('hidden', '');
    });
  }

  if (form && successMsg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('input[type="text"]');
      const emailInput = form.querySelector('input[type="email"]');
      const nameVal = nameInput ? encodeURIComponent(nameInput.value.trim() || 'Learner') : 'Learner';
      const emailVal = emailInput
        ? encodeURIComponent(emailInput.value.trim() || 'learner@growthadda.in')
        : 'learner@growthadda.in';
      const txnId = `GA-PAY-20261213-${Math.floor(100 + Math.random() * 900)}`;

      successMsg.removeAttribute('hidden');
      setTimeout(() => {
        window.location.href = `/payment-callback.html?status=success&txn=${txnId}&name=${nameVal}&email=${emailVal}`;
      }, 450);
    });
  }
}

function initPolicyModal() {
  const modal = document.getElementById('policy-modal');
  const closeBtn = document.getElementById('close-policy');
  const eyebrow = document.getElementById('policy-eyebrow');
  const title = document.getElementById('policy-title');
  const body = document.getElementById('policy-body');

  if (!modal || !eyebrow || !title || !body) return;

  document.querySelectorAll('[data-policy-key]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const key = trigger.getAttribute('data-policy-key');
      const entry = POLICY_CONTENT[key];
      if (!entry) return;
      eyebrow.textContent = entry.eyebrow;
      title.textContent = entry.title;
      body.textContent = entry.body;
      modal.removeAttribute('hidden');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.setAttribute('hidden', ''));
  }
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.setAttribute('hidden', '');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  setupTabs('instrument');
  setupTabs('days');
  initCurriculumUnlock();
  initScrollReveals();
  initCheckoutModal();
  initPolicyModal();
});
