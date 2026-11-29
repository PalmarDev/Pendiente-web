# Pendiente commercial website

An independent Spanish-language marketing site for **Pendiente**, a product of **La Contra Tech, C.A.**, powered by **Vision AI**. Built with Next.js 16.4.6, React 19, App Router, strict TypeScript and CSS.

## Run locally

From the selected frontend checkout, `B:\Repositories\Pendiente-web`:

```powershell
npm install
npm run dev -- --hostname 127.0.0.1 --port 3210
```

Open `http://127.0.0.1:3210`. For production-mode local verification, stop the development process, then run:

```powershell
npm run typecheck
npm run lint
npm run build
npm run start -- --hostname 127.0.0.1 --port 3210
```

Do not run a build and development server against the same `.next` directory simultaneously. The current Next.js release can generate an `AGENTS.md` file during development; this is framework output, not a new authorization policy.

## Explore the site

- The hero explains that cameras could help identify important situations and shows the existing illustrated shop scene, with its orbital accents retained. **Mira cómo funciona** opens the scenario explorer; **Solicita una demostración** opens contact options.
- Four selectable CSS scenarios explain restricted areas, prolonged presence, customer movement and checkout supervision. Each contains synthetic people, a camera, a marked area and an illustrative review event. Permanence includes an example timer; footfall includes invented counts and an activity chart on desktop and mobile. Every scene is labeled **Demo / Simulación**, with its own maturity status. Manual selection pauses the demo; **Reproducir demo** resumes it. The header control pauses page animations.
- System reduced-motion preferences disable continuous animation and scenario rotation; manual selection remains available. The demo suspends outside the viewport and the page suspends when hidden.
- Four benefit cards offer expandable maturity details. Four original business illustrations show possible audiences rather than customer references. **Cómo comenzar** explains the four steps toward an evaluation; **El futuro de Pendiente** separates six future directions from commercially available capabilities. The camera-to-review diagram explains the proposed approach in everyday language.
- Owner-provided email, telephone, Instagram and company website live in `src/lib/contact.ts`. Mail and telephone links require a configured application. No contact submission service or tracking is added.

The product is in preparation for pilot experiences. The pilot foundation covers events, person detection, zones and review images. Permanence remains in validation. Footfall is a future capability; checkout supervision is a concept in development. Facial recognition and analysis of situations associated with possible theft remain future directions subject to validation, privacy and authorization. The site promises no certification, guaranteed prevention, automated penalties, universal offline operation or uninterrupted surveillance. A local illustration is not an operational detection result.

## Browser verification

With the production server running at the address above and Google Chrome installed:

```powershell
npm run test:visual
```

Playwright and axe exercise desktop, tablet and touch-mobile layouts, keyboard navigation, scenario state, animation pause/resume, automatic rotation, reduced motion, visibility suspension, contact targets and automated accessibility. Screenshots and JSON evidence are written to ignored `artifacts/final/`. `QA_RUN` selects a separate output directory; `PREVIEW_ORIGIN` can select another explicitly owned local origin. `scripts/baseline.mjs` retains the original capture procedure and is not a final regression gate. A controlled visibility event is distinguished from real operating-system tab lifecycle coverage in the results. Automated accessibility checks do not establish full WCAG conformance; emulation does not establish physical-device acceptance.

## Assets and privacy

The original transparent PNG in `public/branding/la-contra-tech.png` is unchanged. Its existing monochrome dark-surface treatment is retained; it is not a vector. The favicon is a code-native rendering of the existing Pendiente scan-eye motif, not a vector conversion of the manufacturer logo. A manufacturer SVG requires an authorized source or a reviewed faithful trace.

Space Grotesk and DM Sans are locally served through `next/font/local` from the Fontsource packages. Their licenses remain in the installed packages. Browsers need no Google Fonts connection. No camera, customer video, operational endpoint, authentication, analytics or cookie integration is included.

## Before publication

1. The owner supplied `https://pendiente-web.vercel.app/` as the published reference. This refinement preserves preview indexing settings; canonical/social-image/sitemap configuration and deliberately enabling indexing belong to an authorized release. The company URL is used only as the manufacturer link.
2. Obtain owner review of claims, pilot scope, legal/privacy information and the approved contact destinations. External account ownership and message delivery are not verified by checking link targets.
3. Complete physical-device and supported-browser review and a manual assistive-technology accessibility assessment. Local performance evidence is a lab observation, not field Core Web Vitals.
4. Obtain explicit deployment/publication approval. Installing dependencies and local verification do not publish the site.
