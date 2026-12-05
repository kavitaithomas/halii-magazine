"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/lib/hooks";

interface BioProps {
  src: string;
  name: string;
  role?: string;
  paragraphs: string[]; // the bio text, one string per paragraph
  // Optional: set this to skip auto-detection and avoid any layout shift on load
  orientation?: "portrait" | "landscape";
}

// Collapsed card height on desktop. Every side-by-side card shares it,
// so the photo and text always fill the same area.
const CARD_H = "md:h-72 lg:h-80";

export default function Bio({
  src,
  name,
  role,
  paragraphs,
  orientation,
}: BioProps) {
  const [ratio, setRatio] = useState<number | null>(null); // photo width / height
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState(0); // lines of text that fit beside the photo
  const [bodyWidth, setBodyWidth] = useState(0);
  const [truncated, setTruncated] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const bodyRef = useRef<HTMLDivElement>(null);
  const clampRef = useRef<HTMLParagraphElement>(null);

  const layout =
    orientation ?? (ratio !== null && ratio >= 1 ? "landscape" : "portrait");
  const isPortrait = layout === "portrait";
  const aspect = ratio ?? (isPortrait ? 4 / 5 : 3 / 2);

  // Portrait: text beside the photo. Landscape: text beneath.
  // Only the side-by-side layout on desktop gets the fixed height + "Read more".
  const canClamp = isPortrait && isDesktop;
  const clamped = canClamp && !open;

  // Work out how many lines fit in the space left next to the photo
  useEffect(() => {
    if (!clamped) return;
    const body = bodyRef.current;
    const p = clampRef.current;
    if (!body || !p) return;

    const measure = () => {
      const lineHeight = parseFloat(getComputedStyle(p).lineHeight);
      if (!lineHeight) return;
      setLines(Math.max(1, Math.floor(body.clientHeight / lineHeight)));
      setBodyWidth(body.clientWidth);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(body);
    return () => ro.disconnect();
  }, [clamped]);

  // Is the text actually cut off? (only then do we show "Read more")
  useEffect(() => {
    const p = clampRef.current;
    if (!clamped || !p || !lines) return;
    setTruncated(p.scrollHeight > p.clientHeight + 1);
  }, [clamped, lines, bodyWidth]);

  return (
    <article
      className={`flex flex-col gap-6 md:gap-8 ${
        isPortrait ? `md:flex-row ${open ? "" : CARD_H}` : ""
      }`}
    >
      {/* Photo — fills the card height; its width follows the photo's shape */}
      <div
        className={`relative w-full ${
          isPortrait
            ? `max-w-sm mx-auto md:w-auto md:max-w-[45%] md:mx-0 md:shrink-0 ${CARD_H}`
            : ""
        }`}
        style={{ aspectRatio: aspect }}
      >
        <Image
          src={src}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 30vw"
          className="object-cover"
          onLoad={(e) => {
            const { naturalWidth, naturalHeight } = e.currentTarget;
            setRatio(naturalWidth / naturalHeight);
          }}
        />
      </div>

      {/* Text */}
      <div
        className={
          isPortrait ? "flex flex-col min-w-0 md:flex-1" : "w-full max-w-2xl"
        }
      >
        <div className="shrink-0">
          <h2
            className="font-coterie text-red-950 uppercase leading-tight"
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.6rem)" }}
          >
            {name}
          </h2>
          {role && (
            <p className="font-serif text-xs uppercase tracking-widest text-pink-900 mt-1">
              {role}
            </p>
          )}
        </div>

        {/* Collapsed: fills the leftover space and ends in "…".
            Open (or mobile / landscape): full text in paragraphs. */}
        <div
          ref={bodyRef}
          className={`mt-4 font-serif text-black leading-relaxed text-base ${
            isPortrait && !open ? "md:flex-1 md:min-h-0 md:overflow-hidden" : ""
          }`}
        >
          {clamped ? (
            <p
              ref={clampRef}
              style={
                lines
                  ? {
                      display: "-webkit-box",
                      WebkitBoxOrient: "vertical",
                      WebkitLineClamp: lines,
                      overflow: "hidden",
                    }
                  : undefined
              }
            >
              {paragraphs.join(" ")}
            </p>
          ) : (
            <div className="space-y-3">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}
        </div>

        {canClamp && (truncated || open) && (
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="mt-3 self-start shrink-0 font-serif text-xs uppercase tracking-widest text-pink-900 hover:underline underline-offset-4"
          >
            {open ? "Show less ↑" : "Read more ↓"}
          </button>
        )}
      </div>
    </article>
  );
}
