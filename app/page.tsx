import Image from "next/image";
import Link from "next/link";
import { Mark, Wordmark } from "@/components/brand";
import { DrawnBridge } from "@/components/bridge";
import { SiteMotion } from "@/components/site-motion";
import { StepArt } from "@/components/step-art";
import { SystemMap } from "@/components/system-map";
import { education, languages, skills } from "@/content/background";
import { career, highlights } from "@/content/career";
import { caseStudy, categories } from "@/content/portfolio";
import { products } from "@/content/products";
import { person, site } from "@/content/site";

const nav = [
  ["Expertise", "#strategy"],
  ["About", "#about"],
  ["Portfolio", "#portfolio"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

const expertise = [
  {
    id: "strategy",
    name: "Strategy",
    lead: "Work out what the business needs before deciding what to build.",
    items: ["Business analysis", "Requirements gathering", "IT consultation", "Workflow and process improvement", "Digital transformation support"],
  },
  {
    id: "technology",
    name: "Technology",
    lead: "Choose, build and connect the systems that meet the need.",
    items: ["System development", "API integration", "AI integration and automation", "Infrastructure", "DevOps and CI/CD"],
  },
  {
    id: "execution",
    name: "Execution",
    lead: "Get it delivered, adopted and running day to day.",
    items: ["IT management and operations", "Project management", "Stakeholder coordination", "Acceptance testing", "Training and documentation"],
  },
];

const steps = [
  ["Understand", "Start with the business problem, the people affected and how the work is done today."],
  ["Define", "Put the requirements in writing, so everyone agrees on the scope before development starts."],
  ["Deliver", "Coordinate the team and stakeholders, track the work openly and keep priorities clear."],
  ["Verify", "Test with the people who will use the system, and fix what they find."],
  ["Hand over", "Train users, document the system and stay available for support."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: `${site.url}/`, name: "mustari.my", alternateName: person.name, inLanguage: "en" },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#page`,
      url: `${site.url}/`,
      name: `${person.name}, ${person.positioning}`,
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: person.name,
      url: `${site.url}/`,
      ...(site.portrait ? { image: `${site.url}${site.portrait}` } : {}),
      jobTitle: career[0].title,
      worksFor: { "@type": "Organization", name: career[0].company },
      description: person.description,
      alumniOf: { "@type": "CollegeOrUniversity", name: education[0].school },
      knowsAbout: expertise.flatMap((e) => e.items),
      ...(site.linkedin ? { sameAs: [site.linkedin] } : {}),
    },
  ],
};

const [sahut, ...others] = products;

