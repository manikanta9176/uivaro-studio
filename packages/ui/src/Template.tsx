"use client";
import { routeHref } from "./shared";
import { useState, useRef } from "react";
import { useScroll, useTransform } from "motion/react";
import {
  Shell,
  Header,
  Footer,
  Icon,
  Story,
  Reveal,
  PageTitle,
  ContactForm,
  useRoute,
  motion,
  useReducedMotion,
} from "./shared";
import "./styles.css";
const projects = [
  {
    id: "swell",
    title: "Swell",
    kind: "Brand identity",
    subtitle: "A new wave of wellbeing.",
    class: "swell",
    year: "2026",
  },
  {
    id: "forma",
    title: "Forma",
    kind: "Digital experience",
    subtitle: "A different shape of finance.",
    class: "forma",
    year: "2026",
  },
  {
    id: "other",
    title: "Other World",
    kind: "Art direction",
    subtitle: "Built for the beautifully curious.",
    class: "other",
    year: "2025",
  },
  {
    id: "mono",
    title: "Mono",
    kind: "Brand identity",
    subtitle: "Sound, stripped to its essence.",
    class: "mono",
    year: "2025",
  },
];
function Artwork({ kind }: { kind: string }) {
  return (
    <div className={`st-art st-${kind}`} aria-hidden="true">
      {kind === "swell" ? (
        <>
          <div className="st-swell-ring" />
          <span>swell</span>
          <small>Find your own frequency.</small>
        </>
      ) : kind === "forma" ? (
        <>
          <div className="st-block b1" />
          <div className="st-block b2" />
          <div className="st-block b3" />
          <span>forma.</span>
        </>
      ) : kind === "other" ? (
        <>
          <div className="st-orb" />
          <span>
            OTHER
            <br />
            WORLD
          </span>
          <small>Go somewhere unexpected.</small>
        </>
      ) : (
        <>
          <div className="st-speaker">
            <i />
            <i />
          </div>
          <span>mono</span>
          <small>Nothing between you and sound.</small>
        </>
      )}
    </div>
  );
}
const links = [
  { title: "Work", route: "work" },
  { title: "Studio", route: "about" },
  { title: "Services", route: "services" },
  { title: "Journal", route: "journal" },
];
function ProjectStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-52%"]);
  return (
    <section ref={ref} className={`st-film ${reduced ? "st-no-film" : ""}`}>
      <div className="st-film-pin">
        <div className="st-film-heading">
          <h2>
            Good work.
            <br />
            Different worlds.
          </h2>
          <p>Scroll to explore selected projects.</p>
        </div>
        <motion.div className="st-film-track" style={reduced ? {} : { x }}>
          {projects.slice(0, 3).map((p) => (
            <a href={routeHref(`project/${p.id}`)} key={p.id}>
              <Artwork kind={p.class} />
              <div>
                <h3>{p.title}</h3>
                <span>{p.kind}</span>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
export default function Studio() {
  const route = useRoute();
  const [filter, setFilter] = useState("All");
  const p = projects.find((p) => route === `project/${p.id}`);
  return (
    <Shell theme="studio">
      <Header
        brand="offgrid®"
        links={links}
        action="Let’s talk"
        onAction={() => (location.hash = "/contact")}
      />
      <main id="main">
        {route === "home" && (
          <>
            <section className="st-hero">
              <div className="st-hero-top">
                <p>
                  Independent minds.
                  <br />
                  Unforgettable brands.
                </p>
                <span>
                  Design studio
                  <br />
                  Working everywhere.
                </span>
              </div>
              <h1>
                Ordinary
                <br />
                isn’t our thing.
              </h1>
              <div className="st-hero-bottom">
                <p>
                  We turn ambitious ideas into brands
                  <br />
                  and digital experiences with a point of view.
                </p>
                <a href={routeHref("work")} className="uv-btn">
                  Explore our work
                </a>
              </div>
              <div className="st-hero-object">
                <div className="st-fold f1" />
                <div className="st-fold f2" />
                <div className="st-fold f3" />
              </div>
            </section>
            <ProjectStrip />
            <section className="st-manifesto">
              <p>Our point of view</p>
              <Reveal>
                <h2>
                  The world has enough
                  <br />
                  of the same.
                  <br />
                  Let’s make something
                  <br />
                  worth noticing.
                </h2>
              </Reveal>
              <div>
                <p>
                  We’re a small, independent practice for people who see things
                  a little differently. Strategy, identity, and digital
                  craft—connected from the first conversation to the final
                  detail.
                </p>
                <a href={routeHref("about")} className="st-link">
                  Inside the studio
                </a>
              </div>
            </section>
            <section className="st-services">
              <h2>
                From the first
                <br />
                “what if”.
              </h2>
              <div>
                {[
                  [
                    "Strategy",
                    "Positioning, research, naming and the story that makes you matter.",
                  ],
                  [
                    "Identity",
                    "Distinctive visual worlds, built to be recognised and remembered.",
                  ],
                  [
                    "Digital",
                    "Websites and experiences that move people from curious to convinced.",
                  ],
                ].map(([title, desc]) => (
                  <a href={routeHref("services")} key={title}>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                    <Icon name="plus" size={28} />
                  </a>
                ))}
              </div>
            </section>
          </>
        )}
        {route === "work" && (
          <>
            <PageTitle
              title="Made to mean something."
              text="A selection of imagined brand worlds and digital experiences. Every project starts with a different question."
            />
            <div className="st-work">
              <div className="uv-pill-row">
                {[
                  "All",
                  "Brand identity",
                  "Digital experience",
                  "Art direction",
                ].map((x) => (
                  <button
                    className={`uv-pill ${filter === x ? "active" : ""}`}
                    key={x}
                    onClick={() => setFilter(x)}
                  >
                    {x}
                  </button>
                ))}
              </div>
              <div className="st-work-grid">
                {projects
                  .filter((p) => filter === "All" || p.kind === filter)
                  .map((p) => (
                    <Reveal key={p.id}>
                      <a href={routeHref(`project/${p.id}`)}>
                        <Artwork kind={p.class} />
                        <div className="st-project-caption">
                          <h2>{p.title}</h2>
                          <p>
                            {p.kind} / {p.year}
                          </p>
                        </div>
                      </a>
                    </Reveal>
                  ))}
              </div>
            </div>
          </>
        )}
        {p && (
          <>
            <div className="uv-wrap st-project-head">
              <a href={routeHref("work")} className="uv-back">
                <Icon />
                All projects
              </a>
              <h1>{p.title}</h1>
              <p>{p.subtitle}</p>
              <span>
                {p.kind} / {p.year} / Concept project
              </span>
            </div>
            <Story className="st-project-story">
              <Artwork kind={p.class} />
            </Story>
            <section className="st-case">
              <h2>
                A world with
                <br />
                its own rhythm.
              </h2>
              <div>
                <h3>The question</h3>
                <p>
                  How do you give a familiar category an unfamiliar point of
                  view? For {p.title}, we started with the feeling—not the
                  deliverables.
                </p>
                <h3>The approach</h3>
                <p>
                  We built a flexible visual language around a single, memorable
                  idea. Expressive typography, a deliberate palette, and a
                  system that moves naturally between physical and digital
                  experiences.
                </p>
                <h3>The outcome</h3>
                <p>
                  A complete concept identity, presented as an illustrative
                  portfolio case study. No commercial client relationship or
                  measured results are claimed.
                </p>
              </div>
            </section>
            <div className="st-next">
              <a
                href={routeHref(
                  `project/${projects[(projects.indexOf(p) + 1) % projects.length].id}`,
                )}
              >
                Next project:{" "}
                {projects[(projects.indexOf(p) + 1) % projects.length].title}
              </a>
            </div>
          </>
        )}
        {route === "about" && (
          <>
            <PageTitle
              title="Small team. Wide-open minds."
              text="Offgrid is a fictional independent design practice. This template is made for studios that value thoughtful work over more noise."
            />
            <div className="st-about-art">
              <Artwork kind="forma" />
            </div>
            <section className="st-case">
              <h2>
                Different skills.
                <br />
                Shared curiosity.
              </h2>
              <div>
                <p>
                  We bring strategy, design, and development into the same room.
                  It means fewer handoffs, better conversations, and work that
                  feels connected.
                </p>
                <p>
                  Our process is open, collaborative, and built around the
                  people on the other side of the screen.
                </p>
                <a href={routeHref("contact")} className="uv-btn">
                  Start a conversation
                </a>
              </div>
            </section>
          </>
        )}
        {route === "services" && (
          <>
            <PageTitle
              title="A good idea deserves a whole world."
              text="Connected thinking, from positioning to the pixels people interact with."
            />
            <section className="st-service-detail">
              {[
                [
                  "Brand strategy",
                  "A clear reason to exist.",
                  "Research & discovery",
                  "Positioning & personality",
                  "Naming & verbal identity",
                ],
                [
                  "Visual identity",
                  "Recognition, with feeling.",
                  "Art direction",
                  "Typography & colour",
                  "Brand systems & guidelines",
                ],
                [
                  "Digital experiences",
                  "Make every interaction count.",
                  "UX & interface design",
                  "Creative development",
                  "Motion & interaction",
                ],
              ].map(([title, desc, ...items]) => (
                <article key={title}>
                  <h2>{title}</h2>
                  <p>{desc}</p>
                  <ul>
                    {items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <a href={routeHref("contact")} className="st-link">
                    Discuss your project
                  </a>
                </article>
              ))}
            </section>
          </>
        )}
        {route === "journal" && (
          <>
            <PageTitle title="Things on our minds." />
            {[
              "Why the best brief starts with a question",
              "Motion is part of the message",
              "A small studio can make a big world",
            ].map((title, i) => (
              <article className="st-journal" key={title}>
                <span>Perspective / 5 min read</span>
                <h2>{title}</h2>
                <p>
                  {
                    [
                      "Before we make anything, we ask what should change. A good brief gives everyone a shared direction while leaving room to discover a better answer.",
                      "Movement gives a digital experience weight, pace, and personality. The most useful animation makes a relationship clearer: where something came from, where it is going, and what happens next.",
                      "Scale is not the same thing as impact. Small teams can stay close to the problem, make decisions together, and carry one idea from beginning to end.",
                    ][i]
                  }
                </p>
              </article>
            ))}
          </>
        )}
        {route === "contact" && (
          <section className="st-contact">
            <PageTitle
              title="What are you imagining?"
              text="Tell us where you want to go. We’ll explore what it could look like."
            />
            <ContactForm label="Send project brief" />
          </section>
        )}
        {!["home", "work", "about", "services", "journal", "contact"].includes(
          route,
        ) &&
          !p && (
            <PageTitle
              title="Off the map."
              text="This page doesn’t exist. Explore our work from the navigation."
            />
          )}
        {route !== "contact" && (
          <section className="st-cta">
            <p>Have something in mind?</p>
            <a href={routeHref("contact")}>
              Let’s make
              <br />a little noise.<span>↗</span>
            </a>
          </section>
        )}
      </main>
      <Footer
        brand="offgrid®"
        links={[...links, { title: "Contact", route: "contact" }]}
      />
    </Shell>
  );
}
