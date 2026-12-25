"use client";

import Image from "next/image";
import { useState } from "react";
import { Pack3D } from "@/components/sections/shared/Pack3D";
import type { Pack } from "@/content/types";

/**
 * "Pick it up": the brand's packs, one at a time, as something to hold. The stage takes the colour of the chosen pack.
 * Tubs and canisters are photos of round packs, so every pack here is shown as its front on a pouch that tilts.
 */
export function PackStage({ packs, brand }: { packs: Pack[]; brand: string }) {
  const [index, setIndex] = useState(0);
  const pack = packs[index];

  return (
    <section data-chapter="Pick it up" className="container pb-(--section-space)">
      <div className="grid overflow-hidden rounded-[28px] transition-colors duration-700 ease-brand md:grid-cols-12" style={{ background: pack.background }}>
        <div className="relative aspect-square md:col-span-7 md:aspect-auto md:min-h-[78svh]">
          <Pack3D
            key={pack.src}
            kind="pouch"
            src={pack.src}
            width={pack.width}
            height={pack.height}
            label={pack.alt}
            fallback={<Image src={pack.src} alt="" fill sizes="(min-width: 768px) 58vw, 100vw" className="object-contain p-[12%]" />}
            className="size-full"
          />
        </div>
        <div className="flex flex-col justify-between gap-8 bg-brand-black p-7 md:col-span-5 md:p-12">
          <div>
            <p className="pf-label text-brand-lime">Pick it up</p>
            <h2 className="mt-4 text-[clamp(36px,4.4vw,64px)]">{pack.name}</h2>
            <p className="mt-4 max-w-[40ch] text-brand-white/75">
              Drag the pack to turn it. On a phone, pinch to bring it closer. {packs.length > 1 ? `${packs.length} ${brand} packs to try.` : ""}
            </p>
          </div>
          {packs.length > 1 ? (
            <ul aria-label={`${brand} packs`} className="grid grid-cols-4 gap-3 sm:grid-cols-5">
              {packs.map((item, itemIndex) => (
                <li key={item.src}>
                  <button
                    type="button"
                    aria-pressed={itemIndex === index}
                    aria-label={item.name}
                    onClick={() => setIndex(itemIndex)}
                    className={`relative block aspect-square w-full cursor-pointer overflow-hidden rounded-[14px] outline-offset-2 transition-[scale,box-shadow] duration-normal ease-brand hover:scale-105 ${
                      itemIndex === index ? "shadow-[0_0_0_2px_var(--brand-lime)]" : ""
                    }`}
                    style={{ background: item.background }}
                  >
                    <Image src={item.src} alt="" fill sizes="90px" className="object-contain p-[14%]" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
