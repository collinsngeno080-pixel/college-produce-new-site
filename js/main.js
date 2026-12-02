/* =========================================================
   Page behaviour. Load AFTER js/components.js.
   ========================================================= */
(function () {
  // Tools dropdown in the menu
  var toggle = document.querySelector('[data-tools-toggle]');
  var menu = document.getElementById('tools-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      menu.hidden = open;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) {
        menu.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (!menu.hidden && !menu.contains(e.target) && !toggle.contains(e.target)) {
        menu.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
      }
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

  if (modal && frame && typeof modal.showModal === 'function') {
    document.querySelectorAll('[data-youtube]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        lastTrigger = link;
        var id = encodeURIComponent(link.getAttribute('data-youtube'));
        var row = link.closest('li');
        var label = row ? row.querySelector('.step-list__label') : null;
        title.textContent = label ? label.textContent : '';
        frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
          '?autoplay=1&rel=0&modestbranding=1" title="' + (title.textContent || 'Video').replace(/"/g, '&quot;') +
          '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
        modal.showModal();
      });
    });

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
})();
