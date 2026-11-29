import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  ChevronDown,
  ChevronRight,
  Clapperboard,
  Github,
  Instagram,
  Linkedin,
  Menu,
  Play,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { builders, type Builder } from "./data/builders";
import { missions, type Mission } from "./data/missions";

type Detail =
  | { kind: "builder"; item: Builder }
  | { kind: "mission"; item: Mission };
const protocol = [
  ["01", "TAKE THE CALL", "We come together and make space for a new idea."],
  [
    "02",
    "FIND THE PROBLEM",
    "We look for something real that could work better.",
  ],
  [
    "03",
    "THINK DIFFERENT",
    "We ask questions, compare ideas, and challenge assumptions.",
  ],
  ["04", "BUILD", "We turn the strongest idea into a product or prototype."],
  ["05", "TEST", "We experiment, learn from what happens, and improve."],
  ["06", "REPEAT", "Next Sunday. A new question. Another chance to build."],
];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduced ? 0 : 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const [intro, setIntro] = useState(true);
  const [active, setActive] = useState<Detail | null>(null);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const builderRail = useRef<HTMLDivElement>(null);
  const missionRail = useRef<HTMLDivElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return [
      ...builders
        .filter((p) =>
          `${p.name} ${p.title} ${p.role} ${p.interests.join(" ")}`
            .toLowerCase()
            .includes(q),
        )
        .map((item) => ({ kind: "builder" as const, item })),
      ...missions
        .filter((p) =>
          `${p.title} ${p.category} ${p.problem} ${p.status}`
            .toLowerCase()
            .includes(q),
        )
        .map((item) => ({ kind: "mission" as const, item })),
    ].slice(0, 7);
  }, [query]);

  useEffect(() => {
    if (!active) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  useEffect(() => {
    if (!soundOn) return;
    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) {
      setSoundOn(false);
      return;
    }
    const context = new AudioContextClass();
    const gain = context.createGain();
    const low = context.createOscillator();
    const high = context.createOscillator();
    low.type = "sine";
    low.frequency.value = 55;
    high.type = "sine";
    high.frequency.value = 82.4;
    gain.gain.value = 0.012;
    low.connect(gain);
    high.connect(gain);
    gain.connect(context.destination);
    low.start();
    high.start();
    return () => {
      void context.close();
    };
  }, [soundOn]);

  const scrollRail = (
    rail: React.RefObject<HTMLDivElement | null>,
    direction: number,
  ) =>
    rail.current?.scrollBy({
      left: direction * Math.max(300, rail.current.clientWidth * 0.75),
      behavior: "smooth",
    });
  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };
  const pickResult = (result: Detail) => {
    setActive(result);
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <>
      <AnimatePresence>
        {intro && (
          <motion.div
            className="intro-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
            aria-label="Sunday Builders intro"
          >
            <div className="intro-grain" />
            <motion.div
              className="intro-orb"
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2 }}
            />
            <motion.div
              className="intro-copy"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
            >
              <span className="eyebrow">
                <span className="live-dot" /> A SUNDAY BUILDERS ORIGINAL
              </span>
              <p className="intro-wordmark">
                SUNDAY
                <br />
                <span>BUILDERS</span>
              </p>
              <p className="intro-tagline">
                13 INDIVIDUALS. ONE SHARED MISSION.
              </p>
            </motion.div>
            <button className="skip-intro" onClick={() => setIntro(false)}>
              SKIP INTRO <ArrowRight size={14} />
            </button>
            <motion.div
              className="intro-progress"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 3.4, ease: "linear" }}
              onAnimationComplete={() => setIntro(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <header className="nav-wrap">
        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            jump("home");
          }}
          aria-label="Sunday Builders home"
        >
          <span className="brand-mark">
            S<span>.</span>
          </span>
          <span className="brand-name">
            SUNDAY<span>BUILDERS</span>
          </span>
        </a>
        <nav
          className={mobileOpen ? "nav-links open" : "nav-links"}
          aria-label="Main navigation"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              jump("home");
            }}
          >
            HOME
          </a>
          <a
            href="#builders"
            onClick={(e) => {
              e.preventDefault();
              jump("builders");
            }}
          >
            BUILDERS
          </a>
          <a
            href="#missions"
            onClick={(e) => {
              e.preventDefault();
              jump("missions");
            }}
          >
            MISSIONS
          </a>
          <a
            href="#story"
            onClick={(e) => {
              e.preventDefault();
              jump("story");
            }}
          >
            OUR STORY
          </a>
          <a
            href="#protocol"
            onClick={(e) => {
              e.preventDefault();
              jump("protocol");
            }}
          >
            THE PROTOCOL
          </a>
        </nav>
        <div className="nav-actions">
          <div className="search-wrap">
            <button
              className={
                searchOpen
                  ? "icon-btn search-trigger active"
                  : "icon-btn search-trigger"
              }
              aria-label="Search builders and missions"
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen(!searchOpen);
                setTimeout(() => searchInput.current?.focus(), 40);
              }}
            >
              <Search size={18} />
            </button>
            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  className="search-panel"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  <div className="search-field">
                    <Search size={16} />
                    <input
                      ref={searchInput}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") setSearchOpen(false);
                      }}
                      placeholder="Search people or missions"
                      aria-label="Search people or missions"
                    />
                    <button
                      onClick={() => {
                        setQuery("");
                        setSearchOpen(false);
                      }}
                      aria-label="Close search"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  {query && (
                    <div className="search-results">
                      {results.length ? (
                        results.map((r) => (
                          <button
                            key={`${r.kind}-${r.kind === "builder" ? r.item.name : r.item.id}`}
                            onClick={() => pickResult(r)}
                          >
                            <span className="result-type">
                              {r.kind === "builder" ? "BUILDER" : "MISSION"}
                            </span>
                            <span>
                              {r.kind === "builder"
                                ? r.item.name
                                : r.item.title}
                            </span>
                            <ChevronRight size={14} />
                          </button>
                        ))
                      ) : (
                        <p>No matches yet.</p>
                      )}
                    </div>
                  )}
                  {!query && (
                    <p className="search-hint">
                      TRY “DESIGN”, “EDUCATION” OR A NAME
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button
            className="icon-btn mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-redwash" />
          <div className="hero-grid" />
          <div className="hero-content">
            <Reveal>
              <div className="eyebrow hero-eyebrow">
                <span className="live-dot" /> THE BUILD DAY UNIVERSE{" "}
                <span className="eyebrow-line" />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h1>
                SUNDAY
                <br />
                <span>BUILDERS</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="hero-subtitle">
                THE PEOPLE WHO BUILD WHILE THE WORLD RESTS.
              </p>
              <p className="hero-description">
                One Sunday. One problem. One idea.
                <br />
                One build at a time.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="hero-buttons">
                <button
                  className="button button-primary"
                  onClick={() => jump("missions")}
                >
                  <Play size={15} fill="currentColor" /> ENTER THE UNIVERSE
                </button>
                <button
                  className="button button-ghost"
                  onClick={() => jump("builders")}
                >
                  MEET THE BUILDERS <ArrowRight size={15} />
                </button>
              </div>
            </Reveal>
          </div>
          <div className="hero-side-note">
            <span>EST. EVERY SUNDAY</span>
            <span className="side-rule" />
            <span>EPISODE 001 — THE BEGINNING</span>
          </div>
          <button className="scroll-cue" onClick={() => jump("builders")}>
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} />
          </button>
          <div className="hero-index">
            <span>01</span>
            <span className="index-line" />
            <span>04</span>
          </div>
        </section>

        <section className="builders-section section-pad" id="builders">
          <div className="section-head">
            <Reveal>
              <div>
                <div className="eyebrow">
                  <span className="section-kicker">01</span> THE CAST
                </div>
                <h2>
                  THE <span>BUILDERS</span>
                </h2>
                <p className="section-deck">
                  Meet the people behind every Sunday build.
                </p>
              </div>
            </Reveal>
            <div className="rail-controls">
              <span className="rail-count">
                13 <i>BUILDERS</i>
              </span>
              <button
                aria-label="Scroll builders left"
                onClick={() => scrollRail(builderRail, -1)}
              >
                <ArrowLeft size={17} />
              </button>
              <button
                aria-label="Scroll builders right"
                onClick={() => scrollRail(builderRail, 1)}
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
          <div
            className="builder-rail"
            ref={builderRail}
            tabIndex={0}
            aria-label="Builders, horizontally scrollable"
          >
            {builders.map((builder, i) => (
              <Reveal key={builder.name} delay={Math.min(i * 0.035, 0.3)}>
                <button
                  className="builder-card"
                  onClick={() => setActive({ kind: "builder", item: builder })}
                  aria-label={`Play intro: ${builder.name}, ${builder.title}`}
                >
                  <div
                    className="poster builder-poster"
                    style={
                      { "--poster-color": builder.color } as React.CSSProperties
                    }
                  >
                    {builder.image ? (
                      <img
                        src={builder.image}
                        alt={`${builder.name} portrait`}
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className="portrait-placeholder"
                        aria-label="Portrait placeholder"
                      >
                        <span>
                          {builder.name
                            .split(" ")
                            .map((p) => p[0])
                            .join("")
                            .slice(0, 2)}
                        </span>
                        <small>
                          PORTRAIT
                          <br />
                          PLACEHOLDER
                        </small>
                      </div>
                    )}
                    <div className="poster-topline">
                      <span>SB ORIGINAL</span>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="poster-vignette" />
                    <div className="poster-copy">
                      <span className="poster-role">{builder.title}</span>
                      <strong>{builder.name}</strong>
                      <span className="poster-watch">
                        <Play size={11} fill="currentColor" /> PLAY INTRO
                      </span>
                    </div>
                    <div className="poster-stamp">
                      SUNDAY
                      <br />
                      BUILDER
                    </div>
                  </div>
                  <span className="builder-card-caption">
                    <span>{builder.name}</span>
                    <span>{builder.title}</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
          <div className="rail-foot">
            <span>13 STORIES. ONE TEAM.</span>
            <span>
              DRAG OR SCROLL <ArrowRight size={13} />
            </span>
          </div>
        </section>

        <section className="manifesto-strip">
          <span className="manifesto-mark">“</span>
          <p>
            WE DON'T WASTE SUNDAYS.
            <br />
            <span>WE BUILD THE FUTURE.</span>
          </p>
          <span className="manifesto-caption">
            THE SUNDAY BUILDERS PHILOSOPHY
          </span>
        </section>

        <section className="missions-section section-pad" id="missions">
          <div className="section-head">
            <Reveal>
              <div>
                <div className="eyebrow">
                  <span className="section-kicker">02</span> THE WORK
                </div>
                <h2>
                  MISSIONS <span>WE TAKE ON</span>
                </h2>
                <p className="section-deck">
                  Every build starts with a question worth asking.
                </p>
              </div>
            </Reveal>
            <div className="rail-controls">
              <span className="rail-count">
                {String(missions.length).padStart(2, "0")} <i>OPEN BRIEFS</i>
              </span>
              <button
                aria-label="Scroll missions left"
                onClick={() => scrollRail(missionRail, -1)}
              >
                <ArrowLeft size={17} />
              </button>
              <button
                aria-label="Scroll missions right"
                onClick={() => scrollRail(missionRail, 1)}
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
          <div
            className="mission-rail"
            ref={missionRail}
            tabIndex={0}
            aria-label="Missions, horizontally scrollable"
          >
            {missions.map((mission, i) => (
              <Reveal key={mission.id} delay={i * 0.06}>
                <button
                  className="mission-card"
                  onClick={() => setActive({ kind: "mission", item: mission })}
                >
                  <div
                    className="mission-poster"
                    style={
                      { "--poster-color": mission.color } as React.CSSProperties
                    }
                  >
                    <div className="mission-poster-bg" />
                    <div className="poster-topline">
                      <span>SUNDAY BUILDERS</span>
                      <span>MISSION {mission.id}</span>
                    </div>
                    <span className="mission-orbit" />
                    <div className="mission-poster-copy">
                      <span>{mission.category} / OPEN BRIEF</span>
                      <strong>{mission.title}</strong>
                      <small>{mission.problem}</small>
                    </div>
                    <div className="mission-open">
                      <ArrowUpRight size={17} />
                    </div>
                    <div className="poster-vignette" />
                  </div>
                  <div className="mission-meta">
                    <span className="status-dot" />
                    {mission.status}
                    <span className="mission-meta-right">
                      {mission.category}
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
          <p className="data-note">
            <Sparkles size={13} /> Mission cards are editable starter briefs.
            Replace them with real team projects in{" "}
            <code>src/data/missions.ts</code>.
          </p>
        </section>

        <section className="protocol-section section-pad" id="protocol">
          <div className="protocol-top">
            <Reveal>
              <div className="eyebrow">
                <span className="section-kicker">03</span> THE METHOD
              </div>
              <h2>
                THE SUNDAY
                <br />
                <span>PROTOCOL</span>
              </h2>
              <p className="section-deck">
                A little structure. A lot of curiosity.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="protocol-aside">
                <span className="protocol-aside-line" />
                <p>
                  THIS IS HOW A QUESTION
                  <br />
                  BECOMES A BUILD.
                </p>
                <span>
                  THE LOOP IS THE POINT <ChevronDown size={13} />
                </span>
              </div>
            </Reveal>
          </div>
          <div className="protocol-grid">
            {protocol.map(([num, title, description], i) => (
              <Reveal key={num} delay={i * 0.05}>
                <article className="protocol-step">
                  <span className="protocol-number">{num}</span>
                  <span className="protocol-icon">
                    <span>{num}</span>
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="protocol-connector" />
                </article>
              </Reveal>
            ))}
          </div>
          <div className="protocol-loop">
            <span>THE LOOP</span>
            <span className="loop-line" />
            <span>
              EVERY SUNDAY <ArrowRight size={13} />
            </span>
          </div>
        </section>

        <section className="story-section" id="story">
          <div className="story-backdrop" />
          <div className="story-inner">
            <Reveal>
              <div className="eyebrow">
                <span className="section-kicker">04</span> THE ORIGIN
              </div>
              <h2>
                WHY
                <br />
                <span>SUNDAY?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="story-copy">
                <p className="story-lead">
                  Because innovation
                  <br />
                  doesn't wait for permission.
                </p>
                <div className="story-rule" />
                <p>
                  While the world takes a break,
                  <br />
                  we take a call.
                </p>
                <p>
                  We discuss problems. We challenge ideas.
                  <br />
                  We create solutions. We build things
                  <br />
                  that could make a difference.
                </p>
                <p className="story-finale">
                  Sunday is not just a day.
                  <br />
                  <strong>It's our build day.</strong>
                </p>
              </div>
            </Reveal>
            <div className="story-coordinates">
              <span>12° 58′ N</span>
              <span>THE WORK STARTS HERE</span>
            </div>
          </div>
        </section>

        <section className="stats-section section-pad">
          <Reveal>
            <div className="eyebrow">
              <span className="section-kicker">05</span> THE COLLECTIVE
            </div>
            <h2>
              SMALL BY DESIGN.
              <br />
              <span>LIMITLESS BY NATURE.</span>
            </h2>
          </Reveal>
          <div className="stats-grid">
            {[
              ["13", "BUILDERS"],
              ["01", "TEAM"],
              ["∞", "IDEAS"],
              ["SUN", "BUILD DAY"],
            ].map(([n, label], i) => (
              <Reveal key={label} delay={i * 0.07}>
                <div className="stat">
                  <span className="stat-index">0{i + 1}</span>
                  <strong>{n}</strong>
                  <span>{label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-glow" />
          <Reveal>
            <span className="eyebrow">
              <span className="live-dot" /> NEXT SUNDAY STARTS HERE
            </span>
            <h2>
              THE NEXT
              <br />
              <span>EPISODE</span>
            </h2>
            <p>
              One Sunday. One problem. One idea.
              <br />
              One build at a time.
            </p>
            <button
              className="button button-primary"
              onClick={() => jump("builders")}
            >
              MEET YOUR BUILDERS <ArrowRight size={15} />
            </button>
          </Reveal>
          <span className="closing-index">S.B. / 001</span>
        </section>
      </main>

      <footer className="footer">
        <a
          className="brand footer-brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            jump("home");
          }}
        >
          <span className="brand-mark">
            S<span>.</span>
          </span>
          <span className="brand-name">
            SUNDAY<span>BUILDERS</span>
          </span>
        </a>
        <p>
          ONE SUNDAY. ONE PROBLEM.
          <br />
          ONE SOLUTION. ONE BUILD.
        </p>
        <div className="socials">
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram placeholder"
          >
            <Instagram size={17} />
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub placeholder"
          >
            <Github size={17} />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn placeholder"
          >
            <Linkedin size={17} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} SUNDAY BUILDERS. BUILT ON A SUNDAY.
          </span>
          <span>
            MADE OF CURIOSITY <span className="footer-heart">✳</span>
          </span>
          <button
            className="sound-toggle"
            onClick={() => setSoundOn(!soundOn)}
            aria-pressed={soundOn}
          >
            <AudioLines size={14} /> SOUND {soundOn ? "ON" : "OFF"}{" "}
            <span
              className={soundOn ? "sound-indicator on" : "sound-indicator"}
            />
          </button>
        </div>
      </footer>

      <AnimatePresence>
        {active && (
          <motion.div
            className="modal-backdrop"
            role="presentation"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setActive(null);
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.section
              className={
                active.kind === "builder"
                  ? "detail-modal builder-modal"
                  : "detail-modal mission-modal"
              }
              role="dialog"
              aria-modal="true"
              aria-label={
                active.kind === "builder"
                  ? `${active.item.name} introduction`
                  : `${active.item.title} mission details`
              }
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 12 }}
              transition={{ duration: 0.3 }}
            >
              <button
                className="modal-close"
                onClick={() => setActive(null)}
                aria-label="Close"
              >
                <X size={19} />
              </button>
              {active.kind === "builder" ? (
                <>
                  <div
                    className="modal-portrait"
                    style={
                      {
                        "--poster-color": active.item.color,
                      } as React.CSSProperties
                    }
                  >
                    {active.item.image ? (
                      <img
                        src={active.item.image}
                        alt={`${active.item.name} portrait`}
                      />
                    ) : (
                      <div className="portrait-placeholder modal-placeholder">
                        <span>
                          {active.item.name
                            .split(" ")
                            .map((p) => p[0])
                            .join("")
                            .slice(0, 2)}
                        </span>
                        <small>PORTRAIT PLACEHOLDER</small>
                      </div>
                    )}
                    <div className="portrait-scan" />
                    <span className="modal-portrait-label">
                      SUNDAY BUILDER / ORIGINAL SERIES
                    </span>
                  </div>
                  <div className="modal-content">
                    <div className="eyebrow">
                      <span className="live-dot" /> BUILDER INTRODUCTION
                    </div>
                    <p className="modal-role">{active.item.title}</p>
                    <h2>{active.item.name}</h2>
                    <p className="modal-quote">“{active.item.intro}”</p>
                    <div className="modal-divider" />
                    <div className="profile-details">
                      <div>
                        <span>ROLE</span>
                        <p>{active.item.role}</p>
                      </div>
                      <div>
                        <span>INTERESTS</span>
                        <p>{active.item.interests.join(" · ")}</p>
                      </div>
                    </div>
                    <button
                      className="modal-back"
                      onClick={() => setActive(null)}
                    >
                      <ArrowLeft size={15} /> BACK TO THE BUILDERS
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div
                    className="mission-modal-art"
                    style={
                      {
                        "--poster-color": active.item.color,
                      } as React.CSSProperties
                    }
                  >
                    <span className="eyebrow">
                      SUNDAY BUILDERS / MISSION {active.item.id}
                    </span>
                    <span className="mission-orbit large" />
                    <strong>{active.item.title}</strong>
                    <span className="mission-category">
                      {active.item.category} · {active.item.status}
                    </span>
                  </div>
                  <div className="modal-content mission-detail-content">
                    <div className="eyebrow">
                      <span className="live-dot" /> THE BRIEF
                    </div>
                    <h2>{active.item.title}</h2>
                    <div className="mission-detail-grid">
                      <div>
                        <span>THE QUESTION</span>
                        <p>{active.item.problem}</p>
                      </div>
                      <div>
                        <span>THE CONCEPT</span>
                        <p>{active.item.concept}</p>
                      </div>
                      <div>
                        <span>STATUS</span>
                        <p>{active.item.status}</p>
                      </div>
                      <div>
                        <span>STARTED</span>
                        <p>{active.item.started}</p>
                      </div>
                      <div>
                        <span>TECHNOLOGIES</span>
                        <p>{active.item.technologies.join(" · ")}</p>
                      </div>
                    </div>
                    <div className="mission-links">
                      {active.item.demo ? (
                        <a
                          href={active.item.demo}
                          target="_blank"
                          rel="noreferrer"
                        >
                          VIEW DEMO <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <span>
                          <Clapperboard size={14} /> DEMO TO COME
                        </span>
                      )}
                      {active.item.github ? (
                        <a
                          href={active.item.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          GITHUB <Github size={14} />
                        </a>
                      ) : (
                        <span>
                          <Github size={14} /> REPO TO COME
                        </span>
                      )}
                    </div>
                    <button
                      className="modal-back"
                      onClick={() => setActive(null)}
                    >
                      <ArrowLeft size={15} /> BACK TO MISSIONS
                    </button>
                  </div>
                </>
              )}
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
