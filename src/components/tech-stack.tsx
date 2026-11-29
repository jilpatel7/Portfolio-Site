"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { technologies } from "@/data/technologies";

export function TechStack() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="tech-stack" aria-labelledby="tech-stack-title">
      <div className="container tech-stack-header">
        <div>
          <h2 id="tech-stack-title" className="eyebrow">
            MY TECH STACK
          </h2>
          <p>From interface to infrastructure.</p>
        </div>
        <button
          className="tech-stack-toggle"
          type="button"
          aria-label={
            paused
              ? "Resume tech stack animation"
              : "Pause tech stack animation"
          }
          aria-controls="tech-stack-marquee"
          onClick={() => setPaused(!paused)}
        >
          {paused ? (
            <Play size={15} aria-hidden="true" />
          ) : (
            <Pause size={15} aria-hidden="true" />
          )}
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
      <div
        id="tech-stack-marquee"
        className="tech-stack-window"
        data-paused={paused}
      >
        <div className="tech-stack-track">
          {[false, true].map((duplicate) => (
            <ul
              className="tech-stack-list"
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
              aria-label={
                duplicate ? undefined : "Technologies I have worked with"
              }
            >
              {technologies.map((technology) => (
                <li className="tech-stack-item" key={technology.name}>
                  <Image
                    src={`/technologies/${technology.logo}`}
                    loading="eager"
                    width={28}
                    height={28}
                    alt=""
                  />
                  <span>{technology.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
