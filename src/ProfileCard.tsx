import { desktopMotion } from "./usePortfolioMotion.ts";
import { useState, useEffect, useRef, type PointerEvent } from "react";
import { Braces, GitBranch, Check, Copy, AlertCircle } from "lucide-react";
import type { Portfolio } from "./data/portfolioData";

export function ProfileCard({ data }: { data: Portfolio }) {
  const card = useRef<HTMLDivElement>(null);
  const motion = useRef<MediaQueryList | null>(null);
  function tilt(event: PointerEvent<HTMLDivElement>) {
    const panel = card.current;
    if (
      !panel ||
      event.pointerType !== "mouse" ||
      !(motion.current ??= matchMedia(desktopMotion)).matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    panel.style.setProperty("--pitch", (0.5 - y) * 9 + "deg");
    panel.style.setProperty("--yaw", (x - 0.5) * 12 + "deg");
    panel.style.setProperty("--shine-x", x * 100 + "%");
    panel.style.setProperty("--shine-y", y * 100 + "%");
  }
  function reset() {
    for (const name of ["--pitch", "--yaw", "--shine-x", "--shine-y"])
      card.current?.style.removeProperty(name);
  }
  const profile = {
    [data.profile.name]: data.name,
    [data.profile.year]: data.birthYear,
    [data.profile.role]: data.role,
    [data.profile.focus]: data.focus,
    stack: data.mainStack,
    [data.profile.available]: data.available,
  };
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(""), 2000);
    return () => clearTimeout(timer);
  }, [feedback]);
  async function copyProfile() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(profile, null, 2));
      setFeedback(data.reading.copied);
    } catch {
      setFeedback(data.reading.error);
    }
  }
  const fields = Object.entries(profile);
  return (
    <div
      className="art tilt-stage"
      onPointerMove={tilt}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div ref={card} className="profile-card">
        <div className="editor-title">
          <span aria-hidden="true" className="traffic" />
          <Braces size={17} color="#ffcb71" /> {data.profile.file}
          <button
            className="copy-profile"
            aria-label={data.reading.copy}
            title={data.reading.copy}
            onClick={copyProfile}
          >
            {!feedback ? (
              <Copy size={16} />
            ) : feedback === data.reading.copied ? (
              <Check size={17} />
            ) : (
              <AlertCircle size={17} />
            )}
          </button>
        </div>
        <code>
          <span className="row">{"{"}</span>
          {fields.map(([key, value], index) => (
            <span className="row field" key={key}>
              <span className="property">"{key}"</span>:{" "}
              <span className={typeof value}>
                {JSON.stringify(value).replaceAll('","', '", "')}
              </span>
              {index < fields.length - 1 && ","}
            </span>
          ))}
          <span className="row">{"}"}</span>
        </code>
        <div className="editor-footer">
          <GitBranch size={14} /> main
          <span className="copy-feedback" role="status">
            {feedback}
          </span>
          <Check size={15} color="#59e1b2" className="ml-auto" /> JSON
        </div>
      </div>
    </div>
  );
}
