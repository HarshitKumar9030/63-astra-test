"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

export function WorkList({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const list = ref.current!;
    let last: PointerEvent | undefined;
    function move(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      last = e;
      const row = document
        .elementFromPoint(e.clientX, e.clientY)
        ?.closest<HTMLElement>("a.row");
      if (!row || !list.contains(row)) {
        list.removeAttribute("data-active");
        return;
      }
      const bounds = list.getBoundingClientRect(),
        box = row.getBoundingClientRect();
      list.style.setProperty("--y", box.top - bounds.top + "px");
      list.style.setProperty("--h", box.height + "px");
      list.dataset.active = "true";
    }
    function reset() {
      last = undefined;
      list.removeAttribute("data-active");
    }
    function sync() {
      if (last) move(last);
    }
    list.addEventListener("pointermove", move);
    list.addEventListener("pointerleave", reset);
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerleave", reset);
      window.removeEventListener("scroll", sync);
    };
  }, []);
  return (
    <div ref={ref} className="work-list">
      <div className="ink" aria-hidden="true" />
      {children}
    </div>
  );
}

function usePlayback() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      setPlaying(!media.matches);
    }
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return [playing, setPlaying] as const;
}

export function Marquee({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rail = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const canHover = matchMedia("(hover: hover)");
    let frame = 0,
      previous = 0,
      fraction = 0,
      speed = 30;
    let visible = false,
      resumeAt = 0;
    let distance = 0;
    const resize = new ResizeObserver(([entry]) => {
      distance = entry.contentRect.width;
    });
    resize.observe(rail.children[0]);

    function tick(now: number) {
      const dt = Math.min(50, now - previous);
      previous = now;
      const slow = canHover.matches && rail.matches(":hover");
      speed += ((slow ? 8 : 30) - speed) * (1 - Math.exp(-dt / 160));
      if (
        distance &&
        now > resumeAt &&
        !rail.matches(":active, :has(:focus-visible)")
      ) {
        // Keep subpixel travel across integer scroll positions, even at low speeds.
        const next =
          Math.max(0, rail.scrollLeft + (dt * speed) / 1000 + fraction) %
          distance;
        rail.scrollLeft = next;
        fraction = next - rail.scrollLeft;
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches) frame = requestAnimationFrame(tick);
    }
    function release() {
      resumeAt = performance.now() + 850;
    }
    function wheel(e: WheelEvent) {
      if (e.deltaX) release();
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(rail);
    rail.addEventListener("touchend", release);
    rail.addEventListener("wheel", wheel, { passive: true });
    reduced.addEventListener("change", sync);
    return () => {
      rail.removeEventListener("touchend", release);
      rail.removeEventListener("wheel", wheel);
      reduced.removeEventListener("change", sync);
      io.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section id="writing">
      <h2 className="wrap">Writing</h2>
      <div className="rail" ref={ref}>
        {children}
      </div>
    </section>
  );
}

export function FooterVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = usePlayback();
  useEffect(() => {
    const video = ref.current!;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && playing)
        video.play().catch((e) => {
          if (e.name === "NotAllowedError") setPlaying(false);
        });
      else video.pause();
    });
    io.observe(video);
    return () => {
      io.disconnect();
      video.pause();
    };
  }, [playing, setPlaying]);
  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        src="/media/3.mp4"
        poster="/media/3.jpg"
      />
      <button
        className="playback"
        onClick={() => setPlaying(!playing)}
        aria-label={playing ? "Pause footer video" : "Play footer video"}
      >
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
    </>
  );
}
