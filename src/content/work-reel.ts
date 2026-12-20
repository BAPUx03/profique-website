import { cut, folder } from "./art";
import type { SizedImage } from "./types";

/** The moving summary on the home page: one kind of work at a time, eight pieces each. */
export interface ReelShot {
  word: string;
  note: string;
  href: string;
  /** Width of a square piece, in percent of the screen width. */
  size: number;
  /** Posters and screens get rounded corners and a soft shadow. */
  framed?: boolean;
  /** Logos sit on a white card. */
  paper?: boolean;
  pieces: SizedImage[];
}

const from = (images: SizedImage[], numbers: number[]) => numbers.map((number) => images[number - 1]);
const cover = (id: string): SizedImage => ({ src: `/reels/${id}.jpg`, alt: "", width: 360, height: 640 });

const samrat = folder("samrat", "");
const krinks = folder("krinks", "");
const revolt = folder("revoltnew", "");

export const workReel: ReelShot[] = [
  {
    word: "Packs",
    note: "Designed to be picked first.",
    href: "/work#packaging",
    size: 15,
    pieces: [cut("dhaasu-gulak"), cut("krinks-tomato"), cut("pb-tub"), cut("krinks-farali-blue"), cut("dhaasu-mood"), cut("sohar-violet"), cut("frylo-tyfoonz-3d"), cut("lagajjar-box")],
  },
  {
    word: "Posters",
    note: "One idea, one clear picture.",
    href: "/work#posters",
    size: 15,
    framed: true,
    pieces: [revolt[0], samrat[9], krinks[11], folder("golmol", "")[1], folder("dhaasu", "")[0], samrat[2], revolt[2], krinks[3]],
  },
  {
    word: "Brands",
    note: "A name, a face and a story to grow with.",
    href: "/work#logo-design",
    size: 11,
    framed: true,
    paper: true,
    pieces: [cut("sky-logo"), cut("pb-logo"), cut("gulaloo-group"), cut("jupi-logo-1"), cut("jhatpat-logo"), cut("jmj-logo"), cut("gulaloo-word"), cut("rangooba-group")],
  },
  {
    word: "Websites",
    note: "Fast, clear and easy on every phone.",
    href: "/work#websites",
    size: 13.5,
    framed: true,
    pieces: [...from(folder("web-propshort", ""), [1]), ...from(folder("web-jmj", ""), [1]), ...from(folder("web-dhaasu", ""), [1]), ...from(folder("web-tattva", ""), [1, 2]), ...from(folder("web-modtech", ""), [1]), ...from(folder("web-jmj", ""), [2]), ...from(folder("web-dhaasu", ""), [2])],
  },
  {
    word: "PR",
    note: "Stories that bring people closer.",
    href: "/pr",
    size: 15,
    framed: true,
    pieces: ["DSb2ywXDZIz", "DGIN1rpJdr8", "Dg9t0ZpN6Tc", "DSHoCgTj0Bx", "Dg-cbSXyIbP", "DTp3I97jNmC", "DSephvPEclm", "Dfhcy19S1cr"].map(cover),
  },
  {
    word: "Street",
    note: "Vans, signs and things people wear.",
    href: "/work#brands",
    size: 12.5,
    framed: true,
    pieces: [...from(folder("dhaasuvan", ""), [1, 3, 2]), ...from(folder("revoltenergy", ""), [3, 4]), ...from(folder("gulaloo", ""), [4, 7, 10])],
  },
];
