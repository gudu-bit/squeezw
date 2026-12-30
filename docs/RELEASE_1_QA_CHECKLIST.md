# Novalyti Release 1 QA Checklist

Use this checklist for every release. Record browser, device, test file, result, and issue link.

## Image compression

- [ ] JPG input produces a valid output file.
- [ ] PNG input produces a valid output file.
- [ ] WebP input produces a valid output file.
- [ ] Unsupported and renamed file types are rejected clearly.
- [ ] Corrupt image is rejected without crashing the page.
- [ ] Output dimensions match the selected behavior.
- [ ] Output format matches the selected format.
- [ ] Before/after sizes and reduction percentage are correct.
- [ ] Target-size mode does not claim success when the target was not reached.
- [ ] Downloaded output opens in a normal image viewer.
- [ ] Reset clears file, result, and status.
- [ ] Large file failure is understandable and recoverable.

## PDF workflows

- [ ] Text-based multi-page PDF can be processed.
- [ ] Image-heavy PDF can be processed.
- [ ] Scanned PDF behavior is documented accurately.
- [ ] Corrupt/non-PDF input is rejected clearly.
- [ ] Compression output opens and page count is preserved.
- [ ] Merge output preserves selected file order.
- [ ] Split output contains exactly the selected pages.
- [ ] Downloaded files open in common PDF readers.
- [ ] Large file failure is understandable and recoverable.

## AI writing

- [ ] Missing API configuration returns a safe, helpful message.
- [ ] Invalid/empty input is rejected.
- [ ] Maximum input length is enforced.
- [ ] Supported modes and tones are validated server-side.
- [ ] Provider errors do not expose secrets or raw provider payloads.
- [ ] Request/cost controls are effective across serverless instances.
- [ ] Privacy disclosure describes the actual provider data flow.

## Responsive and accessibility

- [ ] Phone viewport: no horizontal overflow.
- [ ] Tablet viewport: controls remain usable.
- [ ] Desktop viewport: content does not stretch excessively.
- [ ] Upload, tabs, buttons, and downloads work with keyboard.
- [ ] Focus states are visible.
- [ ] Inputs have accessible labels.
- [ ] Errors are visible and understandable.
- [ ] Reduced-motion preference is respected where animations exist.

## Release checks

- [ ] No secrets or user files are committed.
- [ ] No critical console errors on core workflows.
- [ ] No broken navigation links.
- [ ] Canonical URLs match the deployed domain.
- [ ] Sitemap contains only live canonical pages.
- [ ] Privacy, terms, contact, and support links work.
- [ ] Preview deployment reviewed before production merge.
- [ ] Production deployment and smoke tests completed.
