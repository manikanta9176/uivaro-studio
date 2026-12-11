"use client";
import { routeHref } from "../../shared";
import { useRef } from "react";
import { useScroll, useTransform } from "motion/react";
import { motion, useReducedMotion } from "../../shared";
import { projects } from "../../data/projects";
import { Artwork } from "./Artwork";

export function ProjectStrip() {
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
