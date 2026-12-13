"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";

const scenes = ["Pink bloom", "Wild garden", "Golden hour"];
const links = ["Work", "Writing", "About", "Contact"];
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  timeStyle: "medium",
});

function LocalTime() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  return <span className="tabular-nums">IST {time}</span>;
}

export default function Hero() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const sensor = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = hero.current!.querySelectorAll("video")[active];
    const observer = new IntersectionObserver(([entry]) => {
      if (paused || !entry.isIntersecting) video.pause();
      else
        video.play().catch((error) => {
          if (error.name === "NotAllowedError") setPaused(true);
        });
    });
    // A pinned hero stays in the viewport after the next scene covers it.
    observer.observe(sensor.current!);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [active, paused]);

  return (
    <>
      <div ref={sensor} className="hero-sensor" aria-hidden="true" />
      <section
        ref={hero}
        className="hero relative isolate overflow-hidden"
        data-pink={active === 0}
      >
        {scenes.map((scene, i) => (
          <video
            key={scene}
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover transition-opacity duration-[1200ms]"
            style={{ opacity: active === i ? 1 : 0 }}
            muted
            loop
            playsInline
            preload="none"
            poster={`/media/${i + 1}.jpg`}
            src={`/media/${i + 1}.mp4`}
          />
        ))}
        <div className="shade absolute inset-0" />
        <header
          className="absolute inset-x-0 top-0 z-10"
          data-open={open}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpen(false);
              menu.current?.focus();
            }
          }}
        >
          <div className="wrap head relative flex justify-between items-start">
            <button
              ref={menu}
              className="toggle uppercase"
              aria-controls="navigation"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? "Close" : "Menu"}
            </button>
            <nav aria-label="Main" id="navigation">
              <div>
                {links.map((name, i) => (
                  <a
                    key={name}
                    className="label"
                    href={"#" + name.toLowerCase()}
                    onClick={() => setOpen(false)}
                  >
                    <small>0{i + 1}</small> / {name}
                  </a>
                ))}
              </div>
            </nav>
            <svg
              aria-hidden="true"
              className="mark absolute left-1/2 -translate-x-1/2"
              viewBox="-24 -24 48 48"
            >
              <path
                stroke="currentColor"
                strokeWidth="7"
                d="M0 -22V22M-22 0H22M-16 -16L16 16M-16 16L16 -16"
              />
            </svg>
            <div className="flex flex-col text-right gap-1">
              <a className="hover:underline" href="mailto:hey@harshit.page">
                hey@harshit.page
              </a>
              <LocalTime />
            </div>
          </div>
        </header>
        <div className="wrap stage relative flex flex-col justify-end">
          <div className="controls flex items-center justify-between">
            <div role="group" aria-label="Background scenes">
              {scenes.map((scene, i) => (
                <div key={scene} className="flex items-center">
                  <button
                    className="label scene"
                    aria-pressed={active === i}
                    onClick={() => setActive(i)}
                  >
                    <small>0{i + 1}</small> / {scene}
                  </button>
                  {active === i && (
                    <button
                      className="play grid place-items-center"
                      onClick={() => setPaused(!paused)}
                      aria-label={
                        paused ? "Play background" : "Pause background"
                      }
                    >
                      {paused ? (
                        <Play size={11} fill="currentColor" />
                      ) : (
                        <Pause size={11} fill="currentColor" />
                      )}
                    </button>
                  )}
                </div>
              ))}
            </div>
            <span className="status flex items-center gap-3">
              <i />
              Available for work
            </span>
          </div>
          <div className="intro grid items-end">
            <h1 aria-label="Harshit Singh">
              Harshit<span>.</span>
            </h1>
            <div className="copy">
              <p>
                I’m Harshit Singh, a full-stack developer based in India. I
                build web apps and AI tools, including Folioo and Pier.
              </p>
              <a
                className="cta inline-flex items-center justify-between gap-9"
                href="mailto:hey@harshit.page?subject=New%20project"
              >
                start a project <ArrowUpRight size={18} strokeWidth={1.7} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
