# AiDevelop.dev

<p align="center">
  <img src="public/favicon.svg" width="80" height="80" alt="AiDevelop.dev Logo">
</p>

<p align="center">
  <b>Build AI-powered applications with visual workflows</b>
</p>

<p align="center">
  <a href="https://aidevelop.dev"><img src="https://img.shields.io/badge/Live%20Demo-aidevelop.dev-indigo?style=flat-square&logo=vercel"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=flat-square"></a>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react">
  <img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat-square&logo=typescript">
  <img src="https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss">
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite">
</p>

---

## Features

- **Visual AI Builder** — Drag-and-drop interface to build complex AI workflows without writing code
- **Multi-Model Support** — Seamlessly switch between GPT-4, Claude, Gemini, and open-source models
- **Real-time Collaboration** — Work together with your team in real-time with built-in version control
- **50+ Integrations** — Connect to Slack, Discord, Notion, Airtable, Supabase, Stripe, GitHub, and more
- **Smart Templates** — 100+ pre-built templates for common use cases
- **Analytics Dashboard** — Monitor performance, track usage, and optimize costs
- **Responsive Design** — Fully responsive with dark theme and glass morphism UI

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| TypeScript | Type Safety |
| Vite 6 | Build Tool |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Radix UI | Accessible Components |
| Lucide React | Icons |

## Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/aidevelop.dev.git
cd aidevelop.dev

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173
```

## Project Structure

```
aidevelop.dev/
├── .github/
│   ├── workflows/          # CI/CD pipelines
│   │   ├── ci.yml          # Build & deploy
│   │   └── lighthouse.yml  # Performance checks
│   ├── ISSUE_TEMPLATE/     # Issue templates
│   └── pull_request_template.md
├── public/
│   └── favicon.svg         # Site favicon
├── src/
│   ├── components/         # React components
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── SocialProof.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Features.tsx
│   │   ├── DemoPreview.tsx
│   │   ├── Integrations.tsx
│   │   ├── Pricing.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FAQ.tsx
│   │   ├── CTASection.tsx
│   │   └── Footer.tsx
│   ├── hooks/
│   │   └── useScrollAnimation.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── types/
│   │   └── index.ts
│   ├── data.ts             # Mock data
│   ├── App.tsx             # Main app
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── vercel.json
├── lighthouserc.js
├── LICENSE
├── CONTRIBUTING.md
├── DEPLOY.md
└── README.md
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/aidevelop.dev)

Or manually:
```bash
npm i -g vercel
vercel --prod
```

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Cloudflare Pages
Connect your GitHub repo in the Cloudflare dashboard with build command `npm run build` and output directory `dist`.

See [DEPLOY.md](DEPLOY.md) for detailed deployment instructions.

## Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:
```js
colors: {
  primary: { DEFAULT: "hsl(var(--primary))", ... },
}
```

### Content
All content is in `src/data.ts`. Update features, testimonials, pricing, FAQ, and integrations there.

### SEO
Update meta tags in `index.html`:
```html
<meta name="description" content="Your description">
<title>Your Title</title>
```

## Performance

- Lighthouse Score: 95+ (Performance, Accessibility, SEO)
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Bundle size optimized with tree shaking

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.

## Support

- Documentation: [docs.aidevelop.dev](https://docs.aidevelop.dev)
- Discord: [discord.gg/aidevelop](https://discord.gg/aidevelop)
- Twitter: [@AiDevelopDev](https://twitter.com/AiDevelopDev)
- Email: hello@aidevelop.dev

---

<p align="center">
  Built with ❤️ by the AiDevelop.dev team
</p>
