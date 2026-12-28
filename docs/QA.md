# Verification record
Automated checks run locally on the community source:
- 164 unique catalogue entries; 162 included basic workflows, 2 unavailable.
- PDF merge/QR generation; calculation, expression parsing, CSV, date and checksum tests.
- Photo geometry and 300 DPI 3508×2480 landscape sheet, exact physical PDF dimensions, adjustment and border; invalid size rejected.
- Gujarati long biodata pagination in 3 layouts.
- 68 template-bearing tools, 204 rendered distinct previews; no template rendering failures.
- 71 portal cards, 91 HTTPS links, route validity, search aliases and known icons. Link syntax checked; not all external sites were live-validated.
- All 181 rates initially unset; optional local settings and local draft price tested.
- First-party source scanner checks known owner identifiers and omitted merchant/imported-price modules.

Actual browser preview:
- English and Gujarati home, readable navigation, global Gujarati Aadhaar search.
- Template studio shows 68 tools with three layouts.
- Rate sheet shows 0/181 completed before configuring.
- Shop setup is blank by default.
- Synthetic request: no merchant payment, no verified receipt, no WhatsApp target when blank, copy and download controls. No customer records sent.
- Screenshots are captured from this actual app using only synthetic data.

Limitations: not all catalog tools have individual end-to-end tests, and actual hardware print accuracy, live external services and public adoption are unverified. No government issuance or online payments are provided.

## v0.2.0 additions
- Portal directory cards, options dialog, filters and direct links; exact route/count/search regression tests.
- Enhanced passport photo layout control and preview geometry; browser controls observed with dummy data; complete per-tool browser audit remains pending.
- Benchmark matrix maps 164 references; it is research guidance, not a claim of equivalent advanced workflows or independent usage measurements.

## v0.4.0 additions

Directory navigation and 175 unique tools, photo-layout export geometry and exact PDF sizes, document projective crop and border-only alpha removal; 75 portals (96 links). Template tests now render 207 original variants. All new file inputs are local. Synthetic algorithm tests are not equivalent to a full real-customer/browser interoperability audit.

## Latest v0.4.0 browser audit
See [WORKFLOW_QA_V04.md](../qa/WORKFLOW_QA_V04.md) for all test counts, scope and conditional failures. Older counts above are historical.
