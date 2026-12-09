import { MapPin } from "lucide-react";

import { portfolio } from "@/data/portfolio";
import type { Experience } from "@/data/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/section";
import { ContactLinks } from "@/components/contact-links";
import { ProjectCard } from "@/components/project-card";

export default function Home() {
  // Featured projects first, then the rest in the order you wrote them.
  const projects = [...portfolio.projects].sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured)
  );

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="pt-12 pb-10 sm:pt-20 sm:pb-14 lg:pt-28">
        <div className="text-muted-foreground mb-4 flex items-center gap-2 text-sm">
          <MapPin className="size-4" />
          {portfolio.location}
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {portfolio.name}
          {portfolio.nickname && (
            <span className="text-muted-foreground block text-2xl font-medium sm:text-3xl">
              aka {portfolio.nickname}
            </span>
          )}
        </h1>
        <p className="text-primary mt-4 font-mono text-sm sm:text-base">{portfolio.role}</p>
        <p className="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">
          {portfolio.intro}
        </p>

        <div className="border-primary/30 bg-accent/40 mt-6 inline-flex max-w-2xl items-start gap-2 rounded-lg border px-3 py-2 text-sm">
          <span className="relative mt-1.5 flex size-2 shrink-0">
            <span className="bg-primary absolute inline-flex size-full animate-ping rounded-full opacity-60" />
            <span className="bg-primary relative inline-flex size-2 rounded-full" />
          </span>
          {portfolio.availability}
        </div>

        <div className="mt-8">
          <ContactLinks size="lg" />
        </div>

        {/* Number tiles: 1 column on phone, 3 on tablet+ */}
        <dl className="mt-12 grid gap-3 sm:grid-cols-2">
          {portfolio.highlights.map((h) => (
            <div key={h.label} className="bg-card flex flex-col-reverse gap-1 rounded-xl border p-4">
              <dt className="text-muted-foreground text-sm">{h.label}</dt>
              <dd className="text-primary text-2xl font-bold">{h.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- ABOUT + LANGUAGES ---------- */}
      <Section id="about" eyebrow="About" title="Who I am">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="text-muted-foreground space-y-4 leading-relaxed">
            {portfolio.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Card className="h-fit gap-4">
            <CardHeader>
              <CardTitle>Languages I speak</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="divide-y">
                {portfolio.languages.map((l) => (
                  <li key={l.name} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                    <span className="font-medium">{l.name}</span>
                    <span className="text-muted-foreground text-right">{l.level}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* ---------- STACK ---------- */}
      <Section id="stack" eyebrow="Stack" title="What I work with">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.skillGroups.map((g) => (
            <Card key={g.title} className="gap-3">
              <CardHeader>
                <CardTitle>{g.title}</CardTitle>
                {g.note && <p className="text-muted-foreground text-sm">{g.note}</p>}
              </CardHeader>
              <CardContent className="flex flex-wrap gap-1.5">
                {g.skills.map((s) => (
                  <Badge key={s} variant="secondary" className="font-mono">
                    {s}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* ---------- PROJECTS ---------- */}
      <Section id="projects" eyebrow="Projects" title="Things I've built">
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      {/* ---------- EXPERIENCE + EDUCATION ---------- */}
      <Section id="experience" eyebrow="Experience" title="Where I've worked and studied">
        <div className="grid gap-10 lg:grid-cols-2">
          <Timeline title="Work" items={portfolio.experience} />
          <Timeline title="Education" items={portfolio.education} />
        </div>
      </Section>

      {/* ---------- CONTACT ---------- */}
      <Section id="contact" eyebrow="Contact" title="Get in touch">
        <Card className="bg-accent/30 border-primary/30">
          <CardContent className="space-y-6">
            <p className="max-w-2xl text-base leading-relaxed sm:text-lg">{portfolio.contactText}</p>
            <ContactLinks size="lg" />
          </CardContent>
        </Card>
      </Section>
    </>
  );
}

function Timeline({ title, items }: { title: string; items: Experience[] }) {
  return (
    <div>
      <h3 className="text-muted-foreground mb-4 font-mono text-sm tracking-widest uppercase">{title}</h3>
      <ol className="border-border space-y-8 border-l pl-6">
        {items.map((item) => (
          <li key={item.role + item.place} className="relative">
            <span className="bg-primary ring-background absolute top-1.5 -left-[29px] size-2.5 rounded-full ring-4" />
            <p className="text-muted-foreground font-mono text-xs">{item.period}</p>
            <h4 className="mt-1 font-semibold">{item.role}</h4>
            <p className="text-primary text-sm">{item.place}</p>
            <ul className="text-muted-foreground mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed">
              {item.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
