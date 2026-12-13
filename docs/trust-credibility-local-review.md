# Trust & Credibility — localhost review

Date: 13 December 2026. Local changes only; no commit, push or deployment.

## Implementation

- Retained the homepage H1, existing palette, typography and overall layout.
- Replaced the short TrustSection with six compact, source-linked institutional/academic/support items. It renders on the server and adds no animation library or new assets.
- Inserted FeaturedResearch immediately after TrustSection and before ValueProp. Title comes from the existing TR/EN guide; date and route come from reliabilityPublication/reliabilityPaths. It returns null unless isReliabilityPublished() passes, in every environment.
- Added a primary Hero link to #academic-review, retaining WhatsApp and the process link. The new homepage section reuses LeadForm with diploma selected, email and grade required. The advisory review is explicitly distinct from formal TVO ILC PLAR and cannot award credits or promise a completion date/admission.
- Added DiplomaResponsibilities before the diploma introduction. TVO ILC academic decisions/grading/diploma issuance are separate from Catalyst enrolment coordination, document preparation and local student support. Both diploma lead forms select diploma by default.
- Course provider changed from Catalyst to TVO Independent Learning Centre; inLanguage is English independently of page locale. courseMode is nested in CourseInstance. Turkish is the support/page language, not the course delivery language. Confirm the enrolled course language against the actual programme offer before publication (TVO also offers French courses).
- Localized the previously hardcoded Turkish diploma helper in LeadForm. Associated field labels with unique IDs so multiple forms remain accessible. No payload, API, consent default, validation contract or CRM/email integration change.
- Corrected directly conflicting shared homepage/diploma text: issuing institution, 100+ countries claim, workload/duration implications, formal prior-learning decisions and the unsupported suggestion that local representation removes a Canada-presence requirement. Shared Process copy now distinguishes document preparation from formal credit decisions and requires all graduation requirements.

## Evidence

Checked public official sources on 13 December 2026:

