import { EMBLEM_FRAME, EMBLEM_LAYERS } from "@/lib/emblem";

/** Still emblem in vector form, with some of its layers left out if asked. */
export default function Emblem({ without = [], className = "" }) {
  return (
    <svg
      viewBox={`0 0 ${EMBLEM_FRAME.width} ${EMBLEM_FRAME.height}`}
      className={className}
      fill="#C8A951"
      aria-hidden="true"
    >
      {Object.entries(EMBLEM_LAYERS)
        .filter(([name]) => !without.includes(name))
        .map(([name, paths]) => (
          <g key={name}>
            {paths.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        ))}
    </svg>
  );
}
