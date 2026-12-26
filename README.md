# GaziAbbas Khunt: portfolio

A single-page portfolio with no database. Next.js App Router, TypeScript, Tailwind CSS and Framer Motion, with all content in local static files.

```bash
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Editing content

| What | Where |
|---|---|
| Contact details, portrait, college photograph, social links, navigation | `src/data/site.ts` |
| Projects and their screenshots | `src/data/projects.ts` |
| ZORENO logo presentation | `src/components/ui/brand-logo.tsx` |
| Services, experience, education, technologies, process | `src/data/content.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Colours, type and spacing tokens | `src/app/globals.css` |

Social links set to `null` show as a dashed, unlinked icon until they have an address.

`tech` in a project is for confirmed technologies; they appear as badges ahead of the scope.

Testimonials with `approved: false` are proposed drafts. Localhost and the live site both show the person and a pending label, without the wording. Set `approved: true` in `src/data/testimonials.ts` once the person has agreed to the text; it then appears everywhere after the next deployment.

## Search and sharing

Set `SITE_URL` (for example `https://your-domain.com`) at your host **before building**. It feeds the canonical link, `sitemap.xml`, `robots.txt`, link previews and structured data. On Vercel the production domain is used if it is missing. Without either, the canonical link and sitemap entries are left out.

| What | Where |
|---|---|
| Title and descriptions | `src/data/site.ts` |
| Page metadata | `src/app/page.tsx`, with shared defaults in `src/app/layout.tsx` |
| Structured data (JSON-LD) | `src/lib/structured-data.ts` |
| Sharing image, 1200 x 630 | `src/app/opengraph-image.jpg` and `src/app/twitter-image.jpg` |
| Sitemap and robots | `src/app/sitemap.ts`, `src/app/robots.ts` |

## Contact form

The form posts to `src/app/api/contact/route.ts`, which checks the message and sends it through [Resend](https://resend.com). The API key stays on the server. Visitors only see a success message once Resend has accepted the email; until the form is configured it says so and offers an email draft instead.

1. Create a Resend account.
2. Under **Domains**, add a domain you own and create the DNS records Resend lists. Wait until it shows as verified.
3. Under **API Keys**, create a key with sending access.
4. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (an address on that domain).
5. Restart the server and send yourself a test message. Set the same variables at your host before going live.

To test before you have a domain, set `CONTACT_FROM_EMAIL` to `Portfolio <onboarding@resend.dev>`. Resend then delivers only to the address your Resend account is registered with, so that must be the receiving address.

If sending fails, the form shows an error code and the server log has the full reason, including what Resend answered. In development the form shows that reason too.

| Code | Meaning |
|---|---|
| `not-configured` | `RESEND_API_KEY` or `CONTACT_FROM_EMAIL` is not set on the server |
| `invalid-key` | Resend does not recognise the key, or it was deleted |
| `sender-not-verified` | The domain in `CONTACT_FROM_EMAIL` is not verified in Resend |
| `test-recipient-only` | `onboarding@resend.dev` can only reach the Resend account's own address |
| `quota-exceeded` | Resend's sending limit was reached |
| `provider-refused`, `provider-unreachable` | See the server log |
| `invalid` | A field failed validation; the reason appears beside it |
| `looks-automated` | The hidden spam-trap field was filled in |
| `forbidden` | The request came from another website |
| `no-server` | The host is not running the API route, for example a static export |

Spam protection: same-origin requests only, a hidden trap field, and five messages per visitor every ten minutes. The count is kept in memory per server instance. The site needs a host that runs Next.js on a server; a static export cannot send mail.

## Structure

- `src/components/layout`: header and footer
- `src/components/sections`: homepage sections and their interactive parts
- `src/components/ui`: reusable interface pieces
- `src/components/motion`: animation components
- `src/app/api/contact`: the contact form endpoint
- `src/data`, `src/types`, `src/lib`: content, types and helpers
