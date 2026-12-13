import './styles/main.css';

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

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  setupTabs('instrument');
  setupTabs('days');
  initCurriculumUnlock();
  initScrollReveals();
  initCheckoutModal();
});
