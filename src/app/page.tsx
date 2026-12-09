/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { MapPin } from "lucide-react";

import { portfolio } from "@/data/portfolio";
import type { Experience } from "@/data/types";
import { Section, Tag } from "@/components/section";
import { Window } from "@/components/window";
import { Greeting } from "@/components/greeting";
import { ProjectCard } from "@/components/project-card";
import { ContactWindow } from "@/components/contact-window";
import { LinkIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";

export default function Home() {
  const projects = [...portfolio.projects].sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured)
  );
  const initials = portfolio.name
    .split(" ")
    .map((w) => w[0])
    .join("");
  const extraLinks = portfolio.links.filter(
    (l) => ["linkedin", "github", "phone", "cv"].includes(l.type) && l.url.trim() !== ""
  );

  return (
    <>
      {/* ---------- 01 HERO ---------- */}
      <section id="home" className="pt-8 pb-12 sm:pt-14 lg:pt-20">
        <p className="label-mono text-muted-foreground mb-3 flex items-center gap-1.5 text-xs">
          <MapPin className="size-3.5" /> {portfolio.location}
        </p>
        <Greeting className="font-display mb-8 text-4xl leading-none uppercase sm:text-5xl lg:text-6xl" />

        <Window title="about_me.txt">
          <div className="grid grid-cols-[72px_1fr] gap-4 p-4 sm:grid-cols-[110px_1fr] sm:gap-5 sm:p-5">
            <div className="box bg-paper-2 grid aspect-square place-items-center overflow-hidden">
              {portfolio.photo ? (
                <img src={portfolio.photo} alt={portfolio.name} className="size-full object-cover" />
              ) : (
                <span className="font-display text-xl sm:text-2xl">{initials}</span>
              )}
            </div>
            <div className="min-w-0">
              <h1 className="text-xl font-semibold sm:text-2xl">
                {portfolio.name}
                {portfolio.nickname && (
                  <span className="text-muted-foreground font-normal"> · {portfolio.nickname}</span>
                )}
              </h1>
              <p className="label-mono text-muted-foreground mt-1 text-[11px] sm:text-xs">
                {portfolio.role} · {portfolio.location.split(",")[0]}
              </p>
              <p className="hand mt-3 hidden text-base sm:block lg:text-lg">{portfolio.heroLine}</p>
            </div>
            {/* On phones the handwritten line goes under the photo, full width */}
            <p className="hand col-span-2 text-base sm:hidden">{portfolio.heroLine}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 px-4 pb-4 sm:px-5 sm:pb-5">
            <Button variant="pressInk" size="press" asChild>
              <Link href="/#projects">See projects →</Link>
            </Button>
            <Button variant="press" size="press" asChild>
              <Link href="/#contact">Get in touch</Link>
            </Button>
          </div>
          <p className="label-mono flex items-start gap-2 border-t-2 px-4 py-2.5 text-[11px] sm:px-5">
            <span className="relative mt-1 flex size-2 shrink-0">
              <span className="bg-ink absolute inline-flex size-full animate-ping opacity-50" />
              <span className="bg-ink relative inline-flex size-2" />
            </span>
            {portfolio.availability}
          </p>
        </Window>
      </section>

      {/* ---------- 02 ABOUT ---------- */}
      <Section id="about" number="02" title="About">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="space-y-5 text-base leading-relaxed">
            {portfolio.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="flex flex-col gap-5">
            {portfolio.highlights.map((h) => (
              <div key={h.label} className="box p-4">
                <p className="font-display text-2xl">{h.value}</p>
                <p className="text-muted-foreground mt-1 text-sm">{h.label}</p>
              </div>
            ))}
            <Window title="outside_code.txt" bodyClassName="space-y-3 p-4 text-sm leading-relaxed">
              {portfolio.outsideCode.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Window>
          </div>
        </div>
      </Section>

      {/* ---------- 03 PROJECTS ---------- */}
      <Section id="projects" number="03" title="Projects">
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      {/* ---------- 04 STACK ---------- */}
      <Section id="stack" number="04" title="Stack">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {portfolio.skillGroups.map((g) => (
            <div key={g.title} className="box shadow-hard bg-paper">
              <h3 className="titlebar !py-1.5 !text-xs">{g.title}</h3>
              <div className="p-3">
                {g.note && <p className="text-muted-foreground mb-3 text-sm">{g.note}</p>}
                <div className="flex flex-wrap gap-1.5">
                  {g.skills.map((s) => (
                    <Tag key={s} className="!text-[11px]">
                      {s}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="box mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <span className="label-mono text-xs font-bold">Languages</span>
          {portfolio.languages.map((l) => (
            <span key={l.name} className="text-sm">
              {l.name} <span className="text-muted-foreground">{l.level.toLowerCase()}</span>
            </span>
          ))}
        </div>
      </Section>

      {/* ---------- 05 EXPERIENCE ---------- */}
      <Section id="experience" number="05" title="Experience">
        <div className="grid gap-12 lg:grid-cols-2">
          <Timeline title="Work" items={portfolio.experience} />
          <Timeline title="Education" items={portfolio.education} />
        </div>
      </Section>

      {/* ---------- 06 CONTACT ---------- */}
      <Section id="contact" number="06" title="Contact">
        <p className="hand mb-8 max-w-2xl text-lg sm:text-xl">{portfolio.contactText}</p>
        <div className="max-w-2xl">
          <ContactWindow />
        </div>
        {extraLinks.length > 0 && (
          <ul className="label-mono mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs">
            {extraLinks.map((l) => {
              const external = l.url.startsWith("http");
              return (
                <li key={l.type}>
                  <a
                    href={l.url}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-1.5 underline underline-offset-4"
                  >
                    <LinkIcon type={l.type} className="size-3.5" />
                    {l.type === "phone" ? l.url.replace("tel:", "") : l.label}
                    {external && " ↗"}
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </Section>
    </>
  );
}

function Timeline({ title, items }: { title: string; items: Experience[] }) {
  return (
    <div>
      <h3 className="label-mono mb-5 text-sm font-bold">{title}</h3>
      <ol className="space-y-8 border-l-2 pl-6">
        {items.map((item) => (
          <li key={item.role + item.place} className="relative">
            <span className="bg-ink absolute top-1 -left-[31px] size-2.5" aria-hidden="true" />
            <p className="label-mono text-muted-foreground text-[11px]">{item.period}</p>
            <h4 className="mt-1 font-semibold">{item.role}</h4>
            <p className="text-sm">{item.place}</p>
            <ul className="text-muted-foreground mt-3 list-[square] space-y-1.5 pl-4 text-sm leading-relaxed">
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
