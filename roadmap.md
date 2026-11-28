# Floating Q&A chat

- [x] Add desktop corner popup and mobile drawer with close/back controls, persistent conversations, safe-area spacing and accessible focus handling.
- [x] Verified real answers and enquiry/booking buttons at 320px, 430px and 1280px; closing/reopening preserves conversation and page position, Escape restores launcher focus, and all 19 tests pass.

# Refined Aviation Heritage

- [x] Use auto scrolling and immediate active indicators/announcements for reduced motion; disable advisory hover transforms, zooms, animations and transitions without removing focus outlines.
- [x] Verified at 320px, 430px and 1280px: reduced-motion indicators use immediate auto scrolling and update active state/status without delay, all five cards have no hover movement or zoom, standard motion still uses smooth scrolling, focus outlines remain visible, and every card reaches its preselected Contact service.

- [x] Add Arrow/Home/End navigation to advisory controls, explicit previous/next service labels, polite active-card announcements and high-contrast keyboard focus outlines.
- [x] Accessibility Review of advisory controls found no critical issues; resolved missing Home/End and control-level arrow support, absent live status and weak focus visibility. Verified focus movement and live status on 320px and 430px phones, retained the 1280px grid and followed a keyboard-selected card to Services. All 18 tests passed and preview build is clean.

- [x] Add mobile scroll-snap advisory browsing, Roman numeral indicators, active gold state, previous/next arrows and reduced-motion-aware scrolling while preserving the desktop grid.
- [x] Verified all five indicator taps, previous/next boundaries, real touch swipes, keyboard browsing and reduced motion at 320px and 430px; retained desktop grids at 768px and 1280px and checked every card through service preselection on Contact. All 18 tests passed and preview build is clean.

- [x] Refine mobile credentials spacing, responsive icons and values, advisory-card padding and frames; remove mobile hero/ribbon overlap without changing content or links.
- [x] Checked all six credentials and every advisory card at 320, 375, 430, 768 and 1280px, including each service-request path to the preselected contact form. Confirmed clean mobile hero transition and menu navigation; reduced the phone headline to prevent clipping at 320px. All 18 tests passed and preview build is clean.

- [x] Refine shared ivory surfaces, gold hairlines, hero vignette, framed advisory cards with Roman numerals and the six-item credentials ribbon; preserve original logo, photographs, wording and eight menu links.
- [x] Verified all 13 public pages at 1280px and 430px, images and metadata, all eight menu clicks and all five advisory cards through service preselection on the contact page; no overflow or page errors. All 18 tests passed and preview build is clean.

# Original layout with luxury colors

- [x] Apply midnight navy, champagne gold and warm ivory while preserving the original homepage, logo, all eight menu items and all page content; arrange desktop navigation on its own row.
- [x] Checked all eight destinations on phone and desktop, mobile menu opening/closing and consultation navigation; no overflow or page errors, all 18 tests passed and preview build is clean.

# Restore previous design

- [x] Restore the pre-luxury homepage, original logo, full menu, teal/citrus palette and form presentation without changing stored customer data.
- [x] Check the restored homepage and all eight navigation destinations on phone and desktop; enquiry validation passed, no page errors or overflow, all 18 tests passed and preview build is clean.

# Luxury homepage (rejected by owner)

- [x] Create the editorial navy-and-gold homepage, refined navigation, four service cards, aircraft story, verified credentials and compact working enquiry form. Published reviews supply the quote; without one, show the firm's approach rather than invent testimony.
- [x] Verify phone and desktop layout, four-field form, image loading, mobile Insights navigation and a real enquiry submission; confirmed saved record and removed the test enquiry. All 18 tests passed and preview build is clean.

# Website color refresh

- [x] Replace the navy-heavy palette with deep teal, crisp white, silver and bright citrus accents; preserved layout, photography and functionality.
- [x] Verify all 13 public pages and both private sign-in/setup pages at 1280px and 430px; images, navigation, enquiry validation and booking length checked; 11 tests passed. Corrected accent contrast on light backgrounds. Private signed-in dashboard uses the shared palette but was not exercised in this color-only pass.

# Natural punctuation cleanup

- [x] Replace long dashes in website copy, metadata, booking invitations and helper wording; cleaned saved service description and checked all 13 public pages at desktop and mobile widths. Eight related tests passed.

