# HealthBrand Studio website

Website of HealthBrand Studio, a healthcare digital branding agency in Faisalabad, Pakistan.

Live site: https://aftab515.github.io/healthbrandstudio/

## Publishing

Every change on the `main` branch is published automatically through GitHub Pages
(`.github/workflows/deploy.yml`). Progress is shown in the repository's Actions tab.

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, email, Easypaisa details, consultation fee | `src/lib/consultation-config.ts` |
| Homepage text: steps, questions and answers | top of `src/routes/index.tsx` |
| Text of the six services, and their Google titles | `src/lib/services.ts` |
| Site address, link preview, Instagram and Facebook links | `src/lib/site.ts` |
| Pages listed for Google | `public/sitemap.xml` |
| Booking page | `src/routes/consultation.tsx` |
| Moving row of reels at the top | `src/components/reel-gallery.tsx` |
| Colours and pictures of the service panels | `src/components/service-stack.tsx` |
| Doctor clips and their still pictures | `src/assets/clips/` |
| Colours, fonts and animations | `src/styles.css` |
| Scroll animations | `src/components/motion.tsx` |
| Picture shown when the link is shared | `public/og-cover.jpg` |

To replace a clip, keep the same file name for the `.mp4` and its `.webp` still.

## Good to know

- The doctors in the clips are AI-generated examples, not clients. The homepage says so.
- The text does not promise patients, appointments, leads or revenue. Keep it that way.
- Visitors who turn off motion on their device see still pictures instead of animations.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f794c498-5ae1-4c7b-9f87-39dd0b100732).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
