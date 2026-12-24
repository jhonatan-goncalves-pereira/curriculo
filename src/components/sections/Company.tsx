"use client";

import Image from "next/image";
import logo from "@/assets/company/logo-negativo.svg";
import { useT } from "@/lib/hooks";
import { COMPANY } from "@/lib/site";
import { ArrowUpRight } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/* A Chapada do Araripe em barras, como no símbolo da marca. A dourada é a cidade ao pé dela. */
const BARS = [52, 86, 128, 204, 286, 300, 300, 300, 300, 300, 292, 300];

/** The company card: its own brand (green and gold) pasted onto the notebook page. */
export function Company() {
  const c = useT().company;
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <section id="company" data-scene="3" className="section-y relative">
      <div className="shell">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} />

        <Reveal delay={0.05}>
          <article className="relative mt-14 overflow-hidden bg-[#17463b] text-[#fafcfb] shadow-[0_40px_80px_-40px_rgb(16_50_41/0.75)]">
            <div className="relative grid gap-10 p-7 md:p-12 lg:grid-cols-12 lg:gap-14 lg:pb-56">
              <div className="flex flex-col items-start lg:col-span-6">
                <Image src={logo} alt="Gonçalves Pereira Tecnologia" unoptimized className="-ml-2 h-auto w-full max-w-[26rem]" />
                <p className="mt-8 max-w-[46ch] text-pretty text-[1.2rem] leading-relaxed text-[#fafcfb]/85">{c.body}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a
                    href={COMPANY.url}
                    {...external}
                    className="flex min-h-12 items-center gap-2.5 bg-[#f2b632] px-6 font-semibold text-[#14211d] transition-colors hover:bg-[#fafcfb]"
                  >
                    {c.visit}
                    <ArrowUpRight />
                  </a>
                  <a href={COMPANY.instagram} {...external} className="flex min-h-11 items-center underline underline-offset-4 hover:text-[#f2b632]">
                    @gpereiratecnologia
                  </a>
                </div>
              </div>

              <ul className="relative z-10 self-start lg:col-span-6">
                {c.products.map((item) => (
                  <li key={item.name} className="border-t border-[#fafcfb]/25 py-6 lg:first:border-t-0 lg:first:pt-0">
                    <h3 className="text-[1.35rem] font-semibold tracking-tight">{item.name}</h3>
                    <p className="mt-2 max-w-[52ch] text-pretty leading-relaxed text-[#fafcfb]/85">{item.body}</p>
                    <a href={item.href} {...external} className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-[#f2b632] hover:underline hover:underline-offset-4">
                      {item.cta}
                      <ArrowUpRight />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <svg
              aria-hidden
              viewBox="0 0 1200 300"
              preserveAspectRatio="none"
              className="pointer-events-none relative block h-28 w-full md:h-40 lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-44"
            >
              {BARS.map((h, i) => (
                <rect key={i} x={i * 100 + 8} y={300 - h} width={84} height={h} fill={i === 0 ? "#f2b632" : "#235a4c"} />
              ))}
            </svg>
          </article>
          <p className="mt-4 text-[0.86rem] text-dim">{c.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
