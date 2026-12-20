import Head from "next/head";
import data from "../data/products-usage.json";

const SITE = "https://kushalsm.com";
const TITLE = "Products and usage · Kushal";
const DESCRIPTION = "Everything I am building, with real usage numbers as of 20 Dec 2026.";
const ACCENT = "#8E3B94";

function Stat({ value, label, size = "md" }) {
  const big = size === "lg" ? "text-[2.1rem]" : "text-[1.9rem]";
  return (
    <div className="rounded-xl bg-[#F6F4F7] px-3 py-3">
      <div className={`font-[Sora] font-bold leading-none text-[#111] ${big}`}>{value}</div>
      <div className="mt-1.5 text-[0.8rem] leading-snug text-[#555]">{label}</div>
    </div>
  );
}

function A({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-4 decoration-1 hover:no-underline"
      style={{ color: ACCENT }}
    >
      {children}
    </a>
  );
}

function Card({ c, first }) {
  const cols = c.tiles.length === 1 ? "grid-cols-2" : c.tiles.length === 2 ? "grid-cols-2" : "grid-cols-3";
  return (
    <article id={c.slug} className="border-t border-[#ECE8EE] py-9 md:flex md:items-start md:gap-10">
      <div className={c.wide ? "md:w-[300px] md:flex-none" : "flex justify-center md:w-[230px] md:flex-none"}>
        <img
          src={`/products-usage/${c.shot}.webp`}
          width={c.w}
          height={c.h}
          alt={c.wide ? `${c.name} on a Mac` : `${c.name} on a phone`}
          loading={first ? "eager" : "lazy"}
          decoding="async"
          className={
            c.wide
              ? "block h-auto w-full rounded-2xl border border-[#ECE8EE]"
              : "block h-auto w-[220px] rounded-[30px] border-[7px] border-[#111] bg-white shadow-sm"
          }
        />
      </div>
      <div className="mt-5 min-w-0 md:mt-0 md:flex-1">
        <h2 className="font-[Sora] text-[1.6rem] font-bold text-[#111]">{c.name}</h2>
        <p className="mt-1 text-[1rem] leading-relaxed text-[#333]">{c.line}</p>
        <div className={`mt-4 grid gap-2 ${cols}`}>
          {c.tiles.map((t) => (
            <Stat key={t.label} value={t.value} label={t.label} />
          ))}
        </div>
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[0.95rem]">
          {c.links.map((l) => (
            <A key={l.href} href={l.href}>
              {l.label}
            </A>
          ))}
        </p>
      </div>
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
      <style jsx global>{`
        #__next > div {
          background: #ffffff;
        }
      `}</style>

      <div className="mx-auto max-w-[760px] px-4 pb-16 text-[#111]">
        <h1 className="font-[Sora] text-[2.1rem] font-bold leading-tight md:text-[2.6rem]">Products and usage</h1>
        <p className="mt-1 text-[0.95rem] text-[#666]">As of {data.asOf}</p>

        <div className="mt-8">
          {data.cards.map((c, i) => (
            <Card key={c.slug} c={c} first={i === 0} />
          ))}
        </div>

        <section aria-labelledby="no-users" className="border-t border-[#ECE8EE] pt-9">
          <h2 id="no-users" className="font-[Sora] text-[1.35rem] font-bold">
            Built, no users yet
          </h2>
          <ul className="mt-5 space-y-5">
            {data.zero.map((z) => (
              <li key={z.slug} id={z.slug} className="flex items-center gap-4">
                <img
                  src={`/products-usage/${z.shot}.webp`}
                  width={z.w}
                  height={z.h}
                  alt={`${z.name} screenshot`}
                  loading="lazy"
                  decoding="async"
                  className="h-[88px] w-[60px] flex-none rounded-lg border border-[#ECE8EE] object-cover object-top"
                />
                <div className="min-w-0">
                  <h3 className="font-[Sora] text-[1.05rem] font-bold">
                    <A href={z.href}>{z.name}</A>
                  </h3>
                  <p className="text-[0.95rem] leading-snug text-[#333]">{z.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-12 border-t border-[#ECE8EE] pt-6 text-[0.95rem]">
          <A href="https://x.com/KushalSM5">X</A>
          {" · "}
          <A href="https://www.instagram.com/kushalsokke/">Instagram</A>
          {" · "}
          <A href="https://github.com/kiluazen">GitHub</A>
          {" · "}
          <a href="/products" className="underline underline-offset-4" style={{ color: ACCENT }}>
            Older work
          </a>
        </p>
      </div>
    </>
  );
}
