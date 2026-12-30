import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mark, Wordmark } from "@/components/brand";
import { DemoVideo } from "@/components/demo-video";
import { Device } from "@/components/device";
import { products, type Product, type Screen } from "@/content/products";
import { person, site } from "@/content/site";

const find = (slug: string) => products.find((p) => p.slug === slug)!;

export function productMetadata(slug: string): Metadata {
  const p = find(slug);
  const title = `${p.name}, by ${person.name}`;
  const images = [{ url: `/work/${p.slug}-share.jpg`, width: 1200, height: 630, alt: `${p.name} on screen` }];
  return {
    title: `${p.name} | mustari.my`,
    description: `${p.lead} ${p.problem}`,
    alternates: { canonical: `/${p.slug}` },
    openGraph: { type: "website", url: `/${p.slug}`, siteName: "mustari.my", title, description: p.lead, locale: "en_MY", images },
    twitter: { card: "summary_large_image", title, description: p.lead, images },
  };
}

function Shot({ slug, s, first }: { slug: string; s: Screen; first: boolean }) {
  const [width, height] = s.size ?? [1920, 1200];
  const loading = first ? "eager" : "lazy";
  if (s.only === "wide") return <div className="screen"><Device kind={s.tv ? "tv" : "tablet"}><Image src={`/work/${slug}-${s.id}.webp`} alt={s.alt} width={width} height={height} loading={loading} /></Device></div>;
  const phone = <Image src={`/work/${slug}-${s.id}-phone.webp`} alt={s.alt} width={780} height={1600} loading={loading} />;
  if (s.only === "phone") return <div className="screen screen-phone"><Device kind="phone">{phone}</Device></div>;
  return (
    <div className="screen">
      <Device kind="tablet" className="device-swap">
        <picture>
          <source media="(min-width: 48rem)" srcSet={`/work/${slug}-${s.id}.webp`} width={width} height={height} />
          {phone}
        </picture>
      </Device>
    </div>
  );
}

function Screens({ p }: { p: Product }) {
  // Apps made for a phone stand side by side; the rest get a row each.
  const phones = p.screens.every((s) => s.only === "phone");
  return (
    <div className={`wrap pb-24 lg:pb-36 ${phones ? "grid gap-x-10 gap-y-20 md:grid-cols-3 lg:gap-x-16" : "space-y-20 md:space-y-28 lg:space-y-36"}`}>
      {p.screens.map((s, i) => (
        <section key={s.id} className={phones ? "flex flex-col gap-8" : "grid gap-8 lg:grid-cols-[4fr_9fr] lg:items-center lg:gap-14"}>
          <div className={`mid ${phones ? "md:min-h-52 lg:min-h-44" : ""}`}>
            <h2 className={phones ? "!text-[clamp(1.5rem,1.2rem+0.8vw,2rem)]" : "!text-[clamp(1.6rem,1.2rem+1.5vw,2.5rem)]"}>{s.name}</h2>
            <p className="mt-4 max-w-[48ch] text-mist">{s.text}</p>
          </div>
          <Shot slug={p.slug} s={s} first={i === 0} />
        </section>
      ))}
      <p className="mid text-base text-mist md:col-span-full">The names and figures in these pictures are made up.</p>
    </div>
  );
}

export function ProductPage({ slug }: { slug: string }) {
  const p = find(slug);
  const next = products[(products.indexOf(p) + 1) % products.length];
  const openSource = Boolean(p.code) && !p.proprietary;
  return (
    <>
      <header className="site-header solid">
        <div className="wrap flex items-center justify-between gap-x-4 py-2 md:py-3">
          <Link href="/" aria-label="mustari.my, home" className="flex min-h-11 items-center gap-3 text-xl font-semibold tracking-tight [font-stretch:114%] md:text-2xl">
            <Mark className="w-10 md:w-12" />
            <span className="max-[22rem]:hidden"><Wordmark /></span>
          </Link>
          <Link href={`/#${p.slug}`} className="tap text-mist hover:text-white">Back to portfolio</Link>
        </div>
      </header>

      <main id="main">
        <div className="wrap pb-16 pt-32 lg:pb-24 lg:pt-44">
          <div className="mid grid gap-6 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-20">
            <div>
              <h1>{p.name}</h1>
              <p className="mt-5 max-w-[24ch] text-2xl font-medium leading-snug md:text-3xl md:leading-snug max-md:mx-auto">{p.lead}</p>
            </div>
            <div className="text-mist">
              <p className="max-w-[52ch] max-md:mx-auto">{p.problem}</p>
              {p.meaning && <p className="mt-4">{p.meaning}</p>}
              {p.background && <p className="mt-4 max-w-[52ch] text-white max-md:mx-auto">{p.background}</p>}
              {p.demo && <p className="mt-6"><a className="inline-flex min-h-12 items-center bg-white px-6 font-semibold text-navy hover:bg-blue" href={p.demo}>Try the demo</a></p>}
            </div>
          </div>
        </div>

        {p.video && (
          <div className="wrap demo pb-24 lg:pb-36">
            <Device kind="laptop"><DemoVideo file={`${p.slug}-demo`} label={`${p.video}, on a laptop`} /></Device>
            <Device kind="phone"><DemoVideo file={`${p.slug}-demo-phone`} label={`${p.video}, on a phone`} /></Device>
          </div>
        )}

        <Screens p={p} />

        <section className="on-paper bg-paper text-navy">
          <div className="wrap band">
            <h2>Good to know</h2>
            <dl className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-2">
              {p.facts.map(([name, text]) => (
                <div key={name}>
                  <dt className="font-semibold">{name}</dt>
                  <dd className="mt-1 max-w-[44ch] text-ink-soft">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="wrap band mid">
          <h2>{openSource ? `${p.name} is open source.` : "Want this for your business?"}</h2>
          <p className="mt-5 max-w-[48ch] text-lg text-mist">
            {openSource ? "The code and the steps to run it are on GitHub. For help setting it up, or a change to fit your work, write to me." : "Tell me how your team works today, and I will tell you whether it fits."}{p.code && p.proprietary && " You can also read the code on GitHub."}
          </p>
          <div className="mid-row mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            {openSource && <a href={p.code} className="bg-white px-6 py-3 font-semibold text-navy hover:bg-blue">See it on GitHub</a>}
            <a href={`mailto:${site.email}?subject=${encodeURIComponent(p.name)}`} className={openSource ? "text-link" : "bg-white px-6 py-3 font-semibold text-navy hover:bg-blue"}>Email me about {p.name}</a>
            {p.code && !openSource && <a className="text-link" href={p.code}>See it on GitHub</a>}
            {site.whatsapp && <a className="text-link" href={site.whatsapp}>WhatsApp</a>}
          </div>
        </section>

        <Link href={`/${next.slug}`} className="work block border-t border-steel">
          <span className="wrap mid block py-10 md:py-14">
            <span className="block text-mist">Next</span>
            <span className="mt-1 block text-3xl font-semibold tracking-tight [font-stretch:114%] md:text-5xl">{next.name}</span>
          </span>
        </Link>
        <footer className="wrap mid border-t border-steel py-8 text-base text-mist">
          <p>© {new Date().getFullYear()} {person.name}</p>
        </footer>
      </main>
    </>
  );
}
