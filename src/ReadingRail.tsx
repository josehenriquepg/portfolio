import { ArrowUp } from "lucide-react";
import type { Portfolio } from "./data/portfolioData";

export function ReadingRail({
  data,
  active,
}: {
  data: Portfolio;
  active: string;
}) {
  const { sobre, stack, experiencia, projetos, contato } = data.nav;
  const labels = {
    inicio: data.reading.home,
    sobre: sobre + " · " + stack,
    experiencia,
    projetos,
    contato,
  };
  return (
    <>
      <aside className="reading-rail" aria-label={data.reading.scroll}>
        <div
          className="reading-track"
          role="scrollbar"
          tabIndex={0}
          aria-controls="portfolio"
          aria-label={data.reading.scroll}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
        >
          <div className="reading-thumb" />
        </div>
        {Object.entries(labels).map(([id, label]) => (
          <a
            key={id}
            className="reading-mark"
            href={"#" + id}
            aria-current={id === (active === "stack" ? "sobre" : active) ? "location" : undefined}
            aria-label={label}
          >
            <span>{label}</span>
          </a>
        ))}
      </aside>
      <a
        className="return-top"
        href="#inicio"
        aria-label={data.ui.top}
        title={data.ui.top}
      >
        <ArrowUp size={19} />
      </a>
    </>
  );
}
