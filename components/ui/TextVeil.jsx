import { cn } from "@/lib/utils";

/**
 * Local radial veil behind reading text.
 * Sits above the global weave, below the type — formless fade, never a hard plate.
 */
export default function TextVeil({
  children,
  className = "",
  tone = "abyss",
  size = "copy",
  center = false,
  as: Tag = "div",
  ...rest
}) {
  return (
    <Tag
      className={cn(
        "text-veil",
        `text-veil--${tone}`,
        `text-veil--${size}`,
        center && "text-veil--center",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
