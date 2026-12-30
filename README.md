# mustari.my

Personal website of Mustari Shafiq. Next.js, React, TypeScript and Tailwind CSS, built as static files.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev            # http://localhost:3000
```

## Check and build

```bash
npm run lint
npm run build          # writes the finished site to ./out
npm start              # serves ./out locally
npm run check:launch   # lists what is still missing before going public
```

## Edit the content

| What | Where |
| --- | --- |
| Email, LinkedIn, WhatsApp, resume, portrait, Sahut demo link, launch switch | `content/site.json` |
| Career history | `content/career.ts` |
| Portfolio categories, case study | `content/portfolio.ts` |
| Products: words, screens, links | `content/products.ts` |
| Products: pictures | `public/work/` (names start with the product's address) |
| Products: short recording | `video` in `content/products.ts`, files `public/work/<product>-demo*`, shown by `components/demo-video.tsx` |
| Laptop, tablet, phone and TV frames | `components/device.tsx`, styles in `app/globals.css` |
| Products: page layout | `components/product-page.tsx`, opened by `app/<product>/page.tsx` |
| Skills and education | `content/background.ts` |
| Everything else on the page | `app/page.tsx` |
| 3D bridge | `lib/scene.ts` |
| Scroll effects and counters | `lib/motion.ts` |
| Brand mark | `components/brand.tsx`, files in `public/brand/` |

Links, the resume and the portrait stay hidden until they are filled in. Put the
resume and portrait files in `public/`, then set their paths, e.g. `"/resume.pdf"`.

While `launched` is `false`, the site tells search engines not to index it.

Visitors who ask their device for reduced motion get a still version. Browsers without
WebGL get a drawn bridge instead of the 3D one.

## Deploy

The build is plain static files, so no server is needed.

- **Vercel:** import the repository. Next.js is detected automatically.
- **Cloudflare Pages:** build command `npm run build`, output directory `out`.

Then point the mustari.my DNS records to the host and wait for HTTPS to become active.
