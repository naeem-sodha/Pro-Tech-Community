# Pro Tech Community Edition · v0.4.0

**One workspace. Every cyber café.** A free, independent, browser-based toolkit for small cyber cafés, print shops, community service desks, and developers building local-first document workflows.

![Actual home screen](docs/home-preview.jpg)

## Why this project exists
Small digital service desks often need multiple separate utilities to prepare documents, photos, print sheets and service requests. Pro Tech combines those everyday workflows in an accessible English/Gujarati interface. Its core tools run in the browser, without a required account or subscription. It aims to reduce repeated uploads of sensitive files and support small operators who lack expensive software budgets.


## v0.4.0 workflow refinements
- [Browser QA report](qa/WORKFLOW_QA_V04.md): all 175 routes mounted, 171 distinct tools exercised, four environmental dependencies identified.
- [175-tool research matrix](qa/TOOL_BENCHMARK_175.csv) gives an individual external comparator per catalogue entry, observed controls, scope differences and implementation targets. No verified market-wide visitor rankings or full third-party interactive parity are claimed.
- File choice cards and filename/size summaries throughout the toolkit. Live PDF page organizer with visual drag reorder, per-page rotation/delete/restore and asymmetric crop; original PDF page data is copied rather than rasterized for these workflows.
- Image resize/crop/compression has live original/result, preset dimensions/KB, draggable crop, actual output dimensions and bytes. Photo printing has cut-guide options, source-PPI warning and front/back PVC print sheets.
- Document crop now has live perspective/tone/rotation preview and JPG/PNG/PDF; document album has visual thumbnails and 150/300-DPI output; background removal offers local erase/restore brush and undo.
- Live template canvas previews, structured job applications, invoice line editing and live basic calculations.
- Kruti Dev 010 text conversion and approximate educational Kundli chart run offline using MIT-licensed libraries; precise professional astrology and other legacy font variants are not claimed.

## What was new in v0.3.0
- Eleven additional local workflows and an expanded service/portal directory; measured 4×6/A4 photo sheets, joint/notary layouts, document album, manual perspective correction, border-connected background removal, and generic card-printing workflows.
- New job application maker and improved selected original template layouts.
- [Reference feature map](qa/AK_PRINT_HUB_FEATURE_MAP.md) distinguishes local tools from external processing, payment verification and official-service limitations.

## What changed in v0.2.0
- Portal cards now provide direct links, an options dialog, category filters, count, saved items and reset.
- Photo layout adds size presets, keyboard/pointer adjustment, zoom and rotation controls, and a paginated live sheet preview. Export remains 300 DPI with physical PDF dimensions.
- Customer-session clearing now releases temporary previews, selected files and results; automatic clearing after exports can be turned off per tool. Downloads remain on the device. This is not forensic erasure.
- Speech recognition requires supported on-device recognition and an installed language pack. There is no cloud fallback.
- The [164-entry comparison matrix](qa/TOOL_BENCHMARK_164.csv) and [benchmark guidance](qa/TOOL_BENCHMARK_GUIDANCE.md) identify improvement priorities, not implemented feature parity or audited external claims.

## What is included
- 175 catalogue entries with included workflows, some browser-dependent or deliberately basic.
- PDF merge, split, conversion and compression; photo resize/compression, photo-sheet builder with millimetre dimensions, image positioning, rotation and borders.
- 69 template-bearing tools with 207 distinct compositions, including resume, marriage biodata, invoice, visiting card and poster.
- 75 colour-coded public-service portal cards and 96 HTTPS links, searchable in English/Gujarati. Official portal destinations are external and can change.
- 96 service groups, 181 locally editable blank charge lines, optional local shop setup, and unconfirmed appointment-request drafts that can be copied, downloaded, or voluntarily opened in WhatsApp.
- No embedded personal details, default payment receiver, personal rates, integrated payment processor, automatic paid receipts, online booking backend, or customer accounts.

**Free software is not the same as free official government services.** Shop service charges and official fees must be disclosed separately. Regulated activities require appropriate authorization. The project is independent of governmental authorities and is a tool/portal directory, not an official issuance service.

![Actual template studio](docs/templates-preview.jpg)

## Run locally
No paid API or build step is needed. Node 20+:
```sh
npm run serve
```
Open http://127.0.0.1:4173. The static files in `dist/` can also be served by a trusted static HTTPS host. No backend or database is required for local workflows. Some tools (OCR web workers, browser APIs, external links) require an HTTP/HTTPS origin rather than file://.

## Shop setup
Every rate starts blank. Use **Shop setup** for an optional shop name and WhatsApp number, and **Local rate cards** for your permitted charges. These settings are device-local, not published to other visitors. Appointment requests are generated in memory; they do not confirm reservations or payment. A shared counter computer should be cleared of local settings and customer downloads before handover.

## Source layout
- `dist/tools-data.js` — catalogue metadata
- `dist/engines.js` — local document/image/calculation engines and tool controllers
- `dist/templates.js`, `dist/v3.js` — rendering, photo geometry and designs
- `dist/portal-hub.js`, `dist/services.js` — official links and service catalogue
- `dist/pricing.js`, `dist/service-rates.js`, `dist/community.js` — browser-local rate drafts, shop config and local requests
- `dist/vendor/`, `dist/fonts/` — bundled third-party libraries/assets under their respective licenses
- `qa/` — reproducible regression tests; `docs/` — actual app screenshots and QA results

## QA
Install the development test dependency, then run:
```sh
npm install
npm test
```
The tests verify catalogue sizes, core algorithms, PDF/QR generation, physical photo geometry, photo adjustment, appointment dates, 207 unique template compositions, portal routing, empty initial rates and owner-identifier exclusion. Browser-tested workflows include global Gujarati Aadhaar search, template studio, anonymous shop setup, 0/181 initial rates, and a synthetic local appointment draft without a merchant or outbound message.

Not all 175 workflows have been tested end to end. Actual printer calibration, broad adoption, multilingual OCR, advanced AI image features and regulated-service availability are not established. Kruti Dev 010 conversion and approximate educational Kundli charts now run locally; other font variants, precision horoscope features and unsupported browser codecs remain limitations. The optional public IP and YouTube thumbnail tools use external requests only when initiated; local voice recognition is conditional on browser support and installed language packs.

## Open-source maintenance
The release is MIT for original project code, with third-party licenses preserved. Initial development was AI-assisted and is meant for active human maintenance. This is an early community release, not a claim of widespread deployment, users, stars, or commercial traction.

Contribute bug reports with synthetic data, new language translations, accessible controls, reliable official links and documented tests. See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Do not post private customer photos, identity records, keys or contact details.

## License
See [LICENSE](LICENSE). Third-party software, fonts and training data remain under their original licenses.

## Print-hub directory release

The clean tool directory groups everyday, photo, design, PDF and official-portal workflows. An accessible two-column Services menu and the category drawer remain available. 11 new workflows include accurate 35 × 45 mm eight-photo landscape 4×6 sheets, full A4 and 4×6, 4×6 on A4, notary and joint photo layouts, an existing-card print preset, a document album, four-corner perspective crop, color-key background removal and a job application maker. All editing and output remain on-device. No automated portrait segmentation or automatic document-edge detection is claimed. Photo sizes are editable generic dimensions; verify the receiving office requirements. Original reference feature inventory: `qa/AK_PRINT_HUB_FEATURE_MAP.md`.
