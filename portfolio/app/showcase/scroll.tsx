"use client";
import { useEffect } from "react";

const clamp = (x: number) => Math.min(1, Math.max(0, x));

export function ScrollMotion() {
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const select = (query: string) =>
      Array.from(document.querySelectorAll<HTMLElement>(query));
    const [hero] = select(".hero");
    const scenes = select(".feature");
    const [archive] = select("#archive");
    const [about] = select("#about");
    const [contact] = select("#contact");
    const rows = select(".row, .block-section h2, #contact h2");
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            e.target.classList.add("entered");
            observer.unobserve(e.target);
          }
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    rows.forEach((row) => observer.observe(row));

    function draw() {
      frame = 0;
      if (media.matches) {
        scenes.forEach((el) => el.style.removeProperty("--lift"));
        return;
      }
      const height = window.innerHeight;
      // Read normal-flow markers. Sticky surfaces themselves stop moving at the top.
      const offsets = [
        ...scenes.map((s) => s.previousElementSibling!),
        archive,
      ].map((el) => el.getBoundingClientRect().top / height);
      const bio = about.getBoundingClientRect().top / height;
      const bottom = contact.getBoundingClientRect();
      const write = (el: HTMLElement, key: string, value: number) => {
        const v = clamp(value).toFixed(4);
        if (el.style.getPropertyValue(key) !== v) el.style.setProperty(key, v);
      };
      write(hero, "--exit", 1 - offsets[0]);
      scenes.forEach((el, i) => {
        write(el, "--enter", offsets[i] * 1.25);
        write(el, "--lift", offsets[i] * 2.65);
        write(el, "--exit", 1 - offsets[i + 1]);
        write(el, "--turn", (1 - offsets[i]) / 2.35);
      });
      write(about, "--unread", (bio + 0.03) * 1.45);
      write(contact, "--veil", 1 - (height - bottom.top) / bottom.height);
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    document.documentElement.classList.add("motion");
    draw();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("motion");
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", update);
    };
  }, []);
  return null;
}
