# AdThink Web

โปรเจคเว็บไซต์ AdThink พัฒนาด้วย Vite + React + TypeScript

## เทคโนโลยีที่ใช้

- **Vite** - Build tool และ dev server
- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Component library
- **TanStack Query** - Data fetching และ caching

## การติดตั้งและรัน

```bash
# ติดตั้ง dependencies
npm install

# รัน development server (port 8080)
npm run dev

# Build สำหรับ production
npm run build

# Preview production build
npm run preview

# Lint โค้ด
npm run lint
```

## โครงสร้างโปรเจค

```
/
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── Header.tsx    # Header navigation
│   │   ├── Hero.tsx      # Hero section
│   │   ├── ProductCategories.tsx
│   │   ├── ProcessSteps.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── pages/            # Page components
│   │   ├── Index.tsx     # หน้าแรก
│   │   └── NotFound.tsx  # 404 page
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── assets/           # Images และ static files
│   ├── App.tsx           # Root component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
└── vite.config.ts        # Vite configuration
```

## Components หลัก

- **Header** - Navigation bar พร้อม logo และเมนู
- **Hero** - Hero section พร้อม background image
- **ProductCategories** - แสดงหมวดหมู่สินค้า 4 ประเภท
- **ProcessSteps** - แสดงขั้นตอนการทำงาน 4 ขั้นตอน
- **WhyChooseUs** - Feature highlights
- **Contact** - ข้อมูลติดต่อและ social media
- **Footer** - Footer พร้อมข้อมูลติดต่อ

## Scripts

- `npm run dev` - รัน dev server
- `npm run build` - Build production
- `npm run build:dev` - Build development mode
- `npm run preview` - Preview production build
- `npm run lint` - ตรวจสอบโค้ดด้วย ESLint

## Development

Dev server จะรันที่ `http://localhost:8080`

โปรเจคใช้ path aliases:
- `@/` → `src/`

ตัวอย่าง:
```typescript
import { Button } from "@/components/ui/button"
```
