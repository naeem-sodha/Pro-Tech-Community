# Pro Tech v0.4.0 — research and working-output QA

Date: 28 December 2026. All testing used generated synthetic images, PDFs and text. No customer files were uploaded to a remote service. No test-generated WhatsApp message was sent; the link was generated only.

## Reference audit

The [175-entry matrix](TOOL_BENCHMARK_175.csv) covers each tool's individual online comparator. The earlier 164-entry research opened 163 ChargePrint pages and one external destination, and the 11 new rows use indexed AK Print Hub editors and comparable tools. AK Print Hub's public indexed control descriptions were accessible, but direct cloud browsing returned HTTP 403. Reference observations are evidence of described controls, not interactive parity, audited third-party data handling, or independent popularity counts. No proprietary UI code, artwork, logos, or commercial engines were copied.

## Browser QA in the Community Edition

- **175/175 routes mounted**, including the two newly implemented local specialty tools; no JavaScript errors observed in the route pass.
- **26 critical functional checks passed**, including print dimensions, PDF page management, image encoding, live preview, both specialty tools, scan filters, and customer-session clearing.
- **125 additional tool workflows passed** in broad browser output/result tests (one overlapping scanner test). These used the actual app routes, selected synthetic files and exercised controls. Many produced actual downloadable blobs; downloaded PDFs were reopened to validate their page count. Tests intercepted download delivery, not the underlying generation engine, to avoid saving 125 temporary files to a customer's device.
- **22 final local tool checks passed**, including known-password PDF unlock with a real synthetic encrypted file, QR read-back, OCR/renaming, notary output, games, timers, signature and WhatsApp draft generation (not sending).
- **171 distinct tools functionally checked** across the suites; 175 page routes render. Four tools have explicit environmental dependencies; see below.
- **12/12 selected screens fit a 390 CSS-pixel viewport** without horizontal document overflow. Desktop functional tests ran at 1080 CSS pixels. This is a viewport check, not exhaustive device testing.
- 69 template tools / **207 distinct layout renders** passed existing canvas hash tests. All 9 portable automated suites pass, including original pricing-independent functionality, data sanitization, print geometry, PDF crop, local conversion and template rendering.

## Four conditional workflows (not counted as passed)

| Tool | Actual observed result |
|---|---|
| HEIC to JPG | Open test HEIC supplied to Chrome. Browser returned explicit unsupported decode error; other browser/OS codecs may work. No server fallback. |
| Local voice typing | Gujarati on-device recognition language pack unavailable in cloud browser. Microphone was not started; user can use supported local pack or type. |
| Public IP lookup | Explicit user-initiated test request in cloud browser returned `Failed to fetch`; service/network dependent. No IP value recorded. |
| YouTube thumbnails | Explicit test of a public NASA video generated thumbnail links, but cloud browser returned zero-size images. External availability depends on provider/network. No audio or video fetched. |

## Important limits

Local character conversion is Kruti Dev 010 text only; reverse mapping is best effort. Kundli charts use approximate offline astronomical data for cultural/educational use, not full professional precision, dasha or prediction. Background removal remains plain-colour key plus manual erase/restore, not automatic AI segmentation. OCR is local English only; bulk tables use CSV; actual printer calibration and physical vendor acceptance must be checked. PDF crop hides content but does not securely redact it; the PDF editor uses visual overlays. Government service links are official external destinations, not issuance authority. Conditional tools fail explicitly rather than quietly uploading to a server. The 96 service groups and 75 portal cards / 96 official links remain separate from software tools.

## Reproduction

Run `npm test` from the Community source. Browser harnesses are in `qa/browser/`; copy their `.html` and `.js` files to `dist/` temporarily, run `npm run serve`, then open each harness. Do not serve or ship the test harnesses in production. The known-password fixture is synthetic (`test-only-123`). For the conditional HEIC test, use the public libheif development example at `https://github.com/strukturag/libheif/blob/master/examples/example.heic` (blob 829384037820e545467a4af49aa6414c2b0f2885) as `qa-heic-fixture.heic` during testing only. It is not redistributed. The two network checks use a cloud test connection and public NASA sample video, not customer data. No microphone permission is requested in the harness.
