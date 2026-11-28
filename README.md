# NextBite: 下一口 — official website

Bilingual, buildless static website for GitHub Pages. No app source, API keys, production database connection, analytics, external fonts, or fake contact form.

## Pages
Home, About, Privacy Policy, Terms, Community Guidelines, Support, Account Deletion, AI Privacy Notice, 404. English at the root; Traditional Chinese under `zh-TW/`. Language links preserve the page.

## Local preview
Run `python3 -m http.server 4173 --bind 127.0.0.1` from this directory. Open http://127.0.0.1:4173/.
No dependency installation or build step.

## Publishing
In repository Settings → Pages, select Deploy from a branch → main → / (root). Public URL: https://aig-the-lion.github.io/nextbite-website/.
The root 404 page uses the project base URL so nested missing URLs can return Home correctly.

## Support email
Set the verified public address in `assets/config.js` → `supportEmail`. Until configured, contact destinations remain unavailable; no form pretends to send a message. Review the introductory support copy in both languages when the channel opens.
Keep `appStoreURL` null until a real listing exists; add a real download link only after verification.

## Legal documents
All legal pages are clearly labeled preparation pages, not final policies. Replace the status notice and planned topics only with approved documents; update dates/version and numbered sections in both languages. Keep matching section IDs and table-of-contents links. Review print output. Do not publish private drafts or promise unimplemented behavior.
Account deletion instructions and timelines must wait for verification of the actual workflow.

## Branding
`assets/nextbite-app-icon.svg` is the owner-supplied test icon, preserved unchanged. Replace it with the approved final icon when ready. The preview is an actual simulator capture of the current Find screen in Traditional Chinese. It contains no account name, precise address, private history or invented restaurant facts.
BiteBot AI and Food Passport are not advertised as available. The existing local preference parser is distinguished from external AI on the AI notice.

## Theme/accessibility
System appearance with an optional local theme preference. Semantic HTML, keyboard focus, skip link, minimum 16px body text, reduced-motion support, print styles. No tracking cookies; the optional theme preference is stored only in this browser.

## Future custom domain
After acquiring a domain, configure it under Settings → Pages → Custom domain, verify ownership, and add the DNS records GitHub specifies. Enable HTTPS once provisioning completes. Update canonical/alternate/OG URLs, sitemap, robots and the 404 base URL to match. Do not add an unowned domain or a placeholder CNAME.
