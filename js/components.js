/* =========================================================
   Shared header (navigation) and footer.
   Edit them HERE ONLY — every page loads this file and the
   markup below is inserted into:
     <div id="site-header"></div>
     <div id="site-footer"></div>
   Each page sets <body data-page="home|how|about|contact">
   so the matching menu item is highlighted.
   ========================================================= */
(function () {
  // The ONE list of tools. Feeds the Tools dropdown and the footer's Tools column.
  // `theme` picks the tile colours: .tools-menu__item--<theme> in css/styles.css.
  var TOOLS = [
    { name: 'ExhibitPro', line: 'Exhibit labels and tabs', href: 'https://collegeproduce.com/exhibitpro',
      logo: 'images/tools/exhibitpro.webp', theme: 'exhibitpro' },
    { name: 'FileLabelPro', line: 'File labels, no mail merge', href: 'https://collegeproduce.com/file-labelpro',
      logo: 'images/tools/filelabelpro.webp', theme: 'filelabelpro' },
    { name: 'CopierTabsPro', line: 'File names to print-ready tabs', href: 'https://collegeproduce.com/copier-tabspro',
      logo: 'images/tools/copiertabspro.webp', theme: 'copiertabspro' },
    { name: 'Exhibit Binder Studio', line: 'Coming soon', href: 'index.html#tools',
      logo: 'images/tools/exhibit-binder-studio.webp', theme: 'ebs' }
  ];

  var ICONS = {
    facebook: '<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"/></svg>',
    instagram: '<svg viewBox="0 0 448 512" aria-hidden="true"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>'
  };

  var page = document.body.getAttribute('data-page') || '';
  function current(name) { return page === name ? ' aria-current="page"' : ''; }

  var header =
    '<a class="skip-link" href="#main">Skip to main content</a>' +
    '<header class="site-header">' +
      '<div class="container site-header__bar">' +
        '<a class="site-header__logo" href="index.html" aria-label="College Produce home">' +
          '<img src="images/logos/college-produce-logo.webp" alt="College Produce"></a>' +
        '<nav class="site-nav" aria-label="Main">' +
          '<button class="site-nav__link" type="button" aria-expanded="false" aria-controls="tools-menu" data-tools-toggle>Tools ' +
            '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>' +
          '<a class="site-nav__link" href="how-it-works.html"' + current('how') + '>How it works</a>' +
          '<a class="site-nav__link" href="about.html"' + current('about') + '>About</a>' +
          '<a class="site-nav__link" href="contact.html"' + current('contact') + '>Contact</a>' +
        '</nav>' +
        '<div class="site-header__social">' +
          '<a class="social-icon" href="https://web.facebook.com/profile.php?id=61587514605022" aria-label="College Produce on Facebook">' + ICONS.facebook + '</a>' +
          '<a class="social-icon" href="https://www.instagram.com/collegeproducetools" aria-label="College Produce on Instagram">' + ICONS.instagram + '</a>' +
          '<a class="social-icon" href="https://www.linkedin.com/company/112228917/" aria-label="College Produce on LinkedIn">' + ICONS.linkedin + '</a>' +
          '</div>' +
          '<button class="mobile-menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open navigation">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
          '</button>' +
      '</div>' +
        '<nav class="mobile-menu" id="mobile-menu" hidden aria-label="Mobile main">' +
          '<div class="container mobile-menu__links">' +
            '<button class="mobile-menu__link" type="button" data-tools-toggle aria-expanded="false" aria-controls="tools-menu">Tools</button>' +
            '<a class="mobile-menu__link" href="how-it-works.html"' + current('how') + '>How it works</a>' +
            '<a class="mobile-menu__link" href="about.html"' + current('about') + '>About</a>' +
            '<a class="mobile-menu__link" href="contact.html"' + current('contact') + '>Contact</a>' +
          '</div>' +
        '</nav>' +
      '<div class="tools-menu" id="tools-menu" hidden>' +
        '<div class="container tools-menu__grid">' +
          TOOLS.map(function (t) {
            return '<a class="tools-menu__item tools-menu__item--' + t.theme + '" href="' + t.href + '">' +
              '<span class="tools-menu__logo"><img src="' + t.logo + '" alt="' + t.name + '"></span>' +
              '<span class="tools-menu__line">' + t.line + '</span></a>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</header>';

  var footer =
    '<footer class="site-footer">' +
      '<div class="container site-footer__inner">' +
        '<div class="site-footer__cols">' +
          '<div class="site-footer__col">' +
            '<img class="site-footer__logo" src="images/logos/college-produce-logo-white.webp" alt="College Produce">' +
            '<span class="site-footer__tagline">Built where the work happens.</span>' +
          '</div>' +
          '<div class="site-footer__col">' +
            '<span class="site-footer__heading">TOOLS</span>' +
            TOOLS.map(function (t) {
              var label = t.line === 'Coming soon' ? t.name + ' (coming soon)' : t.name;
              return '<a href="' + t.href + '">' + label + '</a>';
            }).join('') +
          '</div>' +
          '<div class="site-footer__col">' +
            '<span class="site-footer__heading">COMPANY</span>' +
            '<a href="index.html">Home</a>' +
            '<a href="how-it-works.html">How it works</a>' +
            '<a href="about.html">About</a>' +
            '<a href="contact.html">Contact</a>' +
          '</div>' +
          '<div class="site-footer__col">' +
            '<span class="site-footer__heading">CONTACT</span>' +
            '<a href="tel:+13057019894">305-701-9894</a>' +
            '<a href="mailto:info@collegeproduce.com">info@collegeproduce.com</a>' +
            '<address class="site-footer__address">150 SE 2nd Ave, Suite 329<br>Miami, FL 33131</address>' +
          '</div>' +
        '</div>' +
        '<div class="site-footer__bottom">' +
          '<span>&copy; ' + new Date().getFullYear() + ' College Produce, Inc. &middot; <a href="https://collegeproduce.com/terms">Terms</a> &middot; <a href="https://collegeproduce.com/privacy">Privacy</a></span>' +
          '<div class="site-footer__social">' +
            '<a href="https://x.com/collegeproduce" aria-label="College Produce on X"><img src="images/icons/x.png" alt=""></a>' +
            '<a href="https://www.youtube.com/@CollegeProducetools" aria-label="College Produce on YouTube"><img src="images/icons/youtube.png" alt=""></a>' +
            '<a href="https://www.tiktok.com/@collegeproducetools" aria-label="College Produce on TikTok"><img src="images/icons/tiktok.png" alt=""></a>' +
            '<a href="https://www.reddit.com/user/CollegeProduce/" aria-label="College Produce on Reddit"><img src="images/icons/reddit.png" alt=""></a>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</footer>';

  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;
})();
