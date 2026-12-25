"use client";
import { useState, useEffect, useRef } from "react";
import {
  Phone,
  ArrowUpRight,
  ChevronsDown,
  LayoutGrid,
  Menu,
  X,
  Timer,
  CalendarCheck,
  HandCoins,
  ShieldCheck,
  MapPin,
  Plus,
  Check,
  ChevronRight,
  ZoomIn,
} from "lucide-react";
import {
  t,
  urls,
  routes,
  nav,
  services,
  photos,
  captions,
  extra,
  intros,
  trust,
  why,
  steps,
  areas,
  faq,
  reviews,
  phone,
  tel,
  wa,
  address,
} from "../content";
function Chat() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M12 1a11 11 0 0 0-9.6 16.36L1 23l5.8-1.45A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.9 16.55l-3.35.85.83-3.28A9 9 0 0 1 12 3Z"
      />
      <path d="M8 6.7c-.6 0-1.7 1.1-1.7 2.6 0 2.8 4.7 8.4 9 8.1 1.4-.1 2.4-1.5 2.3-2.5 0-.4-2.7-1.7-3-1.6l-1.4 1.5c-1.7-.6-3.3-2.2-4-3.6l1.2-1.6L9 6.7Z" />
    </svg>
  );
}
function Logo() {
  return (
    <a className="logo" href="/">
      <span>
        <i />
        <i />
        <i />
      </span>
      {t.brand}
    </a>
  );
}
function Actions({ mobile = false }) {
  return (
    <div className={mobile ? "actions dock" : "actions"}>
      <a className="btn" href={tel}>
        <Phone size={19} />
        {mobile ? t.short : t.call}
      </a>
      <a className="btn white" href={wa}>
        <Chat />
        {t.chat}
      </a>
    </div>
  );
}
function Heading({
  label,
  title,
  to,
  link,
}: {
  label: string;
  title: string;
  to?: string;
  link?: string;
}) {
  return (
    <div className="heading">
      <div>
        <small>{label}</small>
        <h2>{title}</h2>
      </div>
      {to && (
        <a className="link" href={to}>
          {link}
          <ArrowUpRight />
        </a>
      )}
    </div>
  );
}
export default function Site({ i }: { i: number }) {
  const [menu, toggle] = useState(false),
    [filter, select] = useState(0),
    [query, search] = useState(""),
    [district, choose] = useState(""),
    [pic, show] = useState(0),
    dialog = useRef<HTMLDialogElement>(null);
  const home = i === 0,
    s = services[i - 7],
    hero = home ? 0 : s ? i - 6 : [0, 5, 4, 2, 1, 6, 7][i];
  useEffect(() => {
    const obs = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          obs.unobserve(e.target);
        }
      }),
    );
    document
      .querySelectorAll("section,article,figure")
      .forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  const guide = extra.guides[i - 7];
  const items = guide ? [[guide[4], guide[5]], ...faq] : faq;
  const results =
    i === 5
      ? items.filter((pair) =>
          pair
            .join(" ")
            .toLocaleLowerCase("tr")
            .includes(query.trim().toLocaleLowerCase("tr")),
        )
      : items;
  const message = (text: string) =>
    wa.split("?")[0] + "?text=" + encodeURIComponent(text);

  const cover = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = cover.current;
    if (!home || !el) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const paint = () => {
      frame = 0;
      const height = el.offsetHeight;
      const y = Math.max(0, -el.getBoundingClientRect().top);
      const p = motion.matches ? 0 : Math.min(1, y / (height * 0.76));
      el.style.setProperty("--progress", String(p));
      el.style.setProperty("--offset", Math.round(p * height * 0.085) + "px");
      el.style.setProperty(
        "--lift",
        motion.matches ? "0px" : -Math.min(135, y * 2.6) + "px",
      );
      const copy =
        el.nextElementSibling?.querySelector<HTMLElement>(".statement");
      if (copy) {
        const amount = motion.matches
          ? 1
          : Math.min(
              1,
              Math.max(
                0,
                (innerHeight * 0.95 - copy.getBoundingClientRect().top) /
                  (innerHeight * 0.5),
              ),
            );
        copy.style.setProperty("--read", String(amount));
      }
    };
    const update = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    motion.addEventListener("change", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      motion.removeEventListener("change", update);
      cancelAnimationFrame(frame);
    };
  }, [home]);
  const workflow = (
    <section>
      <Heading label={t.process} title={t.steps} />
      <div className="grid">
        {(extra.stages[i - 7] || steps).map(([a, b], j) => (
          <article key={a}>
            <b>0{j + 1}</b>
            <h3>{a}</h3>
            <p>{b}</p>
          </article>
        ))}
      </div>
    </section>
  );
  const questions = (
    <section className="split">
      <Heading
        label={nav[5]}
        title={t.faq}
        to={i === 5 ? undefined : urls[5]}
        link={t.more}
      />
      <div>
        {i === 5 && (
          <input
            type="search"
            placeholder={extra.search}
            aria-label={extra.search}
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        )}
        {!results.length && <p>{extra.empty}</p>}
        {results.slice(0, home ? 4 : results.length).map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
  const regions = (
    <section>
      <Heading
        label={nav[3]}
        title={t.regions}
        to={i === 3 ? undefined : urls[3]}
        link={t.zones}
      />
      {i === 3 && (
        <div className="selector">
          <label>
            {extra.district}
            <select value={district} onChange={(e) => choose(e.target.value)}>
              <option value="">—</option>
              {areas.map(([a, b]) => (
                <optgroup key={a} label={a}>
                  {b.split(" · ").map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          {district && (
            <a
              className="link"
              href={message(extra.message + district + extra.ask)}
            >
              {district} {extra.route}
              <Chat />
            </a>
          )}
        </div>
      )}
      <div className="grid two">
        {areas.map(([a, b]) => (
          <article key={a}>
            <MapPin />
            <h3>{a}</h3>
            <p>{b}</p>
          </article>
        ))}
      </div>
      <a className="link" href={tel}>
        {t.check}
        <Phone size={18} />
      </a>
    </section>
  );
  const gallery = (
    <section>
      <Heading
        label={nav[4]}
        title={t.gallery}
        to={i === 4 ? undefined : urls[4]}
        link={t.see}
      />
      {i === 4 && (
        <div className="filters">
          {extra.categories.map((c, k) => (
            <button
              key={c}
              aria-pressed={filter === k}
              onClick={() => select(k)}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="grid three">
        {photos.slice(0, home ? 3 : 9).map((src, j) => (
          <figure hidden={!!filter && extra.groups[j] !== filter} key={src}>
            <button
              onClick={() => {
                show(j);
                dialog.current?.showModal();
              }}
            >
              <img src={src} loading="lazy" alt={captions[j]} />
              <ZoomIn />
            </button>
            {i === 4 && <figcaption>{captions[j]}</figcaption>}
          </figure>
        ))}
      </div>
      <dialog ref={dialog} onClick={() => dialog.current?.close()}>
        <button aria-label={t.dismiss} onClick={() => dialog.current?.close()}>
          <X />
        </button>
        <img src={photos[pic]} alt={captions[pic]} />
      </dialog>
    </section>
  );
  return (
    <>
      <div ref={cover} className={"hero " + (home ? "home" : "")}>
        <img
          key={hero}
          className="bg"
          src={photos[hero]}
          alt={captions[hero]}
          fetchPriority="high"
        />
        <header>
          <Logo />
          <nav className={menu ? "open" : ""}>
            {nav.map((n, j) => (
              <a
                key={n}
                aria-current={(s ? 1 : i) === j ? "page" : undefined}
                href={urls[j]}
              >
                {n}
              </a>
            ))}
          </nav>
          <a className="number" href={tel} title={t.number}>
            {phone}
          </a>
          <a className="btn" href={tel}>
            {t.call}
            <ArrowUpRight size={20} />
          </a>
          <button
            className="menu"
            aria-label={t.menu}
            aria-expanded={menu}
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : home ? <LayoutGrid /> : <Menu />}
          </button>
        </header>
        <div className="intro">
          {!home && (
            <small>
              <a href="/">{nav[0]}</a>
              <ChevronRight size={15} />
              {s ? nav[1] : nav[i]}
            </small>
          )}
          <h1>
            {home ? (
              <>
                <span>{t.headline}</span>
                <br />
                <span>{t.second}</span>
              </>
            ) : s ? (
              s[0]
            ) : i === 5 ? (
              t.faq
            ) : (
              nav[i]
            )}
            <em>.</em>
          </h1>
          <div className="summary">
            <p>{s ? s[2] : intros[i]}</p>
            {home ? (
              <div className="reach">
                <a className="btn" href={wa}>
                  <Chat />
                  {extra.direct}
                  <ArrowUpRight size={18} />
                </a>
                <a href={tel}>
                  <Phone size={17} />
                  {phone}
                </a>
                <a href="#start">
                  {t.scroll}
                  <ChevronsDown size={20} />
                </a>
              </div>
            ) : (
              <Actions />
            )}
          </div>
        </div>
      </div>
      <main id="start" className={"page" + i}>
        {home && (
          <div className="statement">
            <small>{nav[2]}</small>
            <p>{extra.statement}</p>
          </div>
        )}
        {i === 2 && (
          <div className="trust">
            {trust.map(([a, b], j) => {
              const Icon = [Timer, HandCoins, CalendarCheck, ShieldCheck][j];
              return (
                <div key={a}>
                  <Icon />
                  <div>
                    <h3>{a}</h3>
                    <p>{b}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {s && (
          <section className="split">
            <div>
              <Heading title={t.prepare} label={s[0]} />
              <img
                className="feature"
                src={photos[[8, 7, 6, 5][i - 7]]}
                alt={s[0]}
              />
            </div>
            <div>
              <p>{s[3]}</p>
              <div className="guide">
                <h3>{guide[0]}</h3>
                {guide.slice(1, 4).map((line) => (
                  <p key={line}>
                    <Check size={18} /> {line}
                  </p>
                ))}
              </div>
              <Actions />
            </div>
          </section>
        )}
        {i === 6 && (
          <section>
            <h2>{t.contact}</h2>
            <div className="grid three">
              {[
                [t.number, phone, tel],
                [t.chat, t.write, wa],
                [t.location, address, urls[3]],
              ].map(([a, b, c]) => (
                <article key={a}>
                  <small>{a}</small>
                  <a href={c}>
                    <h3>
                      {b} <ArrowUpRight />
                    </h3>
                  </a>
                </article>
              ))}
            </div>
          </section>
        )}
        {(home || i === 1) && (
          <section>
            <Heading
              title={t.service}
              label={nav[1]}
              to={home ? urls[1] : undefined}
              link={t.all}
            />
            <div className="grid services">
              {services.map(([a, , b], j) => (
                <article key={a}>
                  <a href={routes[j]}>
                    <img src={photos[j + 1]} alt={captions[j + 1]} />
                    <small>0{j + 1}</small>
                    <h3>
                      {a}
                      <ArrowUpRight />
                    </h3>
                  </a>
                  <p>{b}</p>
                  <a href={tel} className="link">
                    <Phone size={16} />
                    {t.call}
                  </a>
                </article>
              ))}
            </div>
          </section>
        )}

        {i === 1 && (
          <section className="split">
            <h2>{extra.compare}</h2>
            <div>
              {extra.needs.map((a, k) => (
                <a className="row" key={a} href={routes[k]}>
                  <span>{a}</span>
                  <strong>
                    {services[k][0]} <ArrowUpRight size={18} />
                  </strong>
                </a>
              ))}
            </div>
          </section>
        )}
        {i === 2 && (
          <section className="split">
            <img className="feature" src={photos[0]} alt={captions[0]} />
            <div>
              <h2>{extra.story}</h2>
              {extra.storyText.map((x) => (
                <p className="story" key={x}>
                  {x}
                </p>
              ))}
            </div>
          </section>
        )}
        {i === 6 && (
          <section className="split">
            <div>
              <h2>{extra.write}</h2>
              <p className="story">{extra.pick}</p>
            </div>
            <div>
              {extra.topics.map((x) => (
                <a key={x} className="row" href={message(extra.hello + x)}>
                  <Chat />
                  {x}
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </section>
        )}
        {i === 4 && gallery}
        {i === 3 && regions}
        {i === 5 && questions}
        {i !== 5 && i !== 3 && workflow}
        <div className="band">
          <h2>{t.band}</h2>
          <Actions />
        </div>
        {(home || i === 2 || i === 5 || i === 3) && (
          <section className="split why">
            <img src={photos[8]} alt={captions[8]} />
            <div>
              <Heading label={t.about} title={t.why} />
              {why.map(([a, b]) => (
                <article key={a}>
                  <h3>
                    <Check /> {a}
                  </h3>
                  <p>{b}</p>
                </article>
              ))}
            </div>
          </section>
        )}
        {(home || i === 2) && gallery}
        {(home || i === 6 || i === 5 || s) && regions}
        {(home || i === 2) && (
          <section>
            <Heading label={t.sample} title={t.review} />
            <div className="grid three">
              {reviews.map(([a, b]) => (
                <article key={a}>
                  <p>“{b}”</p>
                  <h3>{a}</h3>
                </article>
              ))}
            </div>
          </section>
        )}
        {i !== 5 && questions}
      </main>
      <footer>
        <div className="closing">
          <h2>{t.close}</h2>
          <Actions />
        </div>
        <div className="columns">
          <div>
            <Logo />
            <p>{t.foot}</p>
            <a href={tel}>{phone}</a>
            <p>{address}</p>
          </div>
          <div>
            <h3>{t.links}</h3>
            {nav.map((n, j) => (
              <a key={n} href={urls[j]}>
                {n}
              </a>
            ))}
          </div>
          <div>
            <h3>{nav[1]}</h3>
            {services.map(([n], j) => (
              <a key={n} href={routes[j]}>
                {n}
              </a>
            ))}
            <a className="btn" href={wa}>
              <Chat />
              {t.chat}
            </a>
          </div>
        </div>
      </footer>
      <a className="float" href={wa} aria-label={t.chat}>
        <Chat />
      </a>
      <Actions mobile />
    </>
  );
}
