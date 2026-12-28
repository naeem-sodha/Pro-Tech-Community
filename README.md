# Pro Tech Community Edition · v0.2.0

**One workspace. Every cyber café.** A free, independent, browser-based toolkit for small cyber cafés, print shops, community service desks, and developers building local-first document workflows.

![Actual home screen](docs/home-preview.jpg)

## Why this project exists
Small digital service desks often need multiple separate utilities to prepare documents, photos, print sheets and service requests. Pro Tech combines those everyday workflows in an accessible English/Gujarati interface. Its core tools run in the browser, without a required account or subscription. It aims to reduce repeated uploads of sensitive files and support small operators who lack expensive software budgets.

## What is new in v0.2.0
- Portal cards now provide direct links, an options dialog, category filters, count, saved items and reset.
- Photo layout adds size presets, keyboard/pointer adjustment, zoom and rotation controls, and a paginated live sheet preview. Export remains 300 DPI with physical PDF dimensions.
- Customer-session clearing now releases temporary previews, selected files and results; automatic clearing after exports can be turned off per tool. Downloads remain on the device. This is not forensic erasure.
- Speech recognition requires supported on-device recognition and an installed language pack. There is no cloud fallback.
- The [164-entry comparison matrix](qa/TOOL_BENCHMARK_164.csv) and [benchmark guidance](qa/TOOL_BENCHMARK_GUIDANCE.md) identify improvement priorities, not implemented feature parity or audited external claims.

## What is included
- 164 catalogue entries, 162 basic included workflows, and 2 clearly marked unavailable entries.
- PDF merge, split, conversion and compression; photo resize/compression, photo-sheet builder with millimetre dimensions, image positioning, rotation and borders.
- 68 template-bearing tools with 204 distinct compositions, including resume, marriage biodata, invoice, visiting card and poster.
- 71 colour-coded public-service portal cards and 91 HTTPS links, searchable in English/Gujarati. Official portal destinations are external and can change.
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
The tests verify catalogue sizes, core algorithms, PDF/QR generation, physical photo geometry, photo adjustment, appointment dates, 204 unique template compositions, portal routing, empty initial rates and owner-identifier exclusion. Browser-tested workflows include global Gujarati Aadhaar search, template studio, anonymous shop setup, 0/181 initial rates, and a synthetic local appointment draft without a merchant or outbound message.

Not all 162 workflows have been tested end to end. Actual printer calibration, broad adoption, multilingual OCR, advanced AI image features and regulated-service availability are not established. Two tools remain unavailable; others may require supported browser features. The optional public IP and YouTube thumbnail tools use external requests only when initiated; local voice recognition is conditional on browser support and installed language packs.

## Open-source maintenance
The release is MIT for original project code, with third-party licenses preserved. Initial development was AI-assisted and is meant for active human maintenance. This is an early community release, not a claim of widespread deployment, users, stars, or commercial traction.

Contribute bug reports with synthetic data, new language translations, accessible controls, reliable official links and documented tests. See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Do not post private customer photos, identity records, keys or contact details.

## License
See [LICENSE](LICENSE). Third-party software, fonts and training data remain under their original licenses.
