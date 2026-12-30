# Novalyti Product Execution Plan

**Status:** Living plan, v1  
**Product direction:** Global all-in-one productivity platform  
**Repository:** `gudu-bit/squeezw`  
**Production project:** Vercel `novalyti`

## 1. Product vision

Novalyti helps people complete everyday file and content tasks in one simple workspace: images, PDFs, documents, and AI-assisted writing.

We are building for a global audience from day one. That means English-first product quality, international-ready URLs and metadata, responsive design, accessible controls, clear privacy practices, and a foundation that can support localization. It does **not** mean shipping every language or every feature before the core workflows work.

### Positioning

**One simple workspace for everyday file and content productivity.**

### Customer groups

1. Individuals: quick, trustworthy file tasks without learning complicated software.
2. Students and professionals: prepare, convert, compress, and organize documents.
3. Creators and small businesses: repeatable image/PDF workflows and batch processing.
4. Teams and developers: higher limits, shared workflows, and API access after demand is validated.

## 2. Product principles

- **Reliability before breadth:** a tool is not launched as ready until its real workflow passes acceptance tests.
- **Useful free tier:** free tools bring discovery and trust; paid plans sell higher limits, batch convenience, saved workflows, and team capabilities.
- **Privacy by design:** prefer browser-side processing when practical; explain clearly when a file or text is sent to a server or AI provider.
- **No false promises:** label unavailable, experimental, and unsupported features honestly.
- **Global usability:** responsive layouts, clear language, accessible keyboard/focus behavior, and performance-conscious assets.
- **Measure before scaling:** track successful jobs, failures, repeat usage, conversion, and variable processing cost.

## 3. Current baseline

The repository currently uses a static HTML/CSS/JavaScript architecture with a Vercel serverless endpoint at `api/rewrite.js`. Existing surfaces include:

- Main tool directory and search/filter interface in `index.html`.
- Image compressor page in `image-compressor.html`.
- PDF tools page in `pdf-compressor.html`.
- AI writing page in `ai-writer.html` and API endpoint in `api/rewrite.js`.
- SEO guides, policy pages, sitemap, robots file, and localized pages.

The project does not currently present as a React/Next.js application. Do not perform a framework rewrite as part of the first release. First establish the real capabilities and limits of the existing implementation.

Known configuration dependency: the AI rewrite endpoint requires `OPENAI_API_KEY` in Vercel. Never commit API keys or expose secret values in logs or client-side code.

## 4. Release 1: dependable core tools

### P0 — required before calling the product launch-ready

| Area | Release 1 scope | Acceptance criteria |
|---|---|---|
| Image | JPG/PNG/WebP compression | Valid files produce a downloadable output; invalid files show a helpful error; output opens; before/after sizes are accurate |
| PDF | PDF compression | A valid PDF produces a valid downloadable PDF; page count/content remains usable; failures are reported without a broken download |
| PDF | Merge and split | Correct input ordering and selected pages are preserved; output opens in common PDF readers |
| Shared UX | Upload and results | Clear file limits, progress/status, cancel/reset where feasible, useful empty/error/success states |
| Responsive | Mobile and desktop | No horizontal overflow, clipped controls, or unusable upload/download actions at common phone/tablet/desktop widths |
| Trust | Privacy and limits | State whether processing happens in-browser or on a server, supported formats, file limits, retention behavior, and known limitations accurately |
| AI writing | Rewrite endpoint | Works only with configured server-side credentials; validates input; handles upstream errors; applies cost/abuse controls; never reveals the key |

### P1 — next after P0 is stable

- Image resize and format conversion.
- PDF rotate, extract pages, and image-to-PDF.
- Document conversion only where output quality can be tested.
- Batch image processing with per-file status and ZIP download.
- Better file history stored locally first; account sync only after a secure backend exists.

### P2 — validate demand before building

- Accounts and cloud file history.
- Team workspace and shared billing.
- Public API and automation.
- Advanced OCR and AI document workflows.
- Native mobile or desktop applications.

Do not prioritize social-media video downloading or platform-specific extraction unless the workflow is lawful, technically reliable, and compatible with the platform's terms. Direct media-file URLs are a different capability from downloading a social platform page.

## 5. First 30 days: engineering sequence

### Sprint 0 — baseline and safety (Days 1–3)

- Record all existing tool routes and classify each as working, partial, unavailable, or needs testing.
- Test the current production build on desktop and mobile.
- Check browser console and network failures for critical flows.
- Verify Vercel environment variable *names and presence* without exposing values.
- Add a repeatable manual QA checklist and bug tracker.

**Exit gate:** we know which tools actually work and have a prioritized defect list.

### Sprint 1 — image workflow (Days 4–9)

- Test JPG, PNG, and WebP input cases, including large and invalid files.
- Verify output format, dimensions, quality setting, target-size behavior, and downloaded file.
- Fix progress, errors, reset, and mobile interactions.
- Test multiple files only if the current UI claims to support them.

**Exit gate:** image compression passes the documented test matrix on desktop and mobile.