const mail = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SiteMotion />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>

      <header data-header className="site-header">
        <div className="wrap flex items-center justify-between gap-x-6 py-2 md:py-3">
          <a href="#main" className="flex min-h-11 items-center gap-3 text-xl font-semibold tracking-tight [font-stretch:114%] md:text-2xl">
            <Mark className="w-10 md:w-12" />
            <span><Wordmark /></span>
          </a>
          <nav aria-label="Main">
            <ul className="flex gap-x-6 text-mist max-md:hidden lg:gap-x-8">
              {nav.map(([label, href]) => (
                <li key={href}><a className="flex min-h-11 items-center hover:text-white" href={href}>{label}</a></li>
              ))}
            </ul>
            <details data-menu className="menu md:hidden">
              <summary>Menu</summary>
              <ul>
                {nav.map(([label, href]) => (
                  <li key={href}><a href={href}>{label}</a></li>
                ))}
              </ul>
            </details>
          </nav>
        </div>
        <div className="page-line" aria-hidden="true" />
      </header>

      <div className="stage" aria-hidden="true">
        <DrawnBridge />
        <canvas data-scene />
      </div>

      <main id="main" className="relative z-[1]">
        <div data-crossing className="relative">
          <div>
            <section data-stage className="stop stop-left pt-20 lg:pt-28">
              <div className="wrap mid">
                <h1 className="opening max-w-[17ch]">{person.tagline}</h1>
                <p className="mt-6 max-w-[42ch] text-lg text-mist md:mt-9 md:text-xl md:leading-relaxed">
                  I’m {person.name}, an IT and digital solutions leader. I turn business challenges into digital
                  solutions.
                </p>
                <div className="mid-row mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <a href="#contact" className="bg-white px-6 py-3 font-semibold text-navy hover:bg-blue">Get in touch</a>
                  <a href="#strategy" className="text-link">Cross the bridge</a>
                </div>
              </div>
            </section>
            {expertise.map((e, i) => (
              <section key={e.id} id={e.id} data-stage className={`stop ${i % 2 ? "stop-right" : "stop-left"}`}>
                <div className="wrap mid-row flex">
                  <div className={`mid max-w-[30rem] max-md:w-full ${i % 2 ? "md:ml-auto" : ""}`}>
                    <h2 className="!text-[clamp(2.4rem,6vw,5rem)]">{e.name}</h2>
                    <p className="mt-4 text-lg md:text-xl">{e.lead}</p>
                    <ul className="stage-list mt-5 text-mist md:mt-6 md:text-lg">
                      {e.items.map((item) => <li key={item} className="border-t border-white/20 py-[clamp(0.3rem,1.05svh,0.65rem)]">{item}</li>)}
                    </ul>
                  </div>
                </div>
              </section>
            ))}
            <section id="about" data-stage className="about">
              <div className="wrap grid lg:min-h-[100svh] lg:grid-cols-[1fr_1fr] lg:gap-12">
                {site.portrait && (
                  <div data-portrait className="portrait" style={{ "--cut": `url(${site.portrait})` } as React.CSSProperties}>
                    <div className="portrait-figure">
                      <Mark className="portrait-mark" />
                      <div className="portrait-cut">
                      <Image src={site.portrait} alt={`Portrait of ${person.name}`} width={960} height={1419} />
                      <span className="portrait-light" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                )}
                <div className="relative self-center pb-20 lg:pb-[clamp(2.5rem,8svh,7rem)] lg:pt-[calc(4.5rem+clamp(1rem,5svh,4rem))]">
                  <div className="mid"><h2 data-light className="lg:!text-[min(4vw,7.6svh,3.6rem)]">I started in code and moved into leading teams.</h2></div>
                  <div className="mt-[clamp(1rem,3.4svh,2rem)] max-w-[56ch] space-y-[clamp(0.7rem,2svh,1.25rem)] text-lg text-mist lg:text-[clamp(1rem,2.4svh,1.125rem)]">
                    <p>
                      I began as a software developer in 2019, building e-commerce and payment systems. Since then I
                      have managed an IT team, held Head of Department roles in two areas and worked as a senior IT
                      consultant.
                    </p>
                    <p>
                      Today I am a Senior IT Executive at EMZI Holding, where my role covers IT operations, business
                      analysis, project management, infrastructure and AI integration.
                    </p>
                    <p className="text-white">
                      That mix is what I bring: I can discuss priorities with management, write the requirements, and
                      work through the technical detail with developers.
                    </p>
                    <dl className="highlights">
                      {highlights.map((h) => (
                        <div key={h.label}>
                          <dt>{h.label}</dt>
                          <dd>{h.value}</dd>
                        </div>
                      ))}
                    </dl>
                    {site.resume && <p className="mid"><a className="text-link text-white" href={site.resume} download>Download my resume (PDF)</a></p>}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <section id="portfolio" className="overflow-x-clip bg-navy"><div className="wrap band">
          <div className="mid grid gap-6 lg:grid-cols-[7fr_5fr] lg:gap-20">
            <h2 data-light>Involved in more than 20 business systems and digital platforms</h2>
            <div className="space-y-4 text-mist">
              <p>
                At EMZI Holding, I have been involved in leading, managing and improving systems across the
                organisation. The figure is approximate. My role differs from one system to the next, and has included
                leading, managing, enhancing and building.
              </p>
              <p>They are grouped by type here, because the systems themselves are confidential.</p>
            </div>
          </div>
          <div className="wheel-area mt-6 grid lg:mt-20 lg:grid-cols-[7fr_5fr] lg:gap-20">
            <div className="wheel"><SystemMap /></div>
            <ul className="wheel-list">
              {categories.map(({ name, summary, contributions }) => (
                <li key={name} data-system className="system mid py-6">
                  <h3 className="!text-xl md:!text-2xl">{name}</h3>
                  <p className="mt-1.5 text-mist">{summary}</p>
                  {contributions.length > 0 && <p className="mt-3 text-base">My role: {contributions.join(", ")}</p>}
                </li>
              ))}
            </ul>
          </div>
          <article className="mt-20 lg:mt-32">
            <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-20">
              <div className="mid">
                <h2 data-light className="!text-[clamp(1.6rem,1.2rem+1.8vw,2.75rem)]">{caseStudy.title}</h2>
                <p className="mt-4 text-mist">{caseStudy.meta}</p>
              </div>
              <figure>
                <figcaption className="text-base text-mist">The kind of question it can answer</figcaption>
                <blockquote className="ask">{caseStudy.question}</blockquote>
              </figure>
            </div>
            <div data-track className="mt-12">
              <div className="step-line" aria-hidden="true"><div className="step-fill" /></div>
              <div className="mt-8 grid gap-8 lg:grid-cols-3 lg:gap-12">
                {caseStudy.parts.map((p) => (
                  <div key={p.name}>
                    <h3 className="!text-xl">{p.name}</h3>
                    <p className="mt-2 text-mist">{p.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
          <div id="products" className="mid mt-20 scroll-mt-10 lg:mt-32">
            <h2 data-light>Products of my own</h2>
            <p className="mt-5 max-w-[52ch] text-mist">These I designed and built myself, so I can show them. Open one to see inside.</p>
          </div>
          <article id="sahut" className="mt-12 grid scroll-mt-10 gap-12 lg:mt-16 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-20">
            <Link href="/sahut" className="shots" aria-label="See Sahut in detail">
              <Image src="/work/sahut-inbox.webp" alt="" width={1920} height={1200} />
              <Image src="/work/sahut-live-phone.webp" alt="" width={780} height={1600} />
            </Link>
            <div className="mid">
              <h3 className="!text-3xl !leading-tight [font-stretch:114%] md:!text-4xl"><Link href="/sahut">{sahut.name}</Link></h3>
              <p className="mt-3 text-lg md:text-xl">{sahut.lead}</p>
              <p className="mt-5 max-w-[52ch] text-mist">{sahut.problem}</p>
              <div className="mid-row mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link className="bg-white px-6 py-3 font-semibold text-navy hover:bg-blue" href="/sahut">See Sahut in detail</Link>
                {sahut.demo && <a className="text-link" href={sahut.demo}>Try the demo</a>}
              </div>
            </div>
          </article>
          <ul className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:mt-24 lg:gap-x-14 lg:gap-y-20">
            {others.map((p) => (
              <li key={p.slug} id={p.slug} className="scroll-mt-10">
                <Link href={`/${p.slug}`} className="work">
                  <span className="work-shot"><Image src={`/work/${p.cover}.webp`} alt="" width={1600} height={1000} /></span>
                  <h3 className="mt-5 !text-2xl [font-stretch:114%]">{p.name}</h3>
                  <p className="mt-1.5 text-mist">{p.lead}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div></section>

        <section id="experience" className="on-paper bg-paper text-navy">
          <div className="wrap band">
            <h2>Experience</h2>
            <div className="lg:grid lg:grid-cols-[4fr_8fr] lg:gap-16">
            <div className="max-lg:hidden" aria-hidden="true">
              <div data-years className="years sticky top-[calc(50vh-6rem)]">
                <div className="years-reel">{career.map((r) => <span key={r.company + r.period}>{r.period.match(/\d{4}/)?.[0]}</span>)}</div>
              </div>
            </div>
            <ol data-track data-career className="relative mt-12">
              <li aria-hidden="true" className="absolute bottom-0 left-[0.4375rem] top-3 w-1 list-none bg-navy/15">
                <span className="rail inset-0" style={{ transform: "scaleY(var(--p, 1))" }} />
              </li>
              {career.map((r) => (
                <li key={r.company + r.period} data-stop className="role relative pb-14 pl-10 md:pl-14">
                  <span aria-hidden="true" className="bead absolute left-0 top-[0.35rem] size-[1.125rem]" />
                  <p className="font-semibold">{r.period}</p>
                  <div>
                    <h3 className="mt-1 !text-2xl !leading-tight md:!text-3xl">{r.title}</h3>
                    {r.area && <p className="mt-1">{r.area}</p>}
                    <p className="text-ink-soft">{r.company}</p>
                  </div>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-base marker:text-ink-soft">
                    {r.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
            </div>
            <div className="mt-10 grid gap-14 lg:grid-cols-[7fr_4fr] lg:gap-20">
              <div>
                <h2 className="!text-3xl">Technical skills</h2>
                <dl className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                  {skills.map((s) => (
                    <div key={s.name}>
                      <dt className="font-semibold">{s.name}</dt>
                      <dd className="mt-1 text-base text-ink-soft">{s.items}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h2 className="!text-3xl">Education</h2>
                <ul className="mt-7 space-y-6">
                  {education.map((e) => (
                    <li key={e.school}>
                      <p className="font-semibold">{e.school}</p>
                      {e.degree && <p>{e.degree}</p>}
                      <p className="text-base text-ink-soft">{e.period}</p>
                    </li>
                  ))}
                </ul>
                <h2 className="mt-12 !text-3xl">Languages</h2>
                <p className="mt-5">{languages.join(", ")}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="drift-band" aria-hidden="true">
          {[skills.slice(0, 2), skills.slice(3, 5)].map((pair) => ({ name: pair[0].name, items: pair.map((s) => s.items).join(", ") })).map((s, row) => (
            <p key={s.name} data-drift className={`drift ${row ? "drift-back" : ""}`}>
              {[...s.items.split(", "), ...s.items.split(", ")].map((x, i) => <span key={i}>{x}</span>)}
            </p>
          ))}
        </div>

        <section id="approach" className="bg-navy"><div className="wrap band">
          <div className="mid"><h2 data-light>How I work, from first question to handover</h2></div>
          <div data-track className="mt-12">
            <div className="step-line max-lg:hidden" aria-hidden="true"><div className="step-fill" /></div>
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
              {steps.map(([name, text], i) => (
                <li key={name} data-step className="step mid sm:max-lg:last:col-span-2" style={{ "--i": i } as React.CSSProperties}>
                  <StepArt step={i} />
                  <h3 className="mt-5 !text-xl">{i + 1}. {name}</h3>
                  <p className="mt-2 text-base text-mist">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div></section>

        <div data-finale className="finale">
        <section id="contact">
          <div className="wrap band mid">
            <h2 data-light className="!text-[clamp(2.2rem,5.6vw,5rem)]">Tell me what you’re working on.</h2>
            <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
              <div>
                <h3 className="text-2xl">Hiring</h3>
                <p className="mt-3 max-w-[48ch] text-mist max-md:mx-auto">
                  My background fits IT management, head of IT, IT project management, IT consulting and business
                  analysis roles.
                </p>
                <p className="mt-3"><a className="text-link" href={mail("A role to discuss")}>Email me about a role</a></p>
              </div>
              <div>
                <h3 className="text-2xl">Projects and consulting</h3>
                <p className="mt-3 max-w-[48ch] text-mist max-md:mx-auto">
                  I can help with IT consultation, system development, API integration, automation, infrastructure and
                  digital transformation.
                </p>
                <p className="mt-3"><a className="text-link" href={mail("A project to discuss")}>Email me about a project</a></p>
              </div>
            </div>
            <ul className="mid-row mt-12 flex flex-wrap gap-x-8 border-t border-steel pt-6">
              <li><a className="tap hover:text-blue" href={`mailto:${site.email}`}>{site.email}</a></li>
              {site.linkedin && <li><a className="tap hover:text-blue" href={site.linkedin}>LinkedIn</a></li>}
              {site.whatsapp && <li><a className="tap hover:text-blue" href={site.whatsapp}>WhatsApp</a></li>}
            </ul>
          </div>
        </section>
      <footer className="mid overflow-hidden">
        <p className="wrap giant" aria-hidden="true"><Wordmark /></p>
        <div className="deck-line mt-[1.5vw]" aria-hidden="true" />
        <p className="wrap py-8 text-base text-mist">© {new Date().getFullYear()} {person.name}</p>
      </footer>
        </div>
      </main>
    </>
  );
}
