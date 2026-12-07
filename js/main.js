/* =========================================================
   Page behaviour. Load AFTER js/components.js.
   ========================================================= */
(function () {
  // Tell the CSS how tall the header is, so the home hero fills exactly one screen
  var header = document.querySelector('.site-header');
  function setHeaderHeight() {
    if (header) document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
  }
  setHeaderHeight();
  window.addEventListener('resize', setHeaderHeight);

  // Tools dropdown in the menu
  var toggles = document.querySelectorAll('[data-tools-toggle]');
  var menu = document.getElementById('tools-menu');
  if (toggles.length && menu) {
    toggles.forEach(function (toggle) {
      toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') === 'true';
        toggles.forEach(function (item) { item.setAttribute('aria-expanded', String(!open)); });
        menu.hidden = open;
        if (window.matchMedia('(max-width: 600px)').matches && mobileMenu && mobileMenuToggle) {
          mobileMenu.hidden = true;
          mobileMenuToggle.setAttribute('aria-expanded', 'false');
          mobileMenuToggle.setAttribute('aria-label', 'Open navigation');
        }
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) {
        menu.hidden = true;
        toggles.forEach(function (item) { item.setAttribute('aria-expanded', 'false'); });
        toggles[0].focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (!menu.hidden && !menu.contains(e.target) && !Array.prototype.some.call(toggles, function (toggle) { return toggle.contains(e.target); })) {
        menu.hidden = true;
        toggles.forEach(function (item) { item.setAttribute('aria-expanded', 'false'); });
      }
    });
  }

  var mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', function () {
      var open = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      mobileMenuToggle.setAttribute('aria-expanded', String(!open));
      mobileMenuToggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
      mobileMenu.hidden = open;
      if (!open && menu) menu.hidden = true;
    });
  }

  // YouTube pop-up: any link with data-youtube="VIDEO_ID" opens the video
  // in a pop-up on the same page instead of going to YouTube.
  var modal = document.getElementById('video-modal');
  var frame = document.getElementById('video-modal-frame');
  var title = document.getElementById('video-modal-title');
  var lastTrigger = null;

  function closeVideo() {
    if (!modal || !modal.open) return;
    modal.close();
  }

  var prevBtn = modal ? modal.querySelector('[data-video-prev]') : null;
  var nextBtn = modal ? modal.querySelector('[data-video-next]') : null;
  var steps = [];   // the "Watch" links of the tool currently playing
  var current = -1; // index of the playing step within `steps`

  // Load a step's video into the pop-up and update Previous / Next
  function playStep(index) {
    var link = steps[index];
    if (!link) return;
    current = index;
    lastTrigger = link;
    var id = encodeURIComponent(link.getAttribute('data-youtube'));
    var row = link.closest('li');
    var label = row ? row.querySelector('.step-list__label') : null;
    title.textContent = label ? label.textContent : '';
    frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
      '?autoplay=1&rel=0&modestbranding=1" title="' + (title.textContent || 'Video').replace(/"/g, '&quot;') +
      '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    if (prevBtn) prevBtn.hidden = index === 0;
    if (nextBtn) nextBtn.hidden = index === steps.length - 1;
    // Keep keyboard focus inside the pop-up if the focused button just got hidden
    var focused = document.activeElement;
    if (focused && focused.hidden) {
      var other = focused === nextBtn ? prevBtn : nextBtn;
      if (other && !other.hidden) other.focus();
      else modal.querySelector('[data-video-close]').focus();
    }
  }

  if (modal && frame && typeof modal.showModal === 'function') {
    document.querySelectorAll('[data-youtube]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        // Previous / Next move through the steps of the same tool only
        var list = link.closest('ol, ul');
        steps = list ? Array.prototype.slice.call(list.querySelectorAll('[data-youtube]')) : [link];
        playStep(steps.indexOf(link));
        if (!modal.open) modal.showModal();
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', function () { playStep(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { playStep(current + 1); });

    // Close: X button, click outside the video, or Esc (built into <dialog>)
    modal.querySelector('[data-video-close]').addEventListener('click', closeVideo);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeVideo(); });

    // When it closes, remove the iframe so the video stops playing
    modal.addEventListener('close', function () {
      frame.innerHTML = '';
      if (lastTrigger) lastTrigger.focus();
    });
  }
  // (Browsers without <dialog> support simply follow the link to YouTube.)

  // Tools row on the home page: arrow buttons scroll it sideways by one card
  var track = document.querySelector('[data-tool-track]');
  var arrows = document.querySelectorAll('[data-tool-scroll]');
  if (track && arrows.length) {
    var updateArrows = function () {
      var max = track.scrollWidth - track.clientWidth - 6;
      arrows.forEach(function (btn) {
        var dir = Number(btn.getAttribute('data-tool-scroll'));
        btn.disabled = dir < 0 ? track.scrollLeft <= 6 : track.scrollLeft >= max;
      });
    };
    arrows.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = track.querySelector('.tool-card');
        var stepPx = card ? card.getBoundingClientRect().width + 20 : 350;
        track.scrollBy({ left: Number(btn.getAttribute('data-tool-scroll')) * stepPx, behavior: 'smooth' });
      });
    });
    track.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    updateArrows();
  }
})();
