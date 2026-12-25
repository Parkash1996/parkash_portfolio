# Every Width

Parkash Pathania’s portfolio runs on the Next.js App Router with React, strict TypeScript, Tailwind CSS and GSAP. The resizable frame uses CSS container queries and the weight and softness axes in Fraunces. Hanken Grotesk handles body text.

## Run locally

Use Node.js 24 and npm. Run these commands from the repository root.

```sh
npm ci
npx playwright install chromium firefox webkit
npm run dev
```

Open [localhost:3000](http://localhost:3000). Development startup lists the project details that still need confirmation. Next downloads fonts during the first build. No live project sites are fetched during a build.

## Configure the site

Copy `.env.example` to `.env.local`. Keep credentials out of version control.

| Variable               | Purpose                                                                                                                                                                                             |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public origin including the protocol. Set the actual domain before deploying. Defaults to `http://localhost:3000`. Used for canonical links, share images, structured data, the sitemap and robots. |
| `RESEND_API_KEY`       | Server-side Resend key with sending permission.                                                                                                                                                     |
| `CONTACT_FROM_EMAIL`   | Sender on a domain verified in Resend.                                                                                                                                                              |
| `CONTACT_TO_EMAIL`     | Destination inbox.                                                                                                                                                                                  |

The email link is always available. The form appears when all three mail variables are set at build time. Keep those values available at runtime and rebuild after changing them. The Server Action validates with Zod, checks a honeypot and a minimum elapsed time of 2.5 seconds, escapes the HTML and uses the visitor’s validated address for replies. A success message requires a Resend message ID.

Rate limiting allows five attempts per IP and per email address over ten minutes. The in-memory counters are per server instance and reset on restart. Use trusted proxy headers and shared storage for a deployment that needs a global limit. The static pages use a same-origin content security policy that allows inline scripts for Next hydration and inline styles for motion. A nonce-based script policy would require per-request rendering.

## Edit content

- Update identity, location, labels, social links and `showPhone` in `content/site.ts`. An empty social list renders no links. Add `public/parkash-pathania-resume.pdf` and rebuild to show the CV download.
- Edit skills, employment and education in `content/experience.ts`. Update form labels and project types in `content/form.ts`.
- Add a case study to `featured` in `content/projects.ts`. Give it a unique URL-safe slug, project name, category, technology list, summary, work notes and optional live URL. The static page, next-project links, selected work, comparison table and sitemap follow this array. Order controls the sequence.
- Add compact external links to `more`. Use `{ needsConfirmation: true }` for unknown fields. Replace the role with a string and technologies with a string array once confirmed. JCBL Auto Moto, JCBL Batteries and JCBL Tyres each need both details. Only confirmed project categories are used by the filters.

## Refresh project images

```sh
npm run capture
npm run capture -- indian-big-bazaar
```

The first command refreshes all linked projects. The second illustrates a single-project refresh. Playwright opens the site at 1440 × 900 and 390 × 844, waits for load plus four seconds and scrolls once. Sharp writes WebP viewport images and a desktop full-page image up to 5,000 pixels tall. Review the output and commit `public/work/` together with `content/screens.generated.json`. Failures appear in the summary table and previous successful captures are retained. Missing screens display a labeled SVG illustration. CareerOnDesk has no live URL. The three JCBL domains timed out during the initial capture.

## Verify

```sh
npm run format
npm run lint
npm run typecheck
npm run build
npm test
npm start
```

Playwright starts its own production server on port 3432. Run the default suite on a build with mail variables unset. For a configured build, set `TEST_CONTACT=configured` in the test environment. The validation test submits invalid input only. The pull request workflow runs both modes, using dummy mail settings for the second build.

Test keyboard resizing with the arrow keys, Home, End and double-click reset. Motion runs once on first load per session. The desktop showcase pins on large screens with a fine pointer. Reduced motion, touch devices and narrower screens use the vertical list. To check mobile Lighthouse locally with Chrome installed, run the following while the production server is running.

```sh
npx lighthouse http://localhost:3000 --only-categories=performance,accessibility,best-practices,seo --output=html --output-path=./artifacts/mobile.html
```

## Deploy to Vercel

Import the Git repository into Vercel, select the Next.js preset and Node.js 24, and leave the root directory and build settings at their defaults. Configure the public site origin and the optional mail variables in each deployment environment. Deploy after the checks pass. Verify the canonical URL, `/sitemap.xml`, a project share image, and the contact section on the deployed domain. Confirm delivery with a controlled inbox after configuring Resend.
