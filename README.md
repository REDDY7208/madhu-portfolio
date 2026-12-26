# Madhu Sudhan Reddy — Civil Engineering Portfolio

A professional portfolio website for a Civil Engineer specializing in BIM, structural design,
architectural planning, and AI-assisted engineering.

Built with **Next.js 14 (App Router)** · **TypeScript** · **Tailwind CSS**

---

## Pages

| Route | Page |
|---|---|
| `/` | Home — hero, stats, featured projects |
| `/about` | About — education, experience, specializations |
| `/services` | Services — 6 service cards |
| `/projects` | Projects — filterable gallery |
| `/projects/[id]` | Project Detail — tabbed case study |
| `/bim` | BIM & 3D — workflow, capabilities, gallery |
| `/structural` | Structural Design — scope, software, gallery |
| `/house-planning` | House Planning — 1BHK to Villa selector |
| `/skills` | Skills & Software — proficiency cards |
| `/ai-assistant` | AI Civil Assistant — full chat interface |
| `/contact` | Contact — form + details |

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## Design System

| Token | Value |
|---|---|
| Background | `#111315` (charcoal), `#F4F1EA` (off-white sections) |
| Primary accent | `#B86B45` (copper) |
| Card | `bg-white/[0.04]` + `border-white/[0.08]` |
| Font | Inter (sans) + JetBrains Mono |

---

## Customization

### Personal Details
Update `data/content.ts` — projects, services, skills, house plans.

Update contact info in `components/Footer.tsx` and `app/contact/page.tsx`.

### Images
Place images in `public/images/` and reference as `/images/your-file.jpg`.
See `public/images/placeholder.md` for naming convention.

### AI Assistant
The AI assistant currently uses predefined responses.  
To connect to OpenAI, replace the `getResponse()` function in `components/AIChat.tsx`
with a call to your API route (`/api/chat`) that proxies to OpenAI.

---

## Stack

- **Next.js 14** — App Router, server + client components
- **TypeScript** — strict types throughout
- **Tailwind CSS** — utility-first styling
- **Framer Motion** — (ready to use, import in components)
- **Lucide React** — icons
- **next/image** — optimized images
