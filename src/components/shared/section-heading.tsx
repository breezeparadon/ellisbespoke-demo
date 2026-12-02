import { cn } from "@/lib/utils";

type Props = { id: string; eyebrow?: string; heading: string; align?: "left" | "center"; tone?: "ink" | "white"; className?: string };

/** Eyebrow (<p>) + the section's single <h2>. Pass `id` = `${sectionId}-title` for aria-labelledby. */
export function SectionHeading({ id, eyebrow, heading, align = "left", tone = "ink", className }: Props) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow ? <p className={cn("eyebrow mb-3", tone === "white" && "text-white/80")}>{eyebrow}</p> : null}
      <h2 id={id} className={cn("text-[clamp(2rem,3.6vw,3.25rem)]", tone === "white" ? "text-white" : "text-ink")}>
        {heading}
      </h2>
    </div>
  );
}
