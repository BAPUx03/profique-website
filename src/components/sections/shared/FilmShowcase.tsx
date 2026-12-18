"use client";

import { useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LoopingVideo } from "@/components/ui/LoopingVideo";
import { MediaDialog } from "@/components/ui/MediaDialog";
import type { Film } from "@/content/types";

const filmPath = (id: string, suffix: string) => `/work/films/${id}${suffix}`;

function FilmCard({ film, onOpen }: { film: Film; onOpen: () => void }) {
  const landscape = film.format === "landscape";
  return (
    <button
      type="button"
      onClick={onOpen}
      data-cursor="view"
      data-cursor-label="Play"
      className="group block w-full cursor-pointer text-left"
    >
      <span className={`relative block overflow-hidden rounded-[24px] bg-surface ${landscape ? "aspect-video" : "aspect-[9/16]"}`}>
        <span className="absolute inset-0 transition-[scale] duration-reveal ease-brand group-hover:scale-[1.04]">
          <LoopingVideo src={filmPath(film.id, "-loop.mp4")} poster={filmPath(film.id, ".webp")} />
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-full bg-brand-lime text-brand-black transition-[scale] duration-normal ease-brand group-hover:scale-110"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
            <path d="M8 5v14l11-7Z" />
          </svg>
        </span>
      </span>
      <span className="mt-4 block font-semibold leading-[1.35]">
        <span className="sr-only">Play film: </span>
        {film.title}
      </span>
      <span className="block text-[15px] text-muted">{film.client}</span>
    </button>
  );
}

interface FilmShowcaseProps {
  films: Film[];
  title: string;
  intro?: string;
  index?: string;
  id?: string;
}

/** Silent previews play by themselves. A tap opens the full film with sound. */
export function FilmShowcase({ films, title, intro, index, id }: FilmShowcaseProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const open = openIndex === null ? null : films[openIndex];
  const landscape = films.filter((film) => film.format === "landscape");
  const portrait = films.filter((film) => film.format === "portrait");
  const card = (film: Film) => <FilmCard film={film} onOpen={() => setOpenIndex(films.indexOf(film))} />;

  return (
    <section id={id} className="container scroll-mt-20 py-[clamp(80px,11vw,160px)]">
      {index ? <SectionLabel index={index}>Films</SectionLabel> : null}
      <h2 className={index ? "mt-6" : ""}>{title}</h2>
      {intro ? <p className="mt-4 max-w-[48ch] text-brand-white/80">{intro}</p> : null}
      {landscape.length > 0 ? (
        <ul className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-2">
          {landscape.map((film, position) => (
            <li key={film.id} className={position === 0 && landscape.length % 2 === 1 ? "md:col-span-2" : ""}>
              {card(film)}
            </li>
          ))}
        </ul>
      ) : null}
      {portrait.length > 0 ? (
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
          {portrait.map((film) => (
            <li key={film.id}>{card(film)}</li>
          ))}
        </ul>
      ) : null}
      {open && openIndex !== null ? (
        <MediaDialog
          title={`${open.title}, ${open.client}`}
          kind="film"
          wide={open.format === "landscape"}
          onStep={(by) => setOpenIndex((openIndex + by + films.length) % films.length)}
          onClose={() => setOpenIndex(null)}
        >
          <video
            key={open.id}
            src={filmPath(open.id, ".mp4")}
            poster={filmPath(open.id, ".webp")}
            controls
            autoPlay
            playsInline
            className={`w-full rounded-[24px] bg-brand-black object-contain ${
              open.format === "landscape" ? "aspect-video" : "h-[min(700px,calc(100dvh-170px))]"
            }`}
          />
        </MediaDialog>
      ) : null}
    </section>
  );
}
