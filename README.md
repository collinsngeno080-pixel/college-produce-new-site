# College Produce website — redesign handoff

Static HTML/CSS/JS for the redesigned College Produce site (home, How it works, About, Contact).
Open `index.html` in a browser to view it. No build step is needed.

## Folder structure

```
college-produce-site/
├── index.html            Home page
├── how-it-works.html     How it works (each tool's video + step-by-step YouTube links)
├── about.html            About page (new; the "Philosophy" content moved here)
├── contact.html          Contact page (same form fields as today + contact details beside it)
├── css/
│   └── styles.css        ALL styles for every page (colours and fonts are variables at the top)
├── js/
│   ├── components.js     The SHARED navigation and footer, defined once
│   └── main.js           Page behaviour (Tools dropdown, YouTube video pop-up)
└── images/
    ├── logos/            College Produce logo (colour for the menu, white for the footer)
    ├── tools/            ExhibitPro, FileLabelPro, CopierTabsPro, Exhibit Binder Studio logos
    └── icons/            Footer social icons (X, YouTube, TikTok, Reddit)
```

## Where things go

| What | Where |
|---|---|
| Page content (HTML) | `index.html`, `how-it-works.html`, `about.html`, `contact.html` |
| Styles (CSS) | `css/styles.css` only. No page has its own stylesheet. |
| Navigation menu + footer | `js/components.js` only. Every page has `<div id="site-header">` and `<div id="site-footer">`, which this file fills in. Change the menu or footer here once and it updates on every page. |
| Which menu item is highlighted | The `data-page` attribute on each page's `<body>` (`home`, `how`, `about`, `contact`) |
| Images | `images/`. Paths in the HTML are relative (for example `images/tools/exhibitpro.webp`). |
| Menu social icons (Facebook, Instagram, LinkedIn) | Inline SVG inside `js/components.js` |
| Footer social icons (X, YouTube, TikTok, Reddit) | `images/icons/` |
| YouTube step videos | `how-it-works.html`. Each "Watch" link has `data-youtube="VIDEO_ID"`. `js/main.js` plays it in a pop-up on the same page (close with ✕, Esc or a click outside; the video stops on close). To add a video, add a link with the video's ID. |

If your platform has its own templating (includes, partials, layouts), move the header and footer markup from `js/components.js` into a server-side include so it also works without JavaScript.

## Page URLs

The files link to each other by file name. On the live site, map them as:

| File | Live URL |
|---|---|
| `index.html` | `/` |
| `how-it-works.html` | `/how-it-works` |
| `about.html` | `/about` (this page does not exist yet; `/about` currently returns "Page not found") |
| `contact.html` | `/contact` |

## Before going live (TODO)

1. **Logo and tool logo files.** The images in `images/` are smaller copies taken from the current site. Swap in the original full-size files:
   - `/assets/college_produce_logo-VBTrRBH8.png` (menu logo)
   - `/images/Footer logo (2).png` (footer logo)
   - `/assets/exhibit_pro_logo-B635LGj5.png`, `/assets/fl-logo-CEDxq763.png`, `/assets/ct-logo-FKrA57w2.png`, `/assets/ebs-logo-DjmJj-_7.png` (tool logos)
2. **Home page photo.** Replace the placeholder in the home page's top section with a photo of the finished results (labelled exhibits, file labels and printed tabs).
3. **About page.** Kris to supply the founding story, a short bio and a photo (marked with `[ ]`).
4. **Phone number.** Done. The site uses 305-701-9894.
5. **Contact form.** `js/main.js` sends each request to `collegeproduce.com/api/send-email` (the emails `/contact` sends today) and to HubSpot with the Forms API (portal 243506781), the same way the Lit & More form does, then shows a thank-you message. To do: put the ID of the HubSpot form "College Produce - Contact Form" in `HS_FORM` in `js/main.js`. Until then only the emails are sent.
6. **Privacy Policy link.** On the current live contact form, "Privacy Policy" opens the ExhibitPro Terms page. In this code it points to `/privacy`.
7. **How it works videos.** The overview videos load from the existing files on collegeproduce.com. The 12 YouTube step videos open in a pop-up. Test each one on the live site, and make sure embedding is allowed on each video in YouTube Studio.
8. **Tool links.** Tool cards link to the existing tool pages and sign-up pages on collegeproduce.com. Check they're still correct.
9. **Search engines.** Every page has `<meta name="robots" content="noindex, nofollow">` and `robots.txt` blocks all crawlers, to keep the vercel.app preview out of Google. At launch, remove the robots line from each page and replace `robots.txt` with one that allows crawling and points to `https://collegeproduce.com/sitemap.xml`. Each page's canonical already points to its collegeproduce.com address.
10. **Tracking.** Every page loads Google Tag Manager (GTM-KXQVJ8HF) and the HubSpot tracking code (portal 243506781), the same as collegeproduce.com.

## Design tokens

Colours, radius and container width are CSS variables at the top of `css/styles.css` (`--brown`, `--green`, `--clay`, `--navy` and so on). The font is Inter, loaded from Google Fonts in each page's `<head>`.
