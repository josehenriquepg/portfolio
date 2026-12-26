import { setupReadingRail } from "./readingScroll.ts";
import { useEffect, useState } from "react";

export const desktopMotion =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function usePortfolioMotion() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const depth = matchMedia(desktopMotion);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]"),
    );
    const stack = document.getElementById("stack")!;
    const timeline = document.querySelector<HTMLElement>("#experiencia ol");
    const grid = document.querySelector<HTMLElement>(".depth-grid");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("entered");
        observer.unobserve(entry.target);
      }
    });
    document
      .querySelectorAll(
        ".about-copy, .about-stack h2, .stack-card, #experiencia h2, #experiencia li, #projetos h2, article, #contato",
      )
      .forEach((el) => observer.observe(el));

    let frame = 0;
    function update() {
      frame = 0;
      const visible = sections.filter(
        (el) =>
          el.offsetTop <= scrollY + Math.max(110, innerHeight * 0.35),
      );
      let id = visible.at(-1)?.id;
      if (id === "sobre") {
        const onStack = innerWidth < 900
          ? stack.getBoundingClientRect().top <= Math.max(110, innerHeight * 0.35)
          : location.hash === "#stack";
        if (onStack) id = "stack";
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2)
        id = "contato";
      const bounds = timeline?.getBoundingClientRect();
      const progress = bounds
        ? (innerHeight * 0.65 - bounds.top) / bounds.height
        : 0;
      timeline?.style.setProperty(
        "--progress",
        String(reduced.matches ? 1 : Math.max(0, Math.min(1, progress))),
      );
      if (grid && depth.matches)
        grid.style.transform = "translate3d(0," + -scrollY * 0.055 + "px,0)";
      rail.update();
      setActive(id || "inicio");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    // Smooth discrete wheel steps while leaving trackpad inertia and zoom native.
    let target = 0;
    let wheelFrame = 0;
    let last = 0;
    function cancel() {
      cancelAnimationFrame(wheelFrame);
      wheelFrame = 0;
    }
    function glide(now: number) {
      if (document.querySelector("dialog[open]")) return cancel();
      const distance = target - scrollY;
      const ease = 1 - Math.exp(-Math.max(8, now - last) / 65);
      last = now;
      const done = Math.abs(distance) < 1 / ease;
      window.scrollTo({
        top: done ? target : scrollY + distance * ease,
        behavior: "instant",
      });
      wheelFrame = done ? 0 : requestAnimationFrame(glide);
    }
    function wheel(e: WheelEvent) {
      const delta = e.deltaY;
      if (
        !e.cancelable ||
        e.defaultPrevented ||
        e.altKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.metaKey ||
        e.deltaX ||
        e.deltaMode === 2 ||
        (e.deltaMode === 0 && Math.abs(delta) < 80) ||
        document.querySelector("dialog[open]") ||
        (e.target instanceof Element &&
          e.target.closest("select,textarea,[contenteditable]"))
      ) {
        cancel();
        return;
      }
      const limit = document.documentElement.scrollHeight - innerHeight;
      if (limit <= 0) return;
      e.preventDefault();
      if (!wheelFrame || (target - scrollY) * delta < 0) target = scrollY;
      target = Math.max(
        0,
        Math.min(limit, target + delta * (e.deltaMode === 1 ? 18 : 1)),
      );
      if (!wheelFrame) {
        last = performance.now();
        wheelFrame = requestAnimationFrame(glide);
      }
    }
    function configure() {
      cancel();
      window.removeEventListener("wheel", wheel);
      if (depth.matches)
        window.addEventListener("wheel", wheel, { passive: false });
      else grid?.style.removeProperty("transform");
      schedule();
    }
    const rail = setupReadingRail(reduced, cancel, schedule);
    let pointFrame = 0;
    function spotlight(e: PointerEvent) {
      if (!depth.matches || e.pointerType !== "mouse") return;
      const card =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>("article, .stack-card")
          : null;
      if (!card) return;
      cancelAnimationFrame(pointFrame);
      pointFrame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--shine-x", e.clientX - rect.left + "px");
        card.style.setProperty("--shine-y", e.clientY - rect.top + "px");
      });
    }
    document.addEventListener("pointermove", spotlight, { passive: true });
    const events = ["scroll", "resize", "hashchange"] as const;
    const interrupts = ["pointerdown", "keydown", "touchstart"] as const;
    events.forEach((name) =>
      window.addEventListener(name, schedule, { passive: true }),
    );
    interrupts.forEach((name) =>
      window.addEventListener(name, cancel, { passive: true }),
    );
    depth.addEventListener("change", configure);
    reduced.addEventListener("change", configure);
    configure();
    return () => {
      cancel();
      cancelAnimationFrame(frame);
      rail.destroy();
      cancelAnimationFrame(pointFrame);
      document.removeEventListener("pointermove", spotlight);
      observer.disconnect();
      window.removeEventListener("wheel", wheel);
      events.forEach((name) => window.removeEventListener(name, schedule));
      interrupts.forEach((name) => window.removeEventListener(name, cancel));
      depth.removeEventListener("change", configure);
      reduced.removeEventListener("change", configure);
    };
  }, []);
  return active;
}
