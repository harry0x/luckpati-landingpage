<h1 align="center">🍀 Luckpati: Landing Page</h1>

<p align="center">
  <strong>Official landing page for Luckpati, a rewards app where users earn Lucky Coins on every spend, unlock exclusive offers and redeem rewards at partner stores.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-38BDF8?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Lucide-Icons-F56565" alt="Lucide icons" />
</p>

---

🌐 **Live:** https://harry0x.github.io/luckpati-landingpage/

🔗 **Backend API:** [luckpati](https://github.com/harry0x/luckpati) (Node.js, PostgreSQL, Redis, Firebase)

## ✨ Sections

| Section | What it shows |
|---|---|
| **Navbar** | Sticky menu with How It Works, Benefits, For Merchants and Contact, plus a mobile menu |
| **Hero** | Earn Lucky Coins on every spend, unlock exclusive offers, redeem coins for rewards, with app download buttons |
| **How It Works** | 4 steps: Download App → Scan QR → Earn Coins → Redeem & Save |
| **Why Choose Us** | Earn coins, exclusive offers, exciting rewards, secure & easy, wide network |
| **For Merchants** | Luckpati Merchant app: list your business and bring in more customers |
| **FAQ** | Expandable questions about Lucky Coins, where to use them, pricing and merchant sign-up |
| **Download CTA** | App download banner |
| **Footer** | Links and social media (Facebook, Instagram, Twitter, YouTube) |

### Highlights
- **Fully responsive** design for mobile, tablet and desktop
- Smooth scroll to sections from the navbar
- Lightweight: only React, Tailwind CSS and Lucide icons
- Favicons in multiple sizes

## 🛠 Tech Stack

| Part | Used |
|---|---|
| UI | React 19 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Linting | Oxlint |

## 📁 Project Structure

```
src/
├── App.jsx              # Puts all sections together
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── HowItWorks.jsx
│   ├── WhyChooseUs.jsx
│   ├── ForMerchants.jsx
│   ├── FAQ.jsx
│   ├── DownloadCTA.jsx
│   └── Footer.jsx
├── assets/              # Images (hero, merchant, QR, logos)
└── index.css            # Tailwind and global styles
public/                  # Favicons, banners and membership badges
```

## 🚀 Run Locally

```bash
git clone https://github.com/harry0x/luckpati-landingpage.git
cd luckpati-landingpage
npm install
npm run dev
```

Open http://localhost:5173

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the build |
| `npm run lint` | Lint with Oxlint |

## 🌐 Deployment

Every push to `main` builds the site and deploys it to **GitHub Pages** through `.github/workflows/deploy.yml` (built with `BASE_PATH=/luckpati-landingpage/`).

## 👤 Developer

**Hari Krishan** ([@harry0x](https://github.com/harry0x)), Full-Stack Developer
