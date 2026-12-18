export interface Reel {
  /** The code in the Instagram URL: instagram.com/reel/<id>/ */
  id: string;
  title: string;
  /** Account the reel is published on, without the @. */
  handle: string;
  /**
   * Optional original file in public/reels, e.g. "/reels/DSb2ywXDZIz.mp4".
   * With a file the card plays silently by itself. Without one it shows the cover
   * and opens the Instagram player.
   */
  video?: string;
  /** Instagram does not allow this one to play on other sites, so it opens there. */
  instagramOnly?: boolean;
}

export const reels: Reel[] = [
  { id: "DSbxHikjEid", title: "Revolt drinks", handle: "revoltdrink" },
  { id: "Dfhcy19S1cr", title: "Real estate, every city", handle: "jitendra.pareek.luxury.realty" },
  { id: "DSb2ywXDZIz", title: "Dhaasu, a delicious treat", handle: "dhaasufood" },
  { id: "Dg9t0ZpN6Tc", title: "Why not explore Europe?", handle: "skychoiceinternational" },
  { id: "DGIN1rpJdr8", title: "What ₹6 Cr gets you in Ahmedabad", handle: "elite_amdavad" },
  { id: "DTp3I97jNmC", title: "Financial literacy: mutual funds", handle: "thegrowthlab26" },
  { id: "Dg-cbSXyIbP", title: "Ready-to-move homes", handle: "propshort.official" },
  { id: "Dg5ZRq-Imsl", title: "On the road rally", handle: "maulikpatelofficial" },
  { id: "DSHoCgTj0Bx", title: "Subsince at Narayana Business School", handle: "subsince" },
  { id: "Dg2M8cSN44Q", title: "Study abroad", handle: "skychoiceinternational" },
  { id: "DSephvPEclm", title: "Festive season", handle: "solvexsolutions" },
  { id: "Dgz0rPJRypo", title: "Government work, explained", handle: "maulikpatelofficial" },
  { id: "DhC5fczRgk8", title: "India–US deal", handle: "maulikpatelofficial" },
  { id: "DU2h9tYk3_A", title: "Team day at the office", handle: "solvexsolutions", instagramOnly: true },
];
