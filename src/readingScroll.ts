const clamp = (n: number, max: number) => Math.max(0, Math.min(n, max));

export function setupReadingRail(
  reduced: MediaQueryList,
  stopWheel: () => void,
  schedule: () => void,
) {
  const rail = document.querySelector<HTMLElement>(".reading-rail")!;
  const track = rail.querySelector<HTMLElement>(".reading-track")!;
  const thumb = track.querySelector<HTMLElement>(".reading-thumb")!;
  const back = document.querySelector<HTMLElement>(".return-top")!;
  const header = document.querySelector("header")!;
  const marks = Array.from(rail.querySelectorAll("a"));
  const targets = marks.map((mark) =>
    document.getElementById(mark.hash.slice(1))!,
  );
  const root = document.documentElement;
  let max = 0,
    travel = 0,
    thumbSize = 0,
    offset = 0;
  let positions: number[] = [];
  let animation = 0;
  let drag: { id: number; start: number; offset: number } | null = null;

  function measure() {
    offset = header.offsetHeight;
    max = Math.max(0, root.scrollHeight - innerHeight);
    const height = track.clientHeight;
    thumbSize = Math.min(
      height,
      Math.max(32, (height * innerHeight) / root.scrollHeight),
    );
    travel = height - thumbSize;
    positions = targets.map((el) =>
      el.id === "inicio" ? 0 : Math.max(0, el.offsetTop - offset),
    );
    thumb.style.height = thumbSize + "px";
    // Keep section markers clickable even in short landscape viewports.
    const gap = Math.max(0, Math.min(28, (height - 24) / (marks.length - 1)));
    let previous = 12 - gap;
    marks.forEach((mark, i) => {
      const end = height - 12 - gap * (marks.length - i - 1);
      const y = 12 + (height - 24) * clamp(positions[i] / (max || 1), 1);
      previous = Math.min(end, Math.max(y, previous + gap));
      mark.style.top = previous + "px";
    });
    root.classList.toggle("has-reading-rail", max > 0);
    update();
    schedule();
  }

  function update() {
    const fraction = clamp(scrollY / (max || 1), 1);
    thumb.style.transform = "translate3d(0," + fraction * travel + "px,0)";
    const value = String(Math.round(fraction * 100));
    if (track.getAttribute("aria-valuenow") !== value)
      track.setAttribute("aria-valuenow", value);
    back.classList.toggle("shown", scrollY > innerHeight * 0.6);
  }

  function cancel() {
    cancelAnimationFrame(animation);
    animation = 0;
  }
  function scrollToY(y: number, duration?: number, finish?: () => void) {
    stopWheel();
    cancel();
    const from = scrollY;
    const delta = clamp(y, max) - from;
    const ms =
      duration ?? 900 + 300 * Math.min(1, Math.abs(delta) / Math.max(1, max));
    const start = performance.now();
    function step(now: number) {
      const t =
        reduced.matches || Math.abs(delta) < 1 || !ms
          ? 1
          : clamp((now - start) / ms, 1);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      window.scrollTo({ top: from + delta * eased, behavior: "instant" });
      if (t < 1) animation = requestAnimationFrame(step);
      else {
        animation = 0;
        finish?.();
      }
    }
    step(start);
  }

  function anchor(e: MouseEvent) {
    if (
      e.defaultPrevented ||
      e.button ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      e.shiftKey
    )
      return;
    const link =
      e.target instanceof Element
        ? e.target.closest<HTMLAnchorElement>('a[href^="#"]')
        : null;
    if (!link) return;
    const stack = link.hash === "#stack" ? document.getElementById("stack") : null;
    const i = targets.findIndex((el) => el.id === (stack ? "sobre" : link.hash.slice(1)));
    if (i < 0) return;
    e.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    measure();
    const destination = stack ? scrollY + stack.getBoundingClientRect().top - offset : positions[i];
    scrollToY(destination, undefined, () => {
      if (e.detail === 0) {
        const focus = stack?.parentElement ?? targets[i];
        focus.tabIndex = -1;
        focus.focus({ preventScroll: true });
      }
      schedule();
    });
  }

  function down(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0 || !travel) return;
    const top = track.getBoundingClientRect().top;
    const y = e.clientY - top;
    const within = y - (travel * scrollY) / max;
    if (within >= 0 && within <= thumbSize) {
      e.preventDefault();
      track.focus({ preventScroll: true });
      track.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, start: top, offset: within };
    } else scrollToY((max * (y - thumbSize / 2)) / travel, 380);
  }
  function move(e: PointerEvent) {
    if (!drag || drag.id !== e.pointerId || !travel) return;
    const y = (max * (e.clientY - drag.start - drag.offset)) / travel;
    cancel();
    animation = requestAnimationFrame(() =>
      window.scrollTo({ top: clamp(y, max), behavior: "instant" }),
    );
  }
  function release() {
    drag = null;
  }
  function keyboard(e: KeyboardEvent) {
    const dest: Record<string, number> = {
      ArrowDown: scrollY + 48,
      ArrowUp: scrollY - 48,
      Home: 0,
      End: max,
      PageUp: scrollY - innerHeight + offset,
      PageDown: scrollY + innerHeight - offset,
    };
    if (Object.hasOwn(dest, e.key)) {
      e.preventDefault();
      scrollToY(dest[e.key], 140);
    }
  }
  const resize = new ResizeObserver(measure);
  resize.observe(document.body);
  targets.forEach(target => resize.observe(target));
  resize.observe(track);
  resize.observe(header);
  measure();
  const interrupt = [
    "pointerdown",
    "keydown",
    "wheel",
    "touchstart",
    "popstate",
    "resize",
  ] as const;
  interrupt.forEach((name) =>
    window.addEventListener(name, cancel, { capture: true, passive: true }),
  );
  document.addEventListener("click", anchor);
  track.addEventListener("pointerdown", down);
  track.addEventListener("pointermove", move);
  track.addEventListener("lostpointercapture", release);
  track.addEventListener("keydown", keyboard);
  return {
    update,
    destroy() {
      cancel();
      resize.disconnect();
      root.classList.remove("has-reading-rail");
      interrupt.forEach((name) =>
        window.removeEventListener(name, cancel, true),
      );
      document.removeEventListener("click", anchor);
      track.removeEventListener("pointerdown", down);
      track.removeEventListener("pointermove", move);
      track.removeEventListener("lostpointercapture", release);
      track.removeEventListener("keydown", keyboard);
    },
  };
}
