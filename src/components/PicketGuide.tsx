// PicketGuide (Dec 16, 2026): the site's helper figure, a friendly
// cartoon fence picket. On Fences Texas he wears a brown cowboy
// hat; the national site's Picket wears the red, white, and blue
// top hat. Same character otherwise, and the artwork is derived
// from the same poses with only the hat changed. The artwork
// ships as standalone SVG files under public/brand/ (one per
// pose, each about 3 to 5 KB, with the gentle bob, blink, and
// wave motion baked into the file itself), so this component adds
// no bundle weight. Poses:
//   greet     page heroes and welcome moments
//   cheer     encouragement moments
//   celebrate the estimate reveal and thank you moments
//   wave      small spots: the Ask Picket button and panel
// The character never appears inside the estimate document itself;
// it belongs in guidance, loading, empty, and encouragement moments.

export type PicketPose = "greet" | "cheer" | "celebrate" | "wave";

const ALT: Record<PicketPose, string> = {
  greet: "A friendly cartoon fence picket in a brown cowboy hat, waving hello",
  cheer: "A friendly cartoon fence picket in a brown cowboy hat, giving two thumbs up",
  celebrate:
    "A friendly cartoon fence picket in a brown cowboy hat, celebrating with both arms raised",
  wave: "A friendly cartoon fence picket in a brown cowboy hat, waving",
};

interface PicketGuideProps {
  pose?: PicketPose;
  className?: string;
  /** True when nearby text already carries the meaning. */
  decorative?: boolean;
  eager?: boolean;
}

const PicketGuide = ({
  pose = "greet",
  className = "h-28 w-auto",
  decorative = false,
  eager = false,
}: PicketGuideProps) => (
  <img
    src={`/brand/picket-${pose}.svg`}
    alt={decorative ? "" : ALT[pose]}
    aria-hidden={decorative || undefined}
    loading={eager ? "eager" : "lazy"}
    draggable={false}
    className={`select-none ${className}`}
  />
);

export default PicketGuide;
