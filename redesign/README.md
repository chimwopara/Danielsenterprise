# Daniel’s Enterprise | Private handoff

Use the standalone preview for design review. Its forms simulate submission and send nothing. The hosted build needs the included Node server for event management, applications, subscriber confirmation and metrics. Keep the entire project private. Serve only through server.mjs, never expose the project root.

## Local review

Tested with Node 26.13.1 using built-in SQLite. No npm packages required. From the extracted project directory run

    umask 077
    export ADMIN_TOKEN="$(openssl rand -hex 32)"
    export PUBLIC_ORIGIN=http://localhost:3000
    node test.mjs
    node server.mjs

Visit http://localhost:3000 and /admin on that origin. Use the generated token from your shell for admin access. Tests use an in-memory database and simulated email. Use fictional data during local review. The server stores submissions and queued messages even if delivery is off. Start production with a fresh database to avoid sending test messages.

## Configuration and operations

- Default HOST is 127.0.0.1 and PORT is 3000. Set PUBLIC_ORIGIN to the exact HTTPS origin without a trailing slash. Proxy the site and API together. Enable TRUST_PROXY=1 only if an isolated trusted proxy overwrites X-Real-IP. Restrict admin access at the proxy and store the long random ADMIN_TOKEN in a secrets manager.
- Set DB_FILE to a protected persistent SQLite path outside public. Default is ./daniels.sqlite. Use a single server instance. Set a backup and deletion schedule, review privacy and consent wording and restrict access to requests and subscriber data.
- For transactional delivery configure BREVO_API_KEY, verified FROM_EMAIL and TEAM_EMAIL (default info@danielsenterprise.ca). Use a separate test mailbox and database first. Verify delivery, confirmation, unsubscribe and failed delivery handling before accepting real submissions. Newsletter signups need mail configured. Campaign distribution is separate.
- Use /admin to manage events and review submissions. Verify times in Edmonton. Publish a confirmed future conference event to enable EMPOWERED registration. Until then collect interest only. Check availability before promising seats. Metrics represent activity, not unique visitors.
- Confirm all dates, profile links, rights to photos and organization-reported impact numbers with Daniel’s Enterprise before launch. Review https://danielsenterprise.ca/impact.html and https://danielsenterprise.ca/events.html against internal records. The downloadable summary is HTML.

## Editing and QA

From source run node launch.cjs to regenerate the standalone v11.html and the nine public pages, shared assets, styles, scripts, impact summary, sitemap and robots file. v10.html is the input template. Edit launch.cjs for header markup and transformations, launch.css for styling and launch.js for navigation and form behaviour. Keep public/admin.html and server.mjs separately maintained. Re-run node test.mjs from the project root.

Before launch check Safari on iPhone, Chrome on Android and desktop browsers at 320, 390, 768, 1024 and 1440 px. Confirm the menu opens at the top, the floating navigation appears after scrolling, and links remain usable when the announcement is dismissed. Test Escape, keyboard focus, zoom, reduced motion, swipe, social links, Explore EMPOWERED, every program link, direct page loads, browser Back and form success and error states. Confirm the navigation never covers a heading or form. Real-browser layout and live email checks remain outstanding.

## Conference and program update

Use the conference checkbox on a published future event to show registration and start the countdown. The three sponsorship options are proposals for discussion. Confirm scope and pricing directly. Review the two previously published stories and their permissions before launch. No names or videos are pre-approved for the new sections.

Edit source/approved.json and rebuild to add approved material. Each list takes objects with the following fields. Use plain text and full HTTPS links.

- speakers — name, session. Clear the list after each event to restore the historical speaker list.
- partners — name, role, url. Obtain permission for public acknowledgement.
- videos — title, summary, url, transcript. Use consented, captioned videos and accessible transcripts. The links open the hosted material without loading a third-party player on the website.

The finder uses the nine program entries in display order. If changing the catalogue, update setupFinder in source/launch.js and retest every result.

For optional browser QA install Playwright in a local test copy with npm install --no-save playwright and npx playwright install chromium webkit. With the local server running, run node browser-test.mjs in another shell. It mocks event and submission requests. Repeat manual testing on physical devices. Do not upload test dependencies.

## Section navigation

Edit source/sections.cjs to change the menus for EMPOWERED, Programs, Events and Our Impact. Keep each destination ID aligned with its section. Overview returns to the current page heading. The mobile dropdown replaces the horizontal section links at widths up to 1120 px. The optional browser test checks all four return paths.

## Final additions and sign-off

- Edit source/finish.cjs for FAQs, policy text and EMPOWERED sharing. Links share the public conference URL, never a private file or participant data. Confirm the final URL before launch. No automatic social posting.
- The sponsor PDF is prebuilt. To revise it, run python3 source/sponsor.py with ReportLab installed from the package root, then rebuild from source. Keep public/404.html and public/empowered-sponsorship.pdf in place during builds. Configure any front proxy to preserve status 404 and pass through the PDF content type.
- The privacy and website terms are drafts. Before collecting personal data, confirm the privacy contact, service providers, hosting location, retention and deletion procedures, youth participation and cancellation practices. Obtain organizational review and update the text accordingly.
- Page counts are available in /admin. Production Search Console verification requires the site owner's account and domain access. After deployment, submit https://danielsenterprise.ca/sitemap.xml and check indexing. No external analytics tags have been installed.
- Verify the published biographies, impact totals, sponsor wording, current event schedule, contact details, photo permissions and forms. Check performance and accessible navigation on production devices. The simulated tests do not certify device layout, delivery, accessibility or live share dialogs.

## Repository layout

Run commands from the redesign directory. The original site remains at the repository root. The build uses references in source/v10.html to the checked-in images in public to avoid storing duplicate image data. Keep public in place when rebuilding. Use the Node server for this version.