### Sprint 2 — PDF workflow (Days 10–17)

- Test compression against PDFs with text, images, multiple pages, and scanned pages.
- Test merge order, split ranges, and output integrity where those features are exposed.
- Verify memory/performance limits and failure handling.
- Remove or relabel any feature that does not pass.

**Exit gate:** each promoted PDF feature passes its own input/output test cases.

### Sprint 3 — AI and shared quality (Days 18–23)

- Verify AI endpoint authentication/configuration, input validation, output parsing, and upstream failure states.
- Add practical request and spending limits; do not rely on in-memory rate limits as a complete abuse-control system in serverless deployments.
- Make privacy disclosures match actual data flow.
- Check accessibility, keyboard focus, mobile layout, and performance.

**Exit gate:** AI works only when configured, and users understand what is sent to the AI service.

### Sprint 4 — early-user release (Days 24–30)

- Invite 20–30 people across different usage types and devices.
- Watch users complete tasks; collect task success and failure reasons.
- Fix the top five friction points.
- Add analytics events only for meaningful product outcomes and provide an appropriate privacy notice.
- Publish a concise changelog and support/contact route.

**Exit gate:** users outside the founding team can complete core tasks without assistance.

## 6. Days 31–90: validate business value

### Days 31–45: retention

- Improve the two most-used tools based on real usage.
- Add batch processing only where it reduces repeated work.
- Track returning users and successful jobs, not only page views.
- Conduct 10 customer conversations with people who process files regularly.

### Days 46–60: paid-plan experiment

- Define free limits from actual infrastructure costs.
- Test one simple Pro offer: larger limits, batch processing, and faster workflows.
- Add payment/subscription infrastructure only after pricing, tax, refund, and support requirements are understood.
- Keep essential basic tasks usable for free.

### Days 61–90: business validation

- Interview small businesses and agencies about recurring file workflows.
- Prototype one business feature only after repeated demand is observed.
- Test a small number of paid pilots.
- Decide whether API access, team accounts, or workflow automation is the strongest next investment.

## 7. Global launch requirements

- English is the canonical initial product language; maintain accurate locale metadata for translations that are genuinely maintained.
- Every public tool page has a unique title, description, canonical URL, and useful instructions.
- Sitemap contains only live, canonical, indexable pages.
- Use a custom domain when available; until then, keep canonical URLs consistent with the current production domain.
- Test keyboard navigation, screen-reader labels, contrast, and responsive behavior.
- Document supported browsers, file types, file-size limits, and processing location.
- Provide clear contact, privacy, terms, and support information.
- Do not claim global availability, privacy guarantees, or format support without verification.

## 8. Product analytics and success measures

Instrument only what is needed to improve the product, with an appropriate privacy notice.

| Metric | Definition |
|---|---|
| Tool start rate | Visitors who begin a tool workflow / tool-page visitors |
| Job success rate | Completed valid outputs / started jobs |
| Failure rate | Failed jobs / started jobs, categorized by cause |
| Time to result | Time from valid submission to usable output |
| Repeat usage | Users returning to complete another task within 7 or 30 days |
| Free-to-paid conversion | Paying customers / eligible active free users |
| Gross margin per workflow | Revenue attributable to workflow minus variable processing cost |
| Support burden | Support requests per 1,000 completed jobs |

First validation targets (not forecasts): 20–30 external testers, five dependable core workflows, first 10 paying customers after the paid offer is ready, and clear visibility into processing costs.

## 9. Monetization principles

- Free: basic individual workflows with transparent limits.
- Pro: higher limits, batch workflows, and convenience features.
- Team: shared usage, seats, billing, and administration.
- Business/API: usage-based or contracted pricing after reliability and support operations are proven.

Do not set final prices until we know the costs of file processing, AI usage, payment fees, support, and the value customers receive. Revenue is not profit.

## 10. Security and operational guardrails

- Never put provider API keys in browser JavaScript, HTML, Git history, or chat.
- Validate file type, size, and request body on both client and server where relevant.
- Treat uploaded files and user-provided text as untrusted input.
- Avoid retaining uploaded content unless a feature explicitly needs it and the retention policy is disclosed.
- Apply abuse controls that work across serverless instances; an in-memory map is not a durable global rate limiter.
- Avoid logging document contents, API keys, or personal information.
- Test large files and malformed inputs.
- Keep changes on feature branches and use pull requests before production changes.

## 11. Decision log

- **Product direction:** all-in-one productivity platform.
- **Market:** global from day one.
- **Architecture:** improve the existing static site and serverless API first; revisit a framework migration only when product requirements justify it.
- **First engineering priority:** real-world QA and reliability of image/PDF workflows.
- **First commercial priority:** validate repeat usage before introducing paid plans.
- **Feature policy:** do not promote unfinished features as working.

## 12. Immediate next actions

1. Complete the route/tool inventory and classify each feature by actual status.
2. Build a test matrix for image compression and PDF compression.
3. Test real files on desktop and mobile.
4. Fix the highest-impact P0 defects.
5. Re-check production behavior after preview QA and a reviewed pull request.
