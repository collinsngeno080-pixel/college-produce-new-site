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
  // Contact form. Each request goes two places, the same way the FileLabelPro form works:
  //  1. collegeproduce.com/api/send-email: the email to info@collegeproduce.com and the
  //     thank-you email to the visitor (what collegeproduce.com/contact does today).
  //  2. HubSpot (portal 243506781) with the Forms API, so the lead lands in the CRM, the
  //     same way the Lit & More form does. Left side is the input name, right side the
  //     HubSpot property internal name.
  // The visitor sees the thank-you message if either one goes through.
  var form = document.getElementById('contact-form');
  if (form) {
    var EMAIL_API = 'https://collegeproduce.com/api/send-email';
    var HS_PORTAL = '243506781';
    var HS_FORM = 'e5cd1b23-04df-44b1-b050-dbbc057372f8'; // HubSpot form "College Produce - Contact Form"
    var FIELDS = [['firstName', 'firstname'], ['lastName', 'lastname'], ['email', 'email'], ['phone', 'phone'], ['message', 'message']];
    var sendBtn = document.getElementById('form-send');
    var sendErr = document.getElementById('form-error');
    var thanks = document.getElementById('form-thanks');
    var hutk = function () {
      var m = document.cookie.match(/(?:^|; )hubspotutk=([^;]*)/);
      return m ? decodeURIComponent(m[1]) : '';
    };
    var ok = function (r) {
      if (!r.ok) throw new Error(r.url + ' ' + r.status);
      return true;
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      sendErr.hidden = true;
      var values = {};
      FIELDS.forEach(function (f) { values[f[0]] = (form.elements[f[0]].value || '').trim(); });

      var sends = [fetch(EMAIL_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      }).then(ok)];

      if (HS_FORM) {
        // Blank optional fields are left out so they don't wipe a value HubSpot already holds
        var fields = FIELDS.filter(function (f) { return values[f[0]]; }).map(function (f) {
          return { objectTypeId: '0-1', name: f[1], value: values[f[0]] };
        });
        var context = { pageUri: location.href, pageName: document.title };
        var tk = hutk();
        if (tk) context.hutk = tk;
        sends.push(fetch('https://api.hsforms.com/submissions/v3/integration/submit/' + HS_PORTAL + '/' + HS_FORM, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields: fields, context: context })
        }).then(ok));
      }

      sendBtn.disabled = true;
      sendBtn.textContent = 'Sending…';
      Promise.all(sends.map(function (p) {
        return p.then(function () { return true; }, function (err) { console.error('[contact form]', err); return false; });
      })).then(function (results) {
        if (results.indexOf(true) === -1) throw new Error('not sent');
        form.hidden = true;
        thanks.hidden = false;
        thanks.focus();
      }).catch(function () {
        sendErr.hidden = false;
      }).then(function () {
        sendBtn.disabled = false;
        sendBtn.textContent = 'Send request';
      });
    });
  }
})();
