import Head from "next/head";
import data from "../data/products-usage.json";

const SITE = "https://kushalsm.com";
const TITLE = "Products and usage · Kushal";
const DESCRIPTION = "Everything I am building, with real usage numbers as of 20 Dec 2026.";
const LINK = "underline underline-offset-4 text-[#525051] hover:text-[#DA95DE]";

function A({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
      {children}
    </a>
  );
}

function Card({ c, first }) {
  return (
    <article id={c.slug} className="h-full bg-[#DFD7CF] rounded-xl p-4 md:p-6 border border-[#DA95DE] flex flex-col">
      {c.wide ? (
        <img
          src={`/products-usage/${c.shot}.webp`}
          width={c.w}
          height={c.h}
          alt={`${c.name} on a Mac`}
          loading={first ? "eager" : "lazy"}
          decoding="async"
          className="block h-auto w-full rounded-[18px]"
        />
      ) : (
        <div className="mx-auto w-[80vw] max-w-full md:w-[360px] rounded-[48px] bg-[#1d1d1f] p-[6px] shadow-sm">
          <img
            src={`/products-usage/${c.shot}.webp`}
            width={c.w}
            height={c.h}
            alt={`${c.name} on a phone`}
            loading={first ? "eager" : "lazy"}
            decoding="async"
            className="block aspect-[393/852] h-auto w-full rounded-[42px] bg-white object-cover object-top"
          />
        </div>
      )}
      <h2 className="mt-6 font-[Sora] text-[1.4rem] font-bold text-[#525051]">{c.name}</h2>
      <p className="mt-1 text-[#525051] text-[1rem] leading-relaxed">{c.line}</p>
      <dl className="mt-auto pt-4 flex flex-wrap gap-x-6 gap-y-2">
        {c.tiles.map((t) => (
          <div key={t.label} className="flex flex-col-reverse">
            <dt className="text-[#525051] text-sm leading-snug">{t.label}</dt>
            <dd className="font-[Sora] text-[1.6rem] md:text-[2rem] font-bold leading-[120%] text-[#525051]">{t.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[1rem]">
        {c.links.map((l) => (
          <A key={l.href} href={l.href}>
            {l.label}
          </A>
        ))}
      </p>
    </article>
  );
}

export default function ProductsUsage() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE}/products-usage`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE}/products-usage`} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={`${SITE}/products-usage/nexus.webp`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE}/products-usage/nexus.webp`} />
      </Head>

      <div className="px-4 md:px-8 lg:px-16 xl:px-24 pb-8 text-[#525051]">
        <h1 className="font-[Sora] text-[1.8rem] md:text-[2.5rem] font-bold leading-[120%]">Products and usage</h1>
        <p className="mt-1 text-[1.1rem] text-[#9B9692]">As of {data.asOf}</p>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {data.cards.map((c, i) => (
            <Card key={c.slug} c={c} first={i === 0} />
          ))}
        </div>

        <section aria-labelledby="no-users" className="mt-12">
          <h2 id="no-users" className="font-[Sora] text-[1.4rem] font-bold">
            Built, no users yet
          </h2>
          <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {data.zero.map((z) => (
              <li key={z.slug} id={z.slug} className="bg-[#DFD7CF] rounded-xl p-6 border border-[#DA95DE] flex items-center gap-4">
                <img
                  src={`/products-usage/${z.shot}.webp`}
                  width={z.w}
                  height={z.h}
                  alt={`${z.name} screenshot`}
                  loading="lazy"
                  decoding="async"
                  className="h-[104px] w-[48px] flex-none rounded-[10px] border-2 border-[#1d1d1f] object-cover object-top"
                />
                <div className="min-w-0">
                  <h3 className="font-[Sora] text-lg font-bold">
                    <A href={z.href}>{z.name}</A>
                  </h3>
                  <p className="text-sm leading-relaxed">{z.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-12 flex flex-wrap gap-4 text-[1.1rem]">
          <A href="https://x.com/KushalSM5">X</A>
          <A href="https://www.instagram.com/kushalsokke/">Instagram</A>
          <A href="https://github.com/kiluazen">GitHub</A>
          <a href="/products" className={LINK}>
            Older work
          </a>
        </p>
      </div>
    </>
  );
}
