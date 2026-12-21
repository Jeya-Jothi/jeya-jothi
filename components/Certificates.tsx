"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  type Variants,
} from "motion/react";
import { CERTIFICATES, type Certificate } from "@/lib/certificates";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Tone = "red" | "white";

const TONES: Record<
  Tone,
  {
    tile: string;
    glow: string;
    title: string;
    muted: string;
    eyebrow: string;
    chip: string;
    cta: string;
    ghost: string;
    frame: string;
  }
> = {
  red: {
    tile: "bento-tile--red bg-sceptre-950 border-sceptre-950",
    glow: "rgb(255 255 255 / 0.14)",
    title: "text-white",
    muted: "text-sceptre-200",
    eyebrow: "text-sceptre-200",
    chip: "border-white/25 bg-white/10 text-white",
    cta: "bg-white text-sceptre-700 hover:bg-sceptre-100",
    ghost: "border-white/30 text-white hover:bg-white hover:text-sceptre-700",
    frame: "border-white/15 bg-white",
  },
  white: {
    tile: "",
    glow: "rgb(132 0 22 / 0.09)",
    title: "text-ink",
    muted: "text-sceptre-700",
    eyebrow: "",
    chip: "border-sceptre-200 bg-sceptre-50 text-sceptre-700",
    cta: "bg-ink text-white hover:bg-sceptre-700",
    ghost:
      "border-sceptre-200 text-sceptre-700 hover:border-sceptre-600 hover:bg-sceptre-600 hover:text-white",
    frame: "border-sceptre-100 bg-sceptre-50",
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 48 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, delay: i * 0.1 },
  }),
};

/* ---------- Small building blocks ---------- */

