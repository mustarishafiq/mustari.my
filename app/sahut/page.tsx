import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mark, Wordmark } from "@/components/brand";
import { product } from "@/content/portfolio";
import { person, site } from "@/content/site";

const title = `${product.name}, by ${person.name}`;

export const metadata: Metadata = {
  title: `${product.name} | mustari.my`,
  description: product.text[0],
  alternates: { canonical: "/sahut" },
  openGraph: { type: "website", url: "/sahut", siteName: "mustari.my", title, description: product.lead, locale: "en_MY" },
  twitter: { card: "summary_large_image", title, description: product.lead },
};

export default function Sahut() {
  return (
    <>
      <header className="site-header solid">
        <div className="wrap flex items-center justify-between gap-x-4 py-2 md:py-3">
          <Link href="/" aria-label="mustari.my, home" className="flex min-h-11 items-center gap-3 text-xl font-semibold tracking-tight [font-stretch:114%] md:text-2xl">
            <Mark className="w-10 md:w-12" />
            <span className="max-[22rem]:hidden"><Wordmark /></span>
          </Link>
          <Link href="/#sahut" className="tap text-mist hover:text-white">Back to portfolio</Link>
        </div>
      </header>

      <main id="main">
        <div className="wrap pb-16 pt-32 lg:pb-24 lg:pt-44">
          <div className="mid grid gap-6 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-20">
            <div>
              <h1>{product.name}</h1>
              <p className="mt-5 max-w-[24ch] text-2xl font-medium leading-snug md:text-3xl md:leading-snug max-md:mx-auto">{product.lead}</p>
            </div>
            <div className="text-mist">
              <p className="max-w-[52ch] max-md:mx-auto">{product.text[0]}</p>
              <p className="mt-4">{product.meaning}</p>
              {site.sahutDemo && <p className="mt-6"><a className="inline-flex min-h-12 items-center bg-white px-6 font-semibold text-navy hover:bg-blue" href={site.sahutDemo}>Try the demo</a></p>}
            </div>
          </div>
        </div>

        <div className="wrap space-y-20 pb-24 md:space-y-28 lg:space-y-36 lg:pb-36">
          {product.screens.map((s, i) => (
            <section key={s.id} className="grid gap-8 lg:grid-cols-[4fr_9fr] lg:items-center lg:gap-14">
              <div className="mid">
                <h2 className="!text-[clamp(1.6rem,1.2rem+1.5vw,2.5rem)]">{s.name}</h2>
                <p className="mt-4 max-w-[48ch] text-mist">{s.text}</p>
              </div>
              <picture className="screen">
                <source media="(min-width: 48rem)" srcSet={`/work/sahut-${s.id}.webp`} width={1920} height={1200} />
                <Image src={`/work/sahut-${s.id}-phone.webp`} alt={s.alt} width={780} height={1600} loading={i ? "lazy" : "eager"} />
              </picture>
            </section>
          ))}
          <p className="mid text-base text-mist">The shop and the customers in these pictures are made up.</p>
        </div>

        <section className="on-paper bg-paper text-navy">
          <div className="wrap band">
            <h2>What it is made of</h2>
            <dl className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-2">
              {product.facts.map(([name, text]) => (
                <div key={name}>
                  <dt className="font-semibold">{name}</dt>
                  <dd className="mt-1 max-w-[44ch] text-ink-soft">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="wrap band mid">
          <h2>Want this for your business?</h2>
          <p className="mt-5 max-w-[48ch] text-lg text-mist">Tell me how many numbers and people you have, and how you answer customers today.</p>
          <div className="mid-row mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={`mailto:${site.email}?subject=Sahut`} className="bg-white px-6 py-3 font-semibold text-navy hover:bg-blue">Email me about Sahut</a>
            {site.whatsapp && <a className="text-link" href={site.whatsapp}>WhatsApp</a>}
          </div>
        </section>
        <footer className="wrap mid border-t border-steel py-8 text-base text-mist">
          <p>© {new Date().getFullYear()} {person.name}</p>
        </footer>
      </main>
    </>
  );
}
