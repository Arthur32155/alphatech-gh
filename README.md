# AlphaTech — Digital Intelligence Platform

> **Founded by Mr. Isaac Arthur Fenyi** | Intelligent Digital Solutions, Automation Systems, and Modern Web Platforms

---

## Contact

- Email: Xentagetechage@gmail.com
- WhatsApp: +233 249 896 308

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Vercel

---

## Project Structure

```
saint-hitchley-06/
├── app/
│   ├── layout.tsx              # Root layout (Navbar + Footer)
│   ├── page.tsx                # Home page
│   ├── about/
│   │   ├── page.tsx
│   │   └── AboutHero.tsx
│   ├── services/
│   │   ├── page.tsx
│   │   └── ServicesClient.tsx
│   ├── platform/
│   │   ├── page.tsx
│   │   └── PlatformClient.tsx
│   ├── projects/
│   │   ├── page.tsx
│   │   └── ProjectsClient.tsx
│   └── contact/
│       ├── page.tsx
│       └── ContactClient.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           # Responsive sticky navbar
│   │   └── Footer.tsx           # Site footer
│   └── sections/
│       ├── HeroSection.tsx      # Canvas particle hero
│       ├── ServicesSection.tsx  # Services grid
│       ├── StatsSection.tsx     # Animated counters + About teaser
│       ├── PlatformSection.tsx  # Feature cards
│       ├── ProjectsSection.tsx  # Project showcase
│       ├── TestimonialsSection.tsx
│       └── CTASection.tsx       # Call to action
├── lib/
│   └── utils.ts                 # Utilities + brand constants
├── styles/
│   └── globals.css             # Global styles, custom classes
├── public/
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
└── package.json
```

---

## Getting Started Locally

### 1. Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### 2. Install dependencies

```bash
cd saint-hitchley-06
npm install
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for production

```bash
npm run build
npm run start
```

---

## Deploying to Vercel

### Option A — Vercel CLI (recommended)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from project root
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name: saint-hitchley-06
# - Directory: ./
# - Override settings? No
```

### Option B — GitHub + Vercel Dashboard

1. Push this project to a GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Configure:
   - **Framework Preset:** Next.js
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
5. Click **Deploy**

---

## Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, Services, Stats, Platform, Projects, Testimonials, CTA |
| `/about` | About | Founder spotlight, values, timeline |
| `/services` | Services | Full service breakdown with deliverables |
| `/platform` | Platform | Tech stack + platform capabilities |
| `/projects` | Projects | Portfolio showcase with live links |
| `/contact` | Contact | Project brief form + contact info |

---

## Design System

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `brand-cyan` | `#00f0ff` | Primary accent, CTAs |
| `brand-gold` | `#f5c842` | Secondary accent, highlights |
| `brand-navy` | `#050d1a` | Page background |
| `brand-dark` | `#080e1c` | Section backgrounds |
| `brand-card` | `#0d1525` | Card backgrounds |
| `brand-border` | `#1a2840` | Borders |
| `brand-muted` | `#3a4a65` | Muted text |
| `brand-text` | `#c8d6ef` | Body text |

### Typography

- **Display / Headings:** Syne (Google Fonts)
- **Body:** Plus Jakarta Sans (Google Fonts)
- **Mono / Tags:** JetBrains Mono (Google Fonts)

### Key CSS Utilities

```css
.glass            /* Glassmorphism card */
.text-gradient-cyan   /* Cyan gradient text */
.text-gradient-gold   /* Gold gradient text */
.btn-shimmer      /* Animated shimmer button */
.animated-grid    /* Subtle grid background */
.tag-badge        /* Monospace badge text */
.orb              /* Blurred radial glow */
```

---

## Customization

### Update Brand Info

Edit `/lib/utils.ts`:
```typescript
export const BRAND = {
  name: "AlphaTech",
  founder: "Mr. Isaac Arthur Fenyi",
  email: "Xentagetechage@gmail.com",
  whatsapp: "+233 249 896 308",
  ...
};
```

### Add Google Analytics

In `app/layout.tsx`, add the `<Script>` tag with your GA measurement ID.

### Custom Domain on Vercel

1. Go to your Vercel project → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed by Vercel

---

## Performance Notes

- Uses Next.js App Router with React Server Components for minimal JS
- All animations are handled by Framer Motion with `once: true` to avoid re-triggering
- Canvas particle system uses `requestAnimationFrame` with proper cleanup
- Images should be served through `next/image` for automatic optimization
- Google Fonts are loaded via CSS `@import` — for production, consider `next/font`

---

## SEO

- Metadata configured per-page using Next.js `generateMetadata`
- Open Graph and Twitter card meta tags included
- Semantic HTML structure throughout
- Accessible color contrast ratios maintained

---

Built with precision by **AlphaTech** | Founded by Mr. Isaac Arthur Fenyi
