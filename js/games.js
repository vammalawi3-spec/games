/* ══════════════════════════════════════════════
   EduCore Study — Games Lab JavaScript
   ══════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Subject Filter Tabs ── */
  function initSubjectFilter() {
    const tabs = document.querySelectorAll('.stab');
    const cards = document.querySelectorAll('#gamesGrid [data-subject]');
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        // Update active tab
        tabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');

        const filter = tab.getAttribute('data-filter');

        cards.forEach(function (card) {
          const col = card; // the col-* wrapper has data-subject
          if (filter === 'all' || card.getAttribute('data-subject') === filter) {
            col.style.display = '';
            // Re-trigger reveal animation
            const inner = col.querySelector('.game-card');
            if (inner) {
              inner.style.opacity = '0';
              inner.style.transform = 'translateY(16px)';
              requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                  inner.style.transition = 'opacity .35s ease, transform .35s ease';
                  inner.style.opacity = '1';
                  inner.style.transform = 'translateY(0)';
                });
              });
            }
          } else {
            col.style.display = 'none';
          }
        });
      });
    });
  }

  /* ── Notify Modal ── */
  window.showNotifyModal = function () {
    const modal = new bootstrap.Modal(document.getElementById('notifyModal'));
    modal.show();
  };

  window.submitNotify = function () {
    const emailInput = document.getElementById('notifyEmail');
    const successEl  = document.getElementById('notifySuccess');
    const email = emailInput ? emailInput.value.trim() : '';

    if (!email || !email.includes('@')) {
      emailInput.style.borderColor = '#ff5f5f';
      emailInput.focus();
      return;
    }

    emailInput.style.display = 'none';
    document.querySelector('.notify-input-wrap').style.display = 'none';
    document.querySelector('[onclick="submitNotify()"]').style.display = 'none';
    if (successEl) successEl.style.display = 'block';
  };

  /* ── Card hover tilt (subtle) ── */
  function initCardTilt() {
    const cards = document.querySelectorAll('.game-card');
    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const rect   = card.getBoundingClientRect();
        const cx     = rect.left + rect.width  / 2;
        const cy     = rect.top  + rect.height / 2;
        const dx     = (e.clientX - cx) / (rect.width  / 2);
        const dy     = (e.clientY - cy) / (rect.height / 2);
        card.style.transform = `translateY(-7px) rotateX(${(-dy * 4).toFixed(1)}deg) rotateY(${(dx * 4).toFixed(1)}deg)`;
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ── Init ── */
  document.addEventListener('DOMContentLoaded', function () {
    initSubjectFilter();
    initCardTilt();
  });

})();
