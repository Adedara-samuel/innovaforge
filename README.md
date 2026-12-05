# InnovaForge Technologies Limited — corporate website

Next.js (App Router), TypeScript, Tailwind CSS, React Hook Form, Zod, Lucide.

## Run
    npm install
    cp .env.example .env.local
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Deploy to Vercel
1. Push this folder to a Git repository and import it in Vercel (framework: Next.js, no extra settings).
2. Add the variables from `.env.example` under Settings → Environment Variables, then redeploy
   (`NEXT_PUBLIC_*` values are fixed at build time).
3. Add `sapoktech.xyz` under Settings → Domains and set the DNS records Vercel shows.
4. In Resend, verify `sapoktech.xyz` before using it as the sender.
5. Recommended: add a Vercel Firewall rate-limit rule for `/api/contact`.

## Edit content
| What | Where |
| --- | --- |
| Company details, navigation | `src/lib/site.ts` |
| Services | `src/content/services.ts` |
| Industries | `src/content/industries.ts` |
| Technology | `src/content/technology.ts` |
| Values, approach, reasons | `src/content/company.ts` |
| Case studies | `src/content/projects.ts` (screenshots in `public/projects/`) |
| Form options and budget bands | `src/lib/contact-schema.ts` |
| Colours, type | `src/app/globals.css` (`NEXT_PUBLIC_THEME=classic` for blue/cyan) |
| Logo | `public/logo.svg`, `public/icon.svg`, `src/app/icon.svg`, `apple-icon.png` |

## Check before launch
- Confirm the company story (About), solution descriptions, academy tracks and delivery formats, and budget bands.
- Have the privacy notice reviewed.
- Supply verified contact details.
- Send a real test enquiry after configuring email.
