// Shared native scroll-pin utility using IntersectionObserver + rAF + passive listeners.
// Matches the viewport-gated sticky travel pattern used across Home sections.

export interface StickyProgressOptions {
  section: HTMLElement;
  pin: HTMLElement;
  sticky: HTMLElement;
  isEnabled: () => boolean;
  onProgress: (progress: number, inView: boolean) => void;
  fallbackStickyTop?: number;
}

export const clamp01 = (value: number): number =>
  Math.min(1, Math.max(0, value));

export interface StickyProgressHandle {
  update: () => void;
  destroy: () => void;
}

export function observeStickyProgress({
  section,
  pin,
  sticky,
  isEnabled,
  onProgress,
  fallbackStickyTop = 80,
}: StickyProgressOptions): StickyProgressHandle {
  let inView = false;
  let rafId = 0;

  const computeAndNotify = () => {
    if (!isEnabled()) {
      onProgress(1, inView);
      return;
    }
    const stickyTop =
      parseFloat(getComputedStyle(sticky).top) || fallbackStickyTop;
    const travel = pin.offsetHeight - sticky.offsetHeight;
    if (travel <= 0) {
      onProgress(1, inView);
      return;
    }
    const pinTop = pin.getBoundingClientRect().top;
    const p = clamp01((stickyTop - pinTop) / travel);
    onProgress(p, inView);
  };

  const scheduleUpdate = () => {
    if (rafId || !inView || !isEnabled()) return;
    rafId = window.requestAnimationFrame(() => {
      rafId = 0;
      computeAndNotify();
    });
  };

  let io: IntersectionObserver | null = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        section.classList.toggle("is-in-view", inView);
        if (inView) computeAndNotify();
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(section);
  } else {
    inView = true;
    section.classList.add("is-in-view");
  }

  const onRefresh = () => computeAndNotify();
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", onRefresh, { passive: true });

  computeAndNotify();

  return {
    update: computeAndNotify,
    destroy: () => {
      io?.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", onRefresh);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
  };
}
