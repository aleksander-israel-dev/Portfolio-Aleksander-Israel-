import { cn } from "@/lib/utils";

// The three little squares on the right of a title bar (decoration only).
export function WindowButtons() {
  return (
    <span className="flex gap-[3px]" aria-hidden="true">
      <span className="size-2.5 border-[1.5px] border-paper" />
      <span className="size-2.5 border-[1.5px] border-paper" />
      <span className="bg-paper size-2.5 border-[1.5px] border-paper" />
    </span>
  );
}

// A retro "window": black title bar on top, thick frame around the content.
// Used for menu.exe, about_me.txt, new_message.eml and more.
export function Window({
  title,
  icon,
  children,
  className,
  bodyClassName,
  shadow = true,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  shadow?: boolean;
}) {
  return (
    <div className={cn("box bg-paper flex flex-col", shadow && "shadow-hard", className)}>
      <div className="titlebar">
        <span className="flex items-center gap-1.5 truncate">
          {icon}
          {title}
        </span>
        <WindowButtons />
      </div>
      <div className={cn("flex-1", bodyClassName)}>{children}</div>
    </div>
  );
}
