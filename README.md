# FoodBridge – Connecting Surplus Food with People in Need

An interactive social-impact platform demonstration connecting restaurants, households, NGOs, and community volunteers to reduce food waste and support community food access.

> **Educational Prototype Notice:** This is an independent educational prototype created using AI tools for a Web Development Internship task (**Task 3**), developed by **Bhuvanesh P**. It is not an official InAmigos Foundation service. All listings, partners, metrics, and form submissions are client-side simulations using fictional sample data.

## Technology Stack

- **Frontend:** React 19 + JavaScript (JSX)
- **Styling:** Tailwind CSS v4 (with accessible Light & Dark mode)
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Build Tool:** Vite 8 (configured with `base: './'` and vendor chunk splitting)
- **Hosting:** GitHub Pages (static client-side deployment)

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run lint   # Validates vite.config.js and all JS/JSX source files
npm run build  # Outputs static bundle to ./dist
```

## GitHub Pages Deployment

1. Push this repository to GitHub on the `main` branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` runs `npm run lint` and `npm run build`, then publishes `./dist` automatically (including `.nojekyll` and `404.html` static safeguards).


## 🌐 Live Demo

[Visit FoodBridge](https://bhuvaneshp63.github.io/FoodBridge/)

FoodBridge is an educational prototype developed using
AI tools as part of Task 3 of the Web Development
Internship at InAmigos Foundation.

Hosted on GitHub Pages.
