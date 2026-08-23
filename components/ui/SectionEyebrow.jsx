export default function SectionEyebrow({
  children,
  className = "",
  align = "start",
}) {
  const centered = align === "center";

  return (
    <p
      className={`type-eyebrow max-w-full min-w-0 flex-wrap items-center gap-x-4 gap-y-2 ${
        centered
          ? "mx-auto flex w-fit justify-center"
          : "inline-flex"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className="inline-block h-px w-8 shrink-0 bg-gold/85 sm:w-[50px]"
      />
      <span className="min-w-0">{children}</span>
    </p>
  );
}
