import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import type { Language } from "./data/portfolioData.ts";

const options = [
  { value: "pt-BR", label: "Português (Brasil)" },
  { value: "en", label: "English" },
] as const;

type Props = {
  lang: Language;
  label: string;
  onChange: (next: Language) => void;
};

export function LanguageMenu({ lang, label, onChange }: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const current = options.findIndex((option) => option.value === lang);
  const code = lang === "en" ? "EN" : "PT-BR";

  useEffect(() => {
    if (index !== null) items.current[index]?.focus({ preventScroll: true });
  }, [index]);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setIndex(null);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function close() {
    setIndex(null);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <div
      className="language"
      ref={root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIndex(null);
      }}
      onKeyDown={(event) => {
        const last = options.length - 1;
        switch (event.key) {
          case "ArrowDown":
            setIndex(index === null ? 0 : (index + 1) % options.length);
            break;
          case "ArrowUp":
            setIndex(index === null ? last : (index + last) % options.length);
            break;
          case "Home":
            if (!open) return;
            setIndex(0);
            break;
          case "End":
            if (!open) return;
            setIndex(last);
            break;
          case "Escape":
            if (!open) return;
            close();
            break;
          default:
            return;
        }
        event.preventDefault();
        event.stopPropagation();
      }}
    >
      <button
        type="button"
        className="language-trigger"
        ref={trigger}
        aria-label={label + ", " + code}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={id}
        onClick={() => setIndex(open ? null : current)}
      >
        <Globe size={16} aria-hidden="true" />
        {code}
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      <div
        id={id}
        role="menu"
        aria-label={label}
        hidden={!open}
        className="language-menu"
      >
        {options.map((option, i) => (
          <button
            key={option.value}
            type="button"
            ref={(node) => {
              items.current[i] = node;
            }}
            role="menuitemradio"
            aria-checked={lang === option.value}
            tabIndex={-1}
            lang={option.value}
            onClick={() => {
              close();
              if (lang !== option.value) onChange(option.value);
            }}
          >
            {option.label}
            {lang === option.value && <Check size={16} aria-hidden="true" />}
          </button>
        ))}
      </div>
    </div>
  );
}