# Legal notices and footer

- [x] Add tailored Terms of Service, Privacy Policy and Aviation Advisory Disclaimer based on actual site features and verified business facts.
- [x] Group legal links in the footer and verify all three pages and navigation on desktop and mobile; routing test and preview checks passed.
- [ ] Owner/legal review before publication — requires the owner's approval and confirmation of any additional contractual or retention terms.

# Aircraft photography update

- [x] Source and verify Merlin, Twin Commander and MU-2 photographs; prioritize suitable user uploads.
- [x] Replace generic aircraft imagery and add aircraft experience photographs with model labels.
- [x] Verify photo loading and framing on all eight pages on desktop and mobile; four tests passed.
- [x] Review uploaded aircraft photographs and incorporate six suitable images without guessing exact variants.

# Search visibility review (Google + AI search)

- [x] Connect STREAM's Google Search Console account and verify access; Google returned no existing properties.
- [ ] Verify the website in Google Search Console and submit its sitemap; blocked until the owner publishes the site at a public URL. Resume with META verification and sitemap preparation for that published origin.

- [x] Run SEO foundations scan and read findings — titles, descriptions, social previews, icon, viewport all pass.
- [x] Fix on-page issues — created public/robots.txt (allow all, disallow /admin); finding marked fixed.
- [x] Keyword research: what the site could realistically rank for (Semrush, US market).
- [x] Report delivered: current state, fixes, realistic ranking targets.
- [ ] Sitemap — deferred until the site is published at a public URL (preview URLs are not indexed); add /sitemap.xml + Sitemap directive at publish time.

# Visitor Q&A and lead notifications

- [x] Add website-grounded AI Gateway Q&A with browser-saved threads and enquiry links.
- [x] Verify answers, thread switching, restoration and mobile layout; four grounding tests pass.
- [ ] Support chat answering from help docs and order data, handing uncertain conversations to a person — needs clarification: the site has no help docs or order records yet.
- [ ] Connect Slack and select the lead notification channel — blocked: connection was skipped.
- [ ] Send every new enquiry to Slack after saving it; verify delivery — blocked: Slack connection needed.
- [x] Define the ideal customer and add Lovable AI lead scores, short summaries and call-priority flags; verified a stored assessment and seven qualification tests.
- [x] Let visitors select available Google Calendar slots and book invitations with Google Meet links; verified live booking and removed test appointment.

# Private admin dashboard

- [x] Secure sign-in at /admin/login and protected dashboard at /admin; signed-out visit and non-admin both bounced to sign-in.
- [x] First-admin setup page opens only while no admin exists; a confirmed non-business email is refused admin access.
- [x] Enquiry management: list with lead score, summary and call flag; status changed to in progress and saved; enquiry deleted.
- [x] Review management: featured, approved, viewed under the approved filter, deleted.
- [x] Website content: homepage supporting text edited, confirmed live on the homepage, then restored.
- [x] Verified the full flow signed in as an admin, then removed the test account, its permission and all test rows.
- [ ] Service management (add/edit/remove categories and services, reorder) — built and type-checked, not yet exercised in the browser.
- [ ] Review reject and inline edit, plus About, business details, socials and SEO forms — built and type-checked, not yet exercised in the browser.

# Copy and SEO rewrite (pasted brief)

- [x] Inspect every route and report findings, marking each item verified from the site or inferred; initial report delivered before edits.
- [x] Write an eight-rule voice guide from the existing copy; recorded in docs/copy-and-search-review.md.
- [x] Review and revise public copy page by page; preserved verified service names, customer testimony and substantive legal notices. Draft/audit notes recorded in the review report.
- [x] Map suggested keywords and intent per page; verified unique titles/descriptions, one H1, existing accurate aircraft alt text and internal destinations at phone and desktop widths.
- [x] Add self-referencing canonicals, preserve private noindex, add WebSite and live service structured data; verified rendered metadata and valid JSON. Sitemap remains blocked on the public URL above.
- [x] Complete scoped QA and report in docs/copy-and-search-review.md: 13 public entries at both widths, enquiry navigation/validation, booking controls, 11 passing tests; external search, publication and full submission flows explicitly unverified.
