# Sourena Studio — Agency Website

A premium, single-page website for **Sourena Studio**, a web design agency that builds websites for businesses in under 1 week.

## Live Demo

🔗 [agency.toolsbag.com](https://agency.toolsbag.com)

---

## Project Overview

This is a **static single-page website** built with a dark theme and premium aesthetic. It serves as the online presence for Sourena Studio, showcasing services, portfolio, pricing, testimonials, and a contact form.

### Sections

| Section | Description |
|---------|-------------|
| **Navbar** | Fixed navigation with blur backdrop, mobile hamburger menu |
| **Hero** | Full-screen hero with gradient text, CTA buttons, trust badges |
| **Services** | 6 service cards with icons (Web Design, Development, Responsive, SEO, Brand Strategy, Support) |
| **How It Works** | 4-step process timeline with connecting lines |
| **Portfolio** | 6 project showcase cards with gradient placeholders |
| **Pricing** | 3-tier pricing (Starter $499, Professional $999, Enterprise $1,999) |
| **Testimonials** | 3 client reviews with star ratings and avatars |
| **Contact** | Contact form (name, email, budget, message) + contact info + social links |
| **Footer** | Quick links, legal links, copyright |

---

## Technical Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic markup, single `index.html` file |
| **TailwindCSS (CDN)** | Utility-first CSS framework via `https://cdn.tailwindcss.com` |
| **JavaScript (Vanilla)** | Form handling, mobile menu toggle, scroll-based navbar styling |
| **Google Fonts (Inter)** | Typography — weights 300 to 900 |

### TailwindCSS Configuration

Custom theme configured inline via `tailwind.config`:

```javascript
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      colors: {
        brand: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
        },
      },
    },
  },
};
```

### CSS Features

- **Gradient text** — `background-clip: text` with violet-to-indigo gradient
- **Glassmorphism navbar** — `backdrop-filter: blur(12px)` with semi-transparent background
- **Card hover effects** — `translateY(-6px)` with box-shadow transition
- **Hero glow** — Radial gradient background overlay
- **Custom focus styles** — Purple ring on form inputs

### JavaScript Features

- **Mobile menu toggle** — Shows/hides navigation on small screens
- **Contact form handler** — Prevents default submission, shows success message, resets form
- **Scroll-based navbar** — Adds border on scroll for visual separation

---

## Project Structure

```
my-agency/
├── index.html      # Single-page website (all HTML, CSS, JS)
├── CNAME           # GitHub Pages custom domain (agency.toolsbag.com)
└── README.md       # This file
```

---

## Deployment

### GitHub Pages

1. Repository: [github.com/yaghoob2460/my-agency](https://github.com/yaghoob2460/my-agency)
2. Branch: `main`
3. Custom domain: `agency.toolsbag.com`

### DNS Configuration

| Type | Host | Value |
|------|------|-------|
| CNAME | agency | yaghoob2460.github.io |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

### How to Deploy

```bash
git add .
git commit -m "Update website"
git push origin main
```

GitHub Pages auto-deploys on every push to `main`.

---

## Browser Support

| Browser | Supported |
|---------|-----------|
| Chrome | Yes |
| Firefox | Yes |
| Safari | Yes |
| Edge | Yes |
| Mobile (iOS/Android) | Yes |

---

## Performance

- **Single file** — No build step, no bundler, no dependencies
- **CDN-loaded Tailwind** — No local node_modules needed
- **Google Fonts** — Preconnected for faster loading
- **Lazy animations** — CSS transitions only on hover (no heavy JS animations)

---

## License

This project is for **Sourena Studio** business use.
