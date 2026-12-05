"use client";

import Image from "next/image";
import { StackIcon } from "@/components/StackIcon";
import type { StackItem } from "@/data/stack";
import { cn } from "@/lib/utils";

type HeroPortraitProps = {
  className?: string;
};

const orbitPills: Array<{
  label: string;
  icon: StackItem["icon"];
  className: string;
}> = [
  { label: "React", icon: "react", className: "left-[2%] top-[18%]" },
  { label: "Next.js", icon: "nextdotjs", className: "right-[-2%] top-[14%]" },
  { label: "TypeScript", icon: "typescript", className: "left-[-4%] top-[52%]" },
  { label: "Tailwind", icon: "tailwindcss", className: "right-[-6%] top-[48%]" },
  { label: "Cursor", icon: "cursor", className: "left-[10%] bottom-[8%]" },
  { label: "Vercel", icon: "vercel", className: "right-[8%] bottom-[6%]" },
];

export function HeroPortrait({ className }: HeroPortraitProps) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[24rem] lg:max-w-none", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.38)_0%,rgba(234,88,12,0.16)_42%,transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2%] rounded-full border border-primary/40 shadow-[0_0_60px_rgba(245,158,11,0.24)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-2%] rounded-full border border-secondary/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-8%] rounded-full border border-primary/10"
      />

      <div className="relative mx-auto aspect-square w-[78%] overflow-hidden rounded-full border border-border/70 bg-surface shadow-[0_28px_80px_rgba(15,17,21,0.55)]">
        <Image
          src="/about/gustavo-bensi.webp"
          alt="Gustavo Bensi, fundador da Bensi Labs"
          fill
          priority
          quality={78}
          sizes="(max-width: 1024px) 70vw, 28rem"
          className="object-cover object-[center_20%]"
        />
      </div>

      {orbitPills.map((pill) => (
        <div
          key={pill.label}
          className={cn(
            "absolute z-10 hidden items-center gap-2 rounded-full border border-border/80 bg-surface/90 px-3 py-1.5 shadow-[0_10px_30px_rgba(15,17,21,0.45)] backdrop-blur-sm md:inline-flex",
            pill.className,
          )}
        >
          <StackIcon icon={pill.icon} className="size-4" />
          <span className="text-[11px] font-medium tracking-wide text-foreground">
            {pill.label}
          </span>
        </div>
      ))}
    </div>
  );
}
