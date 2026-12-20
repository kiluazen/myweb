import Head from "next/head";
import data from "../data/products-usage.json";

const SITE = "https://kushalsm.com";
const TITLE = "Products and usage · Kushal";
const DESCRIPTION =
  "Every product I am building, with real usage numbers as of 20 Dec 2026. My own and test accounts are left out.";

const ACCENT = "#8E3B94";

function Stat({ value, label, big }) {
  return (
    <div className="rounded-lg border border-[#E7E3EA] px-3 py-2.5">
      <div className={`font-[Sora] font-bold text-[#111] leading-none ${big ? "text-[1.6rem]" : "text-[1.35rem]"}`}>
        {value}
      </div>
      <div className="mt-1 text-[0.8rem] leading-snug text-[#555]">{label}</div>
    </div>
  );
}

function Links({ links }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[0.92rem]">
      {links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 decoration-1 hover:no-underline"
            style={{ color: ACCENT }}
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Card({ c, priority }) {
  return (
    <article id={c.slug} className="border-t border-[#E7E3EA] py-8 md:flex md:gap-8">
      <figure className="md:w-[240px] md:flex-none">
        <div className="overflow-hidden rounded-2xl border border-[#E7E3EA] bg-[#F7F7F8]">
          <img
            src={`/products-usage/${c.shot}.webp`}
            alt={`${c.name}, ${c.shotCaption === "In ChatGPT" ? "as it looks inside ChatGPT on a phone" : "its website on a phone"}`}
            width="600"
            height="1000"
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="block w-full h-[420px] md:h-[440px] object-cover object-top"
          />
        </div>
        <figcaption className="mt-1.5 text-[0.75rem] text-[#777]">{c.shotCaption}</figcaption>
      </figure>
      <div className="mt-4 md:mt-0 md:flex-1 min-w-0">
        <h2 className="font-[Sora] text-[1.5rem] font-bold text-[#111]">{c.name}</h2>
        <p className="mt-0.5 text-[0.8rem] font-medium" style={{ color: ACCENT }}>
          {c.status}
        </p>
        <p className="mt-2 text-[1rem] leading-relaxed text-[#222]">{c.line}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {c.tiles.map((t) => (
            <Stat key={t.label} value={t.value} label={t.label} />
          ))}
        </div>
        <ul className="mt-3 space-y-1 text-[0.9rem] leading-relaxed text-[#333]">
          {c.more.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <Links links={c.links} />
        <p className="mt-3 text-[0.75rem] text-[#777]">
          As of {data.asOf}. Source: {c.source}.
        </p>
      </div>
    </article>
  );
}

export default function ProductsUsage() {
  const s = data.summary;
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

      <div className="mx-auto max-w-[820px] px-4 pb-16 text-[#111]">
        <h1 className="font-[Sora] text-[2rem] md:text-[2.6rem] font-bold leading-tight">Products and usage</h1>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-[#222]">
          Everything I am building, with the real numbers as of {data.asOf}. Weak numbers included. My own, test
          and reviewer accounts are left out.
        </p>

        <section aria-label="Across all products" className="mt-6">
          <div className="grid grid-cols-3 gap-2">
            <Stat big value={s.accounts} label="accounts" />
            <Stat big value={s.active7} label="active in the last 7 days" />
            <Stat big value={s.new7} label="new in the last 7 days" />
          </div>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-[#333]">
            Summed across the {s.products} products where people sign in (one person on two products counts twice).
            Paying: {s.paying} person, {s.revenue} so far. Not added in: Anatomy has no sign-in ({s.anatomyBrowsers}{" "}
            anonymous browsers, {s.anatomyActive7} active this week), rue has no accounts ({s.rueContacts} people have
            texted it) and Chrome Relay has {s.relayUsers} Chrome Web Store users.
          </p>
        </section>

        <div className="mt-8">
          {data.cards.map((c, i) => (
            <Card key={c.slug} c={c} priority={i === 0} />
          ))}
        </div>

        <section aria-labelledby="no-users" className="border-t border-[#E7E3EA] pt-8">
          <h2 id="no-users" className="font-[Sora] text-[1.3rem] font-bold">
            Built, no outside users yet
          </h2>
          <p className="mt-1 text-[0.9rem] text-[#555]">0 accounts, 0 active, 0 new as of {data.asOf}.</p>
          <ul className="mt-4 space-y-5">
            {data.zero.map((z) => (
              <li key={z.slug} id={z.slug} className="flex gap-4">
                <img
                  src={`/products-usage/${z.shot}.webp`}
                  alt={`${z.name} website on a phone`}
                  width="600"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                  className="h-[96px] w-[64px] flex-none rounded-lg border border-[#E7E3EA] object-cover object-top"
                />
                <div className="min-w-0">
                  <h3 className="font-[Sora] font-bold text-[1.05rem]">
                    <a
                      href={z.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 decoration-1 hover:no-underline"
                      style={{ color: ACCENT }}
                    >
                      {z.name}
                    </a>
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-[#222]">{z.line}</p>
                  <p className="text-[0.85rem] leading-relaxed text-[#555]">{z.status}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 border-t border-[#E7E3EA] pt-6 text-[0.85rem] leading-relaxed text-[#555]">
          <p>
            How these are counted: active means someone did the real thing in the product (logged a meal, started a
            call, played a puzzle, opened a 3D view), not just signed in. Numbers come from a read of each product's own
            data on {data.asOf}, with my own, test and reviewer accounts removed. The exceptions: Anatomy has no sign-in,
            so a few of my signed-out tests may be counted; Chrome Relay's user count is Google's and includes my own
            installs, and its npm downloads run to 19 Dec; Instagram counts were read from the profiles on 20 Dec.
            Older and past work is on the{" "}
            <a href="/products" className="underline underline-offset-4" style={{ color: ACCENT }}>
              products page
            </a>
            .
          </p>
          <p className="mt-2">
            Me:{" "}
            <a href="https://x.com/KushalSM5" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4" style={{ color: ACCENT }}>
              X @KushalSM5
            </a>
            {" · "}
            <a href="https://www.instagram.com/kushalsokke/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4" style={{ color: ACCENT }}>
              Instagram @kushalsokke
            </a>
            {" · "}
            <a href="https://github.com/kiluazen" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4" style={{ color: ACCENT }}>
              GitHub
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
