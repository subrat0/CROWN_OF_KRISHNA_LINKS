# Crown of Krishna Website Structure

## Folder Explanation

- `app/` contains the Next.js App Router pages and root layout.
- `components/` contains reusable UI sections: hero, social links and 3D cards.
- `public/` contains static assets, including `krishna-temple-hero.png`.
- `styles/` contains global Tailwind and base CSS.
- `docs/` contains project documentation.

## Component Usage

- `components/Hero.tsx` renders the premium first section with the brand name, tagline, parallax background and primary actions.
- `components/SocialLinks.tsx` renders all clickable social and contact buttons. It accepts `showOnly` for pages that need fewer links.
- `components/Cards.tsx` renders the Wholesale and Retail cards with 3D hover tilt. Both cards link to `/coming-soon`.

## How To Edit Links Or Content

Edit `components/SocialLinks.tsx` to update WhatsApp, Email, Instagram, Facebook or Meesho links.

Edit `components/Hero.tsx` to update the hero title, tagline or WhatsApp CTA.

Edit `app/coming-soon/page.tsx` to update the coming soon text.

## How To Run Project

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Start the production build:

```bash
npm run start
```

## Deployment Steps

1. Push the project to a Git repository.
2. Import the repository into Vercel or another Next.js-compatible host.
3. Use the default build command: `npm run build`.
4. Use the default output settings for Next.js.
5. Deploy and test all social, WhatsApp and email redirects on mobile and desktop.

## Future Improvements

- Add product catalogue pages when inventory is ready.
- Add structured product categories for poshak, pagri and accessories.
- Add analytics for outbound social link clicks.
- Add SEO images and Open Graph metadata.
- Add a CMS or simple JSON data file for easier link and content updates.
