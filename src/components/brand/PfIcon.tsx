interface PfIconProps {
  ring?: string;
  /** Thickness of the ring. Small icons need a thicker one to stay visible. */
  weight?: number;
  /** A tick in place of the pF, for something that worked. */
  check?: boolean;
  className?: string;
}

/** The studio icon: a lime disc, one hand-drawn ring and the pF. The parts carry data attributes so a scene can draw them. */
export function PfIcon({ ring = "#0b0b0b", weight = 26, check = false, className = "" }: PfIconProps) {
  return (
    <svg viewBox="0 0 1612 1524" aria-hidden="true" className={`overflow-visible ${className}`}>
      <circle data-icon-disc cx="962" cy="638" r="638" fill="#d7ff00" />
      <path
        data-icon-ring
        pathLength="1"
        d="M38 1196C-20 830 60 545 205 385C350 195 570 108 792 108C1090 108 1380 285 1560 577C1600 860 1535 1090 1385 1270C1250 1430 1070 1497 868 1497C630 1497 430 1395 300 1200C185 1030 145 830 161 610"
        fill="none"
        stroke={ring}
        strokeWidth={weight}
      />
      {check ? (
        <path data-icon-check pathLength="1" d="M690 650L890 850L1250 440" fill="none" stroke="#0b0b0b" strokeWidth="96" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path
          data-icon-mark
          d="M566 825L603 578C615 500 685 444 773 444C872 444 949 515 949 603C949 640 935 672 909 698L922 700C948 704 965 688 969 660L1003 452C1013 395 1062 362 1118 370L1305 399C1338 405 1357 430 1357 460C1357 500 1322 528 1285 522L1131 498C1120 496 1113 501 1111 512L1102 575L1226 594C1253 598 1272 621 1272 648C1272 682 1242 708 1209 703L1083 683L1079 706C1068 775 1010 820 932 810L746 781C730 778 723 766 726 746L731 716C735 690 752 678 780 678C818 678 842 652 842 619C842 583 815 555 779 555C746 555 719 578 714 612L678 838C673 868 650 884 624 884C588 884 562 857 566 825Z"
          fill="#0b0b0b"
        />
      )}
    </svg>
  );
}
