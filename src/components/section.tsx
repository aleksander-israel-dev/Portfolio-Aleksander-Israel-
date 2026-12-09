import { cn } from "@/lib/utils";

// Shared wrapper: same spacing and heading style for every section.
export function Section({
  id,
  number,
  title,
  children,
  className,
}: {
  id: string;
  number: string; // e.g. "02"
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-14 sm:py-20", className)}>
      <div className="mb-8 flex items-end justify-between gap-4 border-b-2 pb-2">
        <h2 className="font-display text-2xl uppercase sm:text-3xl">{title}</h2>
        <span className="label-mono text-muted-foreground text-xs">{number}</span>
      </div>
      {children}
    </section>
  );
}

// Small boxed label, used for stack and status.
export function Tag({
  children,
  filled = false,
  className,
}: {
  children: React.ReactNode;
  filled?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "label-mono inline-block border-[1.5px] border-ink px-1.5 py-px text-[10px] break-words",
        filled && "bg-ink text-paper",
        className
      )}
    >
      {children}
    </span>
  );
}
