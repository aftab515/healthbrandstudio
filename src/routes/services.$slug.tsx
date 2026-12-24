import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clip } from "@/components/clip";
import { stagger, usePageMotion, Words } from "@/components/motion";
import logo from "@/assets/hbs-mark.webp";
import { CONSULTATION } from "@/lib/consultation-config";
import { services } from "@/lib/services";
import { jsonLd, ORG_ID, pageMeta, SITE_NAME, SITE_URL, wa } from "@/lib/site";

/** One page per service, so each can be found on Google by itself. The text is in lib/services.ts. */
export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    if (!services.some((s) => s.slug === params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const s = services.find((x) => x.slug === params.slug);
    if (!s) return {};
    const path = `services/${s.slug}/`;
    return {
      ...pageMeta({ title: s.title, description: s.description, path }),
      scripts: [
        jsonLd({
          "@graph": [
            {
              "@type": "Service",
              "@id": `${SITE_URL}${path}#service`,
              name: s.t,
              serviceType: s.t,
              description: s.description,
              url: SITE_URL + path,
              areaServed: { "@type": "Country", name: "Pakistan" },
              provider: { "@type": "ProfessionalService", "@id": ORG_ID, name: SITE_NAME, url: SITE_URL },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: s.t, item: SITE_URL + path },
              ],
            },
          ],
        }),
      ],
    };
  },
  component: ServicePage,
});

const base = import.meta.env.BASE_URL;

function ServicePage() {
  const { slug } = Route.useParams();
  // The key restarts the page animations when moving from one service to another.
  return <ServiceContent key={slug} slug={slug} />;
}

function ServiceContent({ slug }: { slug: string }) {
  usePageMotion();
  const s = services.find((x) => x.slug === slug)!;
  const ask = wa(`Hello HealthBrand Studio, I'd like to ask about ${s.t}.`);
  return (
    <div className="min-h-screen overflow-x-clip bg-paper font-body text-ink antialiased">
      <header className="sticky top-0 z-50 bg-emerald-deep text-paper">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6 md:px-8">
          <Link to="/" className="flex items-center gap-2.5 font-display text-lg font-medium tracking-tight">
            <img src={logo} alt="" width={128} height={128} className="size-9 rounded-lg bg-paper p-1" />
            HealthBrand
          </Link>
          <a href={ask} target="_blank" rel="noreferrer" className="rounded-full bg-paper px-5 py-2.5 text-[12px] font-medium text-ink">
            WhatsApp us
          </a>
        </div>
      </header>

      <main>
        <section className="glow bg-emerald-deep text-paper">
          <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 pb-14 pt-8 sm:px-6 md:px-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16 lg:pb-20 lg:pt-12">
            <div className="min-w-0">
              <nav aria-label="Breadcrumb" className="rise text-[13px] text-paper/65">
                <Link to="/" className="link-line">Home</Link> <span aria-hidden>/</span> Services
              </nav>
              <h1 className="words-now mt-6 font-display text-[2.6rem] font-light leading-[0.98] tracking-[-0.03em] text-balance sm:text-6xl xl:text-7xl">
                <Words>{s.heading}</Words>
              </h1>
              <p className="rise rise-2 mt-6 max-w-xl text-base leading-relaxed text-paper/80 sm:text-lg">{s.intro}</p>
              <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
                <a href={ask} target="_blank" rel="noreferrer" className="shine rounded-full bg-gold px-7 py-4 text-sm font-medium text-ink">
                  Ask on WhatsApp
                </a>
                <a href={`${base}consultation/`} className="rounded-full border border-paper/35 px-7 py-4 text-sm hover:border-gold hover:text-gold">
                  Book a Consultation
                </a>
              </div>
            </div>
            <div>
              <Clip name={s.clip} eager focus="50% 20%" className="relative mx-auto h-72 w-full rounded-3xl lg:h-[520px]" />
              <p className="mt-3 text-center text-[11px] text-paper/60">AI-generated example, not a client.</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-24 md:px-8">
          <h2 className="font-display text-4xl font-light tracking-tight sm:text-5xl"><Words>What is included</Words></h2>
          <ul data-seq className="mt-8 flex flex-wrap gap-2.5 sm:gap-3">
            {s.i.map((x) => (
              <li key={x} className="rounded-full bg-mint px-5 py-3 text-sm sm:text-base">{x}</li>
            ))}
          </ul>
          <div className="mt-16 grid gap-10 sm:mt-24 lg:grid-cols-3 lg:gap-12">
            {s.sections.map((x, i) => (
              <div key={x.h} className="border-t border-ink/70 pt-6">
                <span className="font-mono text-xs text-gold-deep">0{i + 1}</span>
                <h2 className="mt-3 font-display text-2xl font-light leading-tight sm:text-3xl">{x.h}</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{x.p}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-card/60">
          <div className="mx-auto max-w-[900px] px-4 py-16 sm:px-6 sm:py-24">
            <h2 className="font-display text-4xl font-light tracking-tight sm:text-5xl"><Words>Common questions</Words></h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {s.faqs.map((f) => (
                <div key={f.q} className="py-6">
                  <h3 className="font-display text-xl font-light">{f.q}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 sm:py-24 md:px-8">
          <h2 className="font-display text-4xl font-light tracking-tight sm:text-5xl"><Words>Other services</Words></h2>
          <div data-seq className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {services.filter((x) => x !== s).map((x, i) => (
              <a key={x.slug} href={`${base}services/${x.slug}/`} style={stagger(i)} className="flex min-h-28 flex-col justify-between gap-4 rounded-2xl bg-emerald p-5 text-paper transition-colors hover:bg-emerald-deep">
                <span className="font-display text-xl font-light leading-tight">{x.t}</span>
                <span aria-hidden className="text-gold">→</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-4 py-10 text-[13px] text-ink-soft sm:px-6 md:px-8">
          <p>HealthBrand Studio, healthcare branding agency in Faisalabad, Pakistan.</p>
          <p>
            <a href={ask} target="_blank" rel="noreferrer" className="link-line">{CONSULTATION.whatsappDisplay}</a> ·{" "}
            <a href={`mailto:${CONSULTATION.email}`} className="link-line">{CONSULTATION.email}</a>
          </p>
          <p>We provide branding and communication services, not medical advice. We do not promise patients, appointments, leads, revenue or medical outcomes.</p>
        </div>
      </footer>
    </div>
  );
}
