# Tricity Fibroscan Diagnostic — Mohali

Production-ready static multi-page healthcare website built with **Astro 5**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, and **Sharp** (AVIF/WebP image optimization), engineered for direct **GitHub Pages** deployment.

## Key Highlights

- **20+ static HTML routes** (`trailingSlash: 'always'`, `format: 'directory'`) for reliable direct-URL loading and full search-engine crawlability without JS dependency.
- **App-like mobile experience** with compact floating header, full-screen staggered overlay menu, floating bottom navigation bar (`Home`, `FibroScan`, `Book`, `Gallery`, `Contact`), safe-area inset handling, and animated booking bottom sheet.
- **Smooth route transitions** powered by Astro `<ClientRouter />` (View Transitions API) with persistent header/bottom-bar chrome and `prefers-reduced-motion` support.
- **Authentic equipment photography** cleanly framed without AI alteration alongside bespoke luxury medical editorial illustrations.
- **Zero fabricated business or medical claims** — editable placeholders are centralized in `src/data/business.ts`.
- **Zero patient storage** — no patient data is saved to `localStorage`; enquiries open a pre-filled WhatsApp message or optionally POST to a configured Formspree endpoint.

## Quick Start Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

To regenerate responsive AVIF/WebP assets, OG share image, and `src/data/image-manifest.ts` from raw assets:

```bash
npm run prepare:images
```

## Updating Placeholders Before Live Launch

Edit `src/data/business.ts` to replace all clearly marked placeholders with verified centre information:

- `placeholders.addressLine` — full Mohali street address & sector/phase
- `placeholders.landmark` — nearby landmark
- `placeholders.email` — official contact email
- `placeholders.openingHours` & `placeholders.sundayHours`
- `placeholders.googleMapsEmbedUrl` — verified Google Maps iframe embed URL
- `placeholders.formspreeEndpoint` — optional Formspree URL if email form submissions are desired (while empty, forms route cleanly to pre-filled WhatsApp)
- `placeholders.medicalReviewer` — qualified clinician name & registration number after review
- `placeholders.ga4MeasurementId` — optional GA4 Measurement ID
- `placeholders.searchConsoleVerification` — optional Google Search Console meta tag value

Also confirm the exact installed model variant (`FibroScan mini 430` vs `mini+ 430`), available probes, and whether **CAP™ steatosis assessment** is active before finalizing public equipment copy. Centre photographs show a `FibroScan mini+` startup screen with an orange-accented `M` probe.

## GitHub Pages Deployment

The repository includes `.github/workflows/deploy.yml`, which automatically resolves the correct `SITE_URL` and `BASE_PATH`:

1. Push this project to a GitHub repository (`main` branch).
2. Open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Wait for the **Deploy to GitHub Pages** workflow to complete.

### Deploying to a Custom Domain (`fibroscaninmohali.in`)

1. Rename `public/CNAME.example` to `public/CNAME` (containing `fibroscaninmohali.in`).
2. Configure DNS at your registrar:
   - **A records** (`@`) pointing to GitHub Pages IPs:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **CNAME record** (`www`) pointing to `<your-github-username>.github.io`.
3. In GitHub **Settings → Pages**, verify the custom domain and enable **Enforce HTTPS**.
4. Commit and push — `.github/workflows/deploy.yml` detects `public/CNAME` automatically and builds with `SITE_URL=https://fibroscaninmohali.in` and `BASE_PATH=/`.

### Deploying to a Repository Subpath (`username.github.io/repo-name/`)

Leave `public/CNAME` absent. The workflow automatically injects `SITE_URL` and `BASE_PATH=/<repo-name>/`, and every route, asset, stylesheet, favicon, and manifest URL passes through `src/utils/url.ts` (`withBase()`).

## Project Structure

```text
src/
  components/
    AppointmentSheet/
    Brand/
    ContactForm/
    FAQ/
    Footer/
    Header/
    ImageGallery/
    MobileBottomBar/
    Motion/
    SEO/
    UI/
  data/
    articles.ts
    business.ts
    faqs.ts
    gallery.ts
    image-manifest.ts
    navigation.ts
  layouts/
    MainLayout.astro
    ArticleLayout.astro
  pages/
    index.astro
    about-fibroscan.astro
    fibroscan-test-in-mohali.astro
    liver-fibrosis-cirrhosis.astro
    fatty-liver-fibroscan.astro
    our-equipment.astro
    fibroscan-procedure.astro
    gallery.astro
    fibroscan-faq.astro
    health-resources/
      index.astro
      [slug].astro
    contact.astro
    privacy-policy.astro
    medical-disclaimer.astro
    404.astro
  scripts/motion.ts
  styles/
    design-tokens.css
    animations.css
    global.css
  utils/url.ts
```

## Notes on Original Content & Clinical Governance

- Original source conditions (`Cirrhosis`, `Obesity`, `Fatty Liver Disease`, `Alcoholic Liver Disease`, `Chronic Hepatitis B & C`, `Other Liver Problems`), promotional tagline, and reference FibroScan explanation are preserved and clearly attributed for clinician approval.
- US insurance statements (`Medicare`, `Medicaid`) from supplied Echosens posters were intentionally omitted as inapplicable to Indian patients.
- Reference clinical photos displaying numeric readings are clearly marked as illustrative/manufacturer visuals, never actual patient records.
