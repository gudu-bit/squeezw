# Novalyti Global Competition Plan

**Mission:** Build Novalyti into a trusted global file-productivity platform that can compete with established products such as iLovePDF. Long-term ambition: ₹1 crore in monthly revenue. This is a stretch goal, not a forecast.

**Go-to-market:** US-first acquisition, globally accessible product. India remains served but is not the primary marketing focus.

## 1. Starting position

- Production site: https://squeezw.vercel.app/
- Current implementation: static HTML, CSS and JavaScript hosted on Vercel.
- Initial product wedge: browser-based image and PDF workflows.
- Current SEO audit (30 Dec 2026): 50 pages crawled; crawl stopped at its 50-page limit with 19 URLs not crawled. It reported 35 thin-content warnings, mainly on translated pages, plus two canonicalized-page informational findings.
- The homepage returned HTTP 200, was indexable and had 1,689 words in that crawl. Image compressor and PDF compressor pages returned HTTP 200 and were indexable.
- Third-party OpenSEO estimate for ilovepdf.com in the US: approximately 1,425,567 monthly organic visits and 27,589 organic keywords at the time checked. These are estimates, not first-party analytics or guaranteed actual visits.

## 2. Strategy: win a narrow wedge before expanding

Do not try to match every incumbent feature at once. Win on dependable workflows, clarity, privacy, mobile usability and speed of iteration.

### Release 1 — Trustworthy core
1. Verify image compression for JPG, PNG and WebP, including output quality, file-size changes, errors and large files.
2. Verify PDF compression, merge, split, rotate and image conversion end-to-end.
3. Clearly disclose the PDF compression trade-off: the current implementation may rasterize pages and therefore not preserve searchable text or vector content. Do not market it as lossless or layout-perfect.
4. Make file handling and privacy statements match actual processing. Browser-side processing should be stated only for tools that truly process locally.
5. Test on current desktop and mobile browsers; handle memory limits and clear errors.
6. Remove, label as planned, or disable any tool that is not genuinely working. Do not present demo or API-dependent AI writing as operational without a configured, tested backend.

### Release 2 — Search acquisition (US-first)
1. Improve the English image and PDF landing pages with unique, useful instructions, real examples, supported formats, limitations and FAQs.
2. Prioritize specific use cases where Novalyti can deliver a better answer: image size targets, website image optimization, PDF email/upload limits, merging and splitting workflows.
3. Build supporting guides only when they answer a distinct query and link naturally to a working tool.
4. Review translated pages. Expand with accurate native-quality content or remove thin/duplicated pages from the sitemap and indexing until ready. Do not mass-generate shallow translations.
5. Connect Google Search Console and analytics to the SEO workspace; track US impressions, clicks, CTR, landing pages and conversions separately.

### Release 3 — Retention and monetization
1. Instrument successful jobs, failure rates, repeat use and tool-specific completion—not pageviews alone.
2. Interview users and learn which workflows they repeat and what they would pay to save time.
3. Add paid value only after reliability: batch processing, higher limits, convenience, saved workflows, teams and API access.
4. Keep a useful free tier. Avoid paid ads, expensive APIs and infrastructure until demand and unit economics justify them.

## 3. 30-day execution order

### Week 1: reliability and technical cleanup
- Test image and PDF workflows with representative files on desktop and mobile.
- Fix critical errors and align all feature claims with real behavior.
- Review the 35 thin-content warnings; prioritize translated pages and remove low-value duplicates from sitemap/indexing where appropriate.
- Re-run a crawl with an adequate page budget; run Lighthouse on homepage and core tool pages.

### Week 2: strengthen the US landing pages
- Improve image-compressor and PDF-compressor pages with original examples, practical steps, limitations, privacy details and helpful internal links.
- Check canonical, hreflang, sitemap and robots behavior.
- Ensure each indexed page has a distinct search purpose and useful content.

### Week 3: real-user acquisition
- Recruit 20–30 relevant testers from US-focused creator, student, freelancer and small-business communities.
- Share useful demonstrations and answers; no spam or fake backlinks.
- Record task completion, errors and feedback.

### Week 4: measure and prioritize
- Review Search Console query/page data and analytics.
- Identify the best country, query, landing page and tool by successful task completion.
- Fix the biggest abandonment or failure point before adding features.

## 4. Metrics and gates

Track weekly:
- US organic clicks, impressions, CTR and average position.
- Unique visitors by country and device.
- Successful tool jobs / tool starts.
- Failure rate and processing time by tool.
- Returning users and repeat jobs.
- Paid conversion, revenue, refunds and variable cost when monetization begins.

Do not treat visitor growth alone as product-market fit. Progression gates:
1. Core tools work reliably for real users.
2. At least 20–30 external testers complete real tasks.
3. Users return and identify repeat workflows.
4. A paid offer is validated before scaling acquisition spend.

## 5. Competitive principles

- Study iLovePDF's breadth, UX, reliability, trust, pricing and search footprint; do not copy its text or design.
- Do not claim feature parity until verified.
- Do not optimize only for broad head terms such as "PDF compressor"; earn relevance with specific, high-intent tasks first.
- Do not promise a timeline or guaranteed path to ₹1 crore/month.
- Protect production: implement changes on a branch, preview and test before merging.

## 6. Immediate next actions

1. Complete a real-device QA pass for image compression, PDF compression and merge/split.
2. Review and remediate thin translated pages.
3. Run Lighthouse and a full crawl.
4. Improve the two English money pages based on observed user questions and tested product behavior.
5. Connect first-party Search Console and analytics data.
