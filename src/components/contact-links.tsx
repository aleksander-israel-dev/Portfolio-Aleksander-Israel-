import { portfolio } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { LinkIcon } from "@/components/icons";

// Shows every link from portfolio.ts that has a url. Empty urls are skipped.
export function ContactLinks({ size = "default" }: { size?: "default" | "lg" }) {
  const links = portfolio.links.filter((l) => l.url.trim() !== "");

  if (links.length === 0) {
    return (
      <p className="text-muted-foreground text-sm">
        Add your links in <code className="font-mono">src/data/portfolio.ts</code> and they will show up here.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link, i) => {
        const external = link.url.startsWith("http");
        return (
          <Button key={link.type + link.url} variant={i === 0 ? "default" : "outline"} size={size} asChild>
            <a
              href={link.url}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              <LinkIcon type={link.type} className="size-4" />
              {link.label}
            </a>
          </Button>
        );
      })}
    </div>
  );
}
