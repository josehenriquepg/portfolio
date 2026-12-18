import { useRef, useState, type Touch, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  portfolios,
  type Language,
  type ProjectImage,
} from "./data/portfolioData.ts";

type Props = { images: ProjectImage[]; name: string; lang: Language };

export function ProjectGallery({ images, name, lang }: Props) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<Touch | null>(null);
  const ui = portfolios[lang].gallery;
  const label = images[index].labels[lang];

  function move(step: number) {
    setIndex((current) => (current + step + images.length) % images.length);
  }

  function swipe(event: TouchEvent) {
    const origin = start.current;
    start.current = null;
    if (!origin || event.touches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - origin.clientX;
    if (
      Math.abs(dx) < 36 ||
      Math.abs(dx) <= Math.abs(end.clientY - origin.clientY)
    )
      return;
    if (event.cancelable) event.preventDefault();
    move(dx < 0 ? 1 : -1);
  }

  function slides(expanded: boolean) {
    const pictures = images.map((image, i) => (
      <img
        key={image.src}
        src={image.src}
        alt={image.labels[lang]}
        aria-hidden={i !== index}
        loading="lazy"
        draggable={false}
      />
    ));
    return (
      <div
        className="gallery-stage"
        onTouchStart={(e) => {
          start.current = e.touches.length === 1 ? e.touches[0] : null;
        }}
        onTouchCancel={() => {
          start.current = null;
        }}
        onTouchEnd={swipe}
      >
        {expanded ? (
          pictures
        ) : (
          <button
            className="gallery-open"
            aria-label={ui.open + " · " + label}
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            {pictures}
          </button>
        )}
        {images.length > 1 && (
          <>
            <button
              className="gallery-prev"
              aria-label={ui.prev}
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            <button
              className="gallery-next"
              aria-label={ui.next}
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
            <div className="gallery-dots">
              {images.map((image, i) => (
                <button
                  key={image.src}
                  onClick={() => setIndex(i)}
                  aria-label={image.labels[lang]}
                  aria-current={i === index ? "true" : undefined}
                />
              ))}
            </div>
          </>
        )}
        <span className="sr-only" aria-live="polite">
          {label} ({index + 1}/{images.length})
        </span>
      </div>
    );
  }

  return (
    <div
      className="project-gallery"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          move(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      {slides(false)}
      <dialog
        ref={dialog}
        aria-label={name}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <div className="gallery-title">
            <span>
              {label} · {index + 1}/{images.length}
            </span>
            <button
              aria-label={ui.close}
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          {slides(true)}
        </div>
      </dialog>
    </div>
  );
}
