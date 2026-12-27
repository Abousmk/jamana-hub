/** Letter-by-letter roll on hover, used by the overlay navigation. */
export default function TextRoll({ text }) {
  return (
    <span className="text-roll">
      {Array.from(text).map((char, i) => (
        <span key={`${char}-${i}`} className="text-roll-char" style={{ "--i": i }}>
          <span>{char === " " ? "\u00A0" : char}</span>
          <span aria-hidden="true">{char === " " ? "\u00A0" : char}</span>
        </span>
      ))}
    </span>
  );
}
