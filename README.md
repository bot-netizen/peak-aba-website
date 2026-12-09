# Peak ABA Services website

New website for Peak ABA Services, an ABA therapy clinic with two centres in Brampton, Ontario. It replaces the old WordPress site at peakabaservices.com.

The site is built with [Astro](https://astro.build) and produces plain HTML pages: no database, no admin login and no plugins, so there is little on the server to attack or to keep updated.

## Run it

```bash
npm install
npm run dev       # local site at http://localhost:4321
npm run build     # builds the site into dist/
npm run preview   # serves the built site
```

## Pages

| Address | Page |
|---|---|
| `/` | Home |
| `/services/` | Services overview |
| `/services/aba-ibi-therapy/` | ABA / IBI therapy |
| `/services/language-communication/` | Language and communication |
| `/services/social-skills-groups/` | Social skills and groups |
| `/services/behavioural-therapy/` | Behavioural therapy |
| `/getting-started/` | Getting started |
| `/funding/` | Funding and the Ontario Autism Program |
| `/programs-events/` | Programs and events |
| `/faq/` | FAQ |
| `/about/` | About us |
| `/locations/` | Locations |
| `/contact/` | Contact and booking form |
| `/privacy/`, `/accessibility/`, `/terms/` | Legal pages (drafts) |

## Where things are

- `src/layouts/Layout.astro`: the page shell: page title, search and social-sharing tags, and clinic details for Google.
- `src/components/Header.astro` and `Footer.astro`: the menu bar, the phone menu and the footer, shared by every page.
- `src/styles/global.css`: site-wide styles and the colours.
- `src/pages/`: one file per page.
- `public/images/`: photos. `high-five.jpg` and `logo-mark.jpg` are Peak's own; the others are free [Unsplash](https://unsplash.com/license) photos.
- `public/_redirects`: sends the old WordPress addresses to the new pages, for Cloudflare Pages or Netlify.

## Design

- **Colours:** navy `#14233C`, green `#00804B`, blue `#2368A8`, sun `#FFD27A`, plus light mint, sky and cream backgrounds.
- **Contrast:** the green and blue are darker than on the old site so that white text and links meet WCAG AA contrast.
- **Fonts:** Outfit for headings and Inter for body text, from Google Fonts.
- **Screen sizes:** layouts adapt to the page width. The full menu shows above 1,100 px; below that it becomes a menu button.

## Before launch

- [ ] **Contact form:** it needs somewhere to send messages. Choose a form service that suits a health clinic (PHIPA); the form currently posts to `/contact/`, which does nothing on a static host.
- [ ] **Owner details:** fill in everything in `[brackets]`: hours, wait time, prices, group sizes and ages, languages, the founder's story, team names and photos.
- [ ] **Programs and events:** replace the example cards with real programs.
- [ ] **Remaining links:** add the official links on the Funding page, the social media links, Careers, and the program "Details" links (still `#`).
- [ ] **Legal pages:** get the full privacy policy and terms from the owner or an advisor.
- [ ] **Hosting:** choose Cloudflare Pages or Netlify, point the domain at it, and check the redirects.
- [ ] **Google reviews:** confirm the rating (4.2) and review quotes are current.
