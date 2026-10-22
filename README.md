# Phoebe Zhang — Graphic Design Portfolio

A responsive, four-page portfolio built with Next.js App Router, TypeScript, and Tailwind CSS 4. Includes local concept artwork, accessible mobile navigation, page metadata, and layouts for phones, tablets, and desktops.

## Run on your Mac

1. Install **Node.js 22 or 24 LTS** from https://nodejs.org (npm is included).
2. Open Terminal and navigate to the project:
   ```bash
   git clone https://github.com/phoebezhang-design/phoebezhang-portfolio.git
   cd phoebezhang-portfolio
   ```
   If you already downloaded the project, use `cd` to open that folder instead.
3. Install dependencies and start the local server:
   ```bash
   npm ci
   npm run dev
   ```
4. Open **http://localhost:3000** in your browser. Save edits to see them update automatically. Press **Control+C** in Terminal to stop the server.

To preview the production version:

```bash
npm run build
npm start
```

Then visit http://localhost:3000. Stop the development server first so the port is available. To use a different port: `npm run dev -- --port 3001`.

## Make it yours

- **Text, email, location, services, and projects:** edit `lib/content.ts`. The contact email is a demo address; replace it before publishing. Check the sample biography, location, and project years too.
- **Project images:** add files to `public/images/`, then update each project's `image` field in `lib/content.ts` (for example, `/images/my-project.jpg`). Use landscape images around 1250 × 1000 pixels. The four bundled SVGs are original placeholder compositions and can be replaced or edited.
- **Projects:** add or remove objects in the `projects` array. Keep each `slug` unique and use lowercase letters and hyphens. Home displays the first two projects; Portfolio displays all projects with descriptions and scope. Project links navigate to their section on Portfolio.
- **About portrait:** replace the `portrait-placeholder` block in `app/about/page.tsx` with your own image and descriptive alt text.
- **Page copy and layout:** edit `app/page.tsx`, `app/portfolio/page.tsx`, `app/about/page.tsx`, and `app/contact/page.tsx`.
- **Colors, type, spacing, and responsive styles:** edit `app/globals.css`. Core colors are CSS variables at the top. Tailwind utility classes are also available in all components.
- **Navigation:** `components/header.tsx`. **Project cards:** `components/project-grid.tsx`. **Shared footer and site metadata:** `app/layout.tsx`.

The contact page opens the visitor's email application using a `mailto:` link. It does not store or send messages through a backend. No credentials, external fonts, image APIs, or environment variables are required.

## Checks

```bash
npm run build
npm run typecheck
```

The site supports keyboard navigation, a skip link, reduced motion preferences, and a collapsible mobile menu. Before publishing, review the content, replace all placeholder artwork and contact details, and test on your own phone.