function Icon({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

const EXPAND = "M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7";
const ARROW = "M7 17 17 7M8 7h9v9";
const DOWNLOAD = "M12 3v12m0 0 5-5m-5 5-5-5M4 21h16";

function RevealText({ text }: { text: string }) {
  return (
    <motion.span
      aria-label={text}
      className="block"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="-my-[0.25em] mr-[0.25em] inline-block overflow-hidden py-[0.25em] align-bottom"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%" },
              show: {
                y: "0%",
                transition: { duration: 0.9, ease: EASE, delay: i * 0.08 },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Tile with a soft light that follows the pointer (same as Skills). */
function Tile({ tone, children }: { tone: Tone; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const t = TONES[tone];

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={`bento-tile ${t.tile} group h-full p-4 sm:p-5`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), ${t.glow}, transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}

/* ---------- Card ---------- */

function CertCard({
  cert,
  index,
  onOpen,
}: {
  cert: Certificate;
  index: number;
  onOpen: (i: number) => void;
}) {
  const featured = index === 0;
  const t = TONES[featured ? "red" : "white"];

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className={featured ? "sm:col-span-2 lg:col-span-2" : "lg:col-span-2"}
    >
      <Tile tone={featured ? "red" : "white"}>
        <div className="relative z-10 flex h-full flex-col">
          {/* Certificate preview: whole certificate is visible (object-contain) */}
          <button
            type="button"
            onClick={() => onOpen(index)}
            aria-label={`View ${cert.title} larger`}
            className={`group/img relative block w-full overflow-hidden rounded-2xl border ${t.frame} ${
              featured
                ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-[4/3]"
                : "aspect-[4/3]"
            } focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sceptre-400`}
          >
            <Image
              src={cert.image}
              alt={`${cert.title} certificate awarded to Jeya Jothi`}
              fill
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 50vw, 33vw"
              className="object-contain p-2 transition-transform duration-500 ease-out group-hover/img:scale-[1.04]"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-ink/85 px-3 py-1.5 text-xs text-white opacity-100 backdrop-blur transition-opacity duration-300 sm:opacity-0 sm:group-hover/img:opacity-100"
            >
              <Icon d={EXPAND} className="size-3.5" />
              View
            </span>
          </button>

          <div className="mt-5 flex flex-1 flex-col px-1 pb-1 sm:px-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`eyebrow ${t.eyebrow}`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className={`rounded-full border px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] ${t.chip}`}
              >
                {cert.date}
              </span>
            </div>

            <h3
              className={`mt-4 text-balance text-xl sm:text-2xl ${t.title} ${
                featured ? "lg:text-[1.75rem]" : ""
              }`}
            >
              {cert.title}
            </h3>
            {cert.issuer && (
              <p className={`mt-2 text-sm sm:text-base ${t.muted}`}>
                {cert.issuer}
              </p>
            )}

            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              <button
                type="button"
                onClick={() => onOpen(index)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-colors ${t.cta}`}
              >
                View certificate
                <Icon d={EXPAND} className="size-4" />
              </button>
              {cert.verifyHref && (
                <a
                  href={cert.verifyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm transition-colors ${t.ghost}`}
                >
                  Verify
                  <Icon d={ARROW} className="size-4" />
                </a>
              )}
              {cert.pdf && (
                <a
                  href={cert.pdf}
                  download
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm transition-colors ${t.ghost}`}
                >
                  PDF
                  <Icon d={DOWNLOAD} className="size-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </Tile>
    </motion.article>
  );
}

/* ---------- Lightbox ---------- */

function Lightbox({
  index,
  onClose,
  onStep,
}: {
  index: number;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
}) {
  const cert = CERTIFICATES[index];
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onStep]);

  const btn =
    "grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition-colors hover:bg-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sceptre-300";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title}, certificate ${index + 1} of ${CERTIFICATES.length}`}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink/95 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.div
        key={cert.id}
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="relative h-[70svh] w-[min(94vw,72rem)] overflow-hidden rounded-2xl bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={cert.image}
          alt={`${cert.title} certificate awarded to Jeya Jothi`}
          fill
          sizes="94vw"
          className="object-contain"
          priority
        />
      </motion.div>

      <div
        className="mt-4 flex w-[min(94vw,72rem)] items-center justify-between gap-4 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate text-base sm:text-lg">{cert.title}</p>
          <p className="eyebrow text-sceptre-300">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(CERTIFICATES.length).padStart(2, "0")}
            {cert.issuer ? ` · ${cert.issuer}` : ""}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous certificate"
            className={btn}
          >
            <Icon d={ARROW} className="size-5 -rotate-[135deg]" />
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Next certificate"
            className={btn}
          >
            <Icon d={ARROW} className="size-5 rotate-45" />
          </button>
        </div>
      </div>

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className={`${btn} absolute right-4 top-4`}
      >
        <Icon d="M6 6l12 12M18 6 6 18" className="size-5" />
      </button>
    </motion.div>
  );
}

/* ---------- Section ---------- */

export default function Certificates() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpen((i) =>
        i === null ? i : (i + dir + CERTIFICATES.length) % CERTIFICATES.length,
      ),
    [],
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="certificates"
        aria-labelledby="certificates-title"
        className="scroll-mt-20 bg-white pb-20 pt-4 sm:pb-28 sm:pt-8 lg:pb-36 lg:pt-12"
      >
        <div className="container-page">
          <header className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Certificates</p>
              <h2
                id="certificates-title"
                className="mt-4 text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-[-0.04em] text-ink"
              >
                <RevealText text="Always learning" />
              </h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
              className="max-w-sm text-pretty text-sceptre-700 sm:text-lg"
            >
              Courses and programs I&apos;ve completed to keep my skills sharp.
            </motion.p>
          </header>

          <div className="bento-grid">
            {CERTIFICATES.map((cert, i) => (
              <CertCard key={cert.id} cert={cert} index={i} onOpen={setOpen} />
            ))}
          </div>
        </div>

        <AnimatePresence>
          {open !== null && (
            <Lightbox index={open} onClose={close} onStep={step} />
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}