1. [Ontario: education responsibilities / Distance education](https://www.ontario.ca/page/responsibility-publicly-funded-elementary-and-secondary-education#section-11): TVO authority to grant credits and award the OSSD through ILC; English/French course availability.
2. [Ontario Schools 10.4](https://www.ontario.ca/document/ontario-schools-kindergarten-grade-12-policy-and-program-requirements/additional-course-and-program-delivery-options#section-3): certified teachers and recording ILC course achievement on the Ontario Student Transcript. The new record card describes documentary traceability; it does not promise universal university verification or a particular transcript-delivery channel.
3. [TVO ILC Global learning model](https://global.ilc.org/pages/how-it-works): independent study, sequential marking and live-proctored final tests. This is the published Global model, not proof of a specific affiliate contract or exception.
4. Existing research guide references and its public authority/PLAR distinctions were reviewed. No new certificate, authorisation letter, partner agreement or third-party endorsement was generated or published.

The Global site currently displays a temporary closure to new registrations. Whether that applies to Catalyst's partnership intake cannot be established from that public banner. Confirm the actual intake status before publishing or maintaining enrolment-period claims. No assumption that this stops existing partnership enrolments was made.

## Content consistency audit

Scope: repository TR/EN message dictionaries, route/component text, static guide pages, testimonial fallback and existing reliability research; not externally managed Sanity content. Identical themes may occur in several text and FAQ-schema locations.

| Topic | Finding | Action / recommendation |
| --- | --- | --- |
| 100+ countries | messages diplomaValue1Desc and glanceValue2; TR/EN dual-diploma guides FAQ around line 86, badge around 279, body around 354 | Removed from shared homepage/diploma copy. Older guides unchanged: replace the unsourced count with institution/programme-specific admissions language; update their FAQ schemas too. |
| Guaranteed admission | No affirmative guarantee found in the searched repository text. Benefits guides explicitly deny a guarantee; reliability guide also distinguishes recognition from admission. Some positive “advantage” statements remain broad. | Preserve explicit limits; qualify comparative advantages rather than treating recognition as acceptance. Review any CMS testimonials for implicit promises. |
| Admission without examinations | No blanket positive claim found by TR/EN text search. | Do not introduce it. Distinguish university entrance tests from course finals/literacy requirements. Older OSSD guides refer to passing OSSLT as the requirement; check approved alternatives and applicability before broader editorial release. |
| Scholarship advantages | No explicit scholarship promise found in repository TR/EN copy searched. | Do not add one without a named university award, eligibility criteria and current official source. |
| Government / diploma issuance | Homepage metadata implied Canadian federal approval; shared glance fields incorrectly named Ontario Ministry as issuer. TR/EN dual-diploma FAQ still says ministry-issued (around 86). | Homepage metadata and shared fields corrected. Update older dual-diploma FAQ/body separately; Ontario sets standards and TVO ILC awards the diploma in this pathway. |
| Completion / workload | Diploma value3 and EN ValueProp implied no schedule disruption; shared duration claimed alignment with current graduation. Older what-is-OSSD and benefits FAQs give 6–12 month / multi-year ranges without individual-credit context; dual-diploma body implies existing daily routine is sufficient (EN around 451). Testimonials fallback also implies no disruption. | Shared homepage/diploma statements now require an individual workload plan. Older guides and fallback remain flagged: avoid a universal completion timeframe; distinguish independent study/course deadlines from total programme duration. |
| Immigration / work permits | No promise of immigration status or work-permit rights found. TR references to no relocation and the cost of family relocation are not immigration entitlements. | Keep separate from qualification benefits. No new claim added. |
| TVO institutional status / representation | Public authority is supported by Ontario. Old dual-diploma FAQ uses “sole/tek yetkili” and “largest/accredited” (around 96), with no current exclusivity agreement in this task. Existing Hero, footer, diploma badge and some copy still state authorised representation. TVO guides use 90+ student-country counts (around 294/568 TR and 298 EN). | New TrustSection avoids “sole”, ranking and accreditation claims. Existing representation wording retained from approved site; owner should confirm current contract scope and logo permission. Do not publish an authorisation document without current evidence/permission. Student-country reach is not diploma recognition. |
| Local support / PLAR | Shared Process and diploma support copy blurred support and credit decisions. Some unused diplomaPage step2/step5 strings and older guides may still imply local academic decision-making. | Live Process and diploma support descriptions corrected; responsibilities/pre-review text clearly separates formal decisions. Audit unused keys and older guides before reusing them. |

## Lead API technical findings (unchanged)

- Route catches email delivery failures and can return success even when HubSpot/contact creation or delivery does not persist the lead. No durable retry/outbox demonstrated. A success UI is not proof of receipt.
- User strings are interpolated into HTML email without HTML escaping. Consider escaping as a separate change.
- No route-level rate limit/bot protection visible; required email/grade on the new review form are client rules, not enforced as mandatory by the shared endpoint.
- WhatsApp consent defaults to checked in the existing form. Consent design/legal basis and retention should be reviewed by the owner; not changed here.
- Existing analytics hooks call gtag/console directly. Verify consent gating and conversion measurement separately; no tracking integration added.
- No valid submission was sent during local QA, so CRM, notification receipt and duplicate-contact behavior remain manual integration checks.

## Manual publication checks

- Review both locales, especially the preliminary review offer, scope of actual local services and English course-language assumption.
- Confirm current TVO ILC partnership/representation scope, logo permission and intake availability. No credentials need to be made public to approve this text.
- Confirm the Global published test/learning procedures apply to the actual enrolled pathway; ensure family onboarding describes applicable rules accurately.
- Decide whether to correct the older-guide inconsistencies above before production release.
- With a designated test lead and explicit approval, verify notification and CRM receipt plus consent handling.
- Review Sanity testimonials/content separately; repository scan cannot validate remote claims, identities or publication consent.
- Production remains a separate owner-approved step.

## Validation

- PASS: targeted ESLint on all changed TS/TSX/MJS files, 0 errors / 0 warnings.
- PASS: independent `tsc --noEmit` and final `npm run build` on the real repository. Next reports the existing middleware convention deprecation and edge-runtime/static-generation notice; no build errors.
- PASS: `node scripts/check-trust-credibility.mjs` and `node scripts/check-ossd-publication.mjs`. The former renders actual components against isolated locale/React boundaries and tests the production draft gate, localized dates/routes, provider/language, both diploma form defaults and localized associated labels. It sends no requests and mutates no sources.
- PASS: TR/EN namespace-key parity and `git diff --check`.
- PASS: browser checks on /tr, /en, /tr/diploma and /en/diploma at 1440×1000 and 390×844. One H1 per page, correct feature links, six trust items, responsibilities in both diploma locales, and diploma selected in all relevant forms.
- PASS: 320×740 narrow-screen checks on all four routes after fixing implicit grid min-content sizing. Page width is 305 CSS px with a 320 px viewport (scrollbar excluded); no horizontal overflow. The changed sections explicitly use one responsive base grid column.
- PASS: actual TR/EN research CTA navigation and academic-review anchor; blank TR/EN form submission yields the five expected required-field/consent errors without calling the API. No valid lead or WhatsApp message was sent.
- PASS: visual inspection of the new desktop trust/research sections and English mobile research card. Viewport override reset after tests.
- Whole-repository `npm run lint`: FAIL, 80 errors / 2 warnings, all in untouched files (principally entity escaping in legal/older guide pages and existing consent/util issues). This is separate from the clean changed-file lint. Full log: `/private/tmp/catalyst-trust-full-lint.log`.
- The final production build runs locally at http://127.0.0.1:3319. This is `next start`, not a deployment. Source edits after this handoff require rebuilding/restarting or switching to `next dev`.

### Local test environment repair

The existing node_modules and .next contained macOS dataless/cloud placeholders; initial checks stalled on filesystem reads. A clean install from the unchanged lockfile was downloaded to a temporary folder. Plain npm ci rejected the existing peer-resolution state; `npm ci --legacy-peer-deps --ignore-scripts` succeeded. package.json and package-lock.json are unchanged. The downloaded dependencies were placed in the real repository, preserving previous dependencies at `node_modules/.cloud-original-backup` and generated cache at `node_modules/.cloud-next-backup`. A signed bundled Node 24 trial could not load native addons; final passing checks and localhost use system Node 22.17.0 with the process-only `NODE_OPTIONS=--no-experimental-require-module` setting. No environment file or machine security setting was changed.

### Review URLs

- http://127.0.0.1:3319/tr
- http://127.0.0.1:3319/en
- http://127.0.0.1:3319/tr#academic-review
- http://127.0.0.1:3319/en#academic-review
- http://127.0.0.1:3319/tr/diploma
- http://127.0.0.1:3319/en/diploma

### Changed files (13)

- `messages/tr.json`
- `messages/en.json`
- `src/app/(main)/[locale]/page.tsx`
- `src/app/(main)/[locale]/diploma/page.tsx`
- `src/components/sections/Hero.tsx`
- `src/components/sections/TrustSection.tsx`
- `src/components/sections/LeadForm.tsx`
- `src/components/sections/FeaturedResearch.tsx` (new)
- `src/components/sections/AcademicReviewSection.tsx` (new)
- `src/components/sections/DiplomaResponsibilities.tsx` (new)
- `src/lib/trust-evidence.ts` (new)
- `scripts/check-trust-credibility.mjs` (new)
- `docs/trust-credibility-local-review.md` (this report)

No change to the lead API, package manifests, existing research publication date/status, sitemap routes, navbar/footer or third-party documents. No commit, push or deployment.


## Reference-based homepage revision — 13 December 2026

The owner requested the supplied two-column card mockup and new Hero introduction. TrustSection now uses a cream rounded panel, six white cards (public infrastructure, history since 1926, certified teachers, academic integrity, records and local support), and the two-row link panel. The first row is “How we work with TVO ILC” and links to the existing locale-specific responsibilities heading; it does not imply an available authorisation certificate. The second row links to the official Ontario government authority source. Academic references remain available in an accessible native details/summary disclosure.

The history claim was checked against https://www.ilc.org/, which explicitly dates the distance-education heritage to 1926. That official public source was added to trust-evidence.ts; no partner application or copyrighted document was added. Hero's Turkish introduction now follows the supplied wording; its English counterpart was updated simultaneously. The existing H1 structure, flags, CTAs, PLAR distinction and research feature remain in place. The linked diploma heading gains scroll margin for the sticky navbar.

A cloud-restored duplicate `node_modules 2` was discovered before testing (11,782 dependency files were accidentally included by TypeScript). It was preserved at `node_modules/.cloud-restored-backup`, not deleted, to keep generated dependencies outside source validation. No package manifest or lockfile change.

Reference revision checks: PASS changed-file ESLint, standalone TypeScript (no emit / incremental false), final production build, publication and trust regression checks. TR/EN browser tests at 1440, 390 and 320 px confirm six cards, two desktop columns, one mobile column and no horizontal overflow. Both responsibility links navigate to the correct locale and heading; the source disclosure opens three academic references. Localhost was restarted with this final build; no commit/push/deployment.

Owner follow-up: removed only the short Hero PLAR note in TR/EN and replaced the TrustSection “Why Catalyst Education?” eyebrow with the exact existing live TVO ILC logo badge, including its original classes, logo asset and locale labels. Card content remains unchanged. Targeted lint, trust regression and full build passed. Browser confirmed the badge and removal in both languages, plus a 320 px no-overflow check. No commit/push/deployment.

## Release approval — 13 December 2026

After localhost review, the owner explicitly approved a final TR/EN check, commit, pushes to both configured main branches and the Vercel production release. Final targeted lint, standalone typecheck and both regression suites passed. The localhost release checker passed both homepages, diploma pages, research guides, guide hubs and sitemap, including the exact Ontario #section-11 and #section-3 links. The final commit includes the 13 originally listed files plus the two research source files and docs/ossd-reliability-local-review.md for those anchor updates (16 files total). The earlier no-deployment statements record the pre-approval development stage; deployment outcome is reported separately after completion.
