"use client";

import Link from "next/link";
import React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { Fraunces, DM_Sans } from "next/font/google";

const display = Fraunces({ subsets: ["latin"], weight: ["600", "700"] });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"] });

/*
  Palette
  paper   #F5F0FF  soft lilac page
  ink     #25204A  deep indigo (text + outlines)
  sun     #FFC93C  marigold
  pink    #FF8FB1  rose
  mint    #9FE5CB  mint
  violet  #B9A7FF  lavender
*/

const stack = [
  { name: "Next.js", bg: "bg-[#FFC93C]" },
  { name: "React", bg: "bg-[#9FE5CB]" },
  { name: "TypeScript", bg: "bg-[#B9A7FF]" },
  { name: "Tailwind CSS", bg: "bg-[#FF8FB1]" },
];

const Hero = () => {
  return (
    <section
      id="home"
      className={`${body.className} relative min-h-[calc(100vh-73px)] flex items-center overflow-hidden bg-[#F5F0FF] text-[#25204A] px-6 py-16`}
      style={{
        backgroundImage:
          "radial-gradient(rgba(37,32,74,0.14) 1.2px, transparent 1.2px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left: text */}
        <div className="lg:col-span-7 flex flex-col items-start gap-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#25204A] bg-white px-4 py-1.5 text-sm font-medium shadow-[3px_3px_0_0_#25204A]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2FBF8F]" />
            Open for new projects
          </div>

          <h1
            className={`${display.className} text-5xl sm:text-7xl font-bold leading-[1.05] tracking-tight`}
          >
            Hi, I&apos;m Dawood. I build websites people enjoy using.
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-[#25204A]/75">
            Web developer from Bahawalpur with 2.5 years of experience. I turn
            designs into fast, responsive Next.js sites, and I like tracking
            down the bugs nobody else wants to touch.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="/Projects"
              className="group inline-flex items-center gap-2 rounded-xl border-2 border-[#25204A] bg-[#FFC93C] px-6 py-3 font-bold shadow-[4px_4px_0_0_#25204A] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#25204A] active:translate-y-0.5 active:shadow-[2px_2px_0_0_#25204A]"
            >
              See my work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center rounded-xl border-2 border-[#25204A] bg-white px-6 py-3 font-bold shadow-[4px_4px_0_0_#25204A] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#25204A] active:translate-y-0.5 active:shadow-[2px_2px_0_0_#25204A]"
            >
              Say hello
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4">
            <span className="mr-1 text-sm font-medium text-[#25204A]/60">
              I work with
            </span>
            {stack.map((t) => (
              <span
                key={t.name}
                className={`${t.bg} rounded-full border-2 border-[#25204A] px-3.5 py-1 text-sm font-bold`}
              >
                {t.name}
              </span>
            ))}
          </div>
        </div>

        {/* Right: browser sticker card */}
        <div className="lg:col-span-5 w-full">
          <div className="relative mx-auto w-full max-w-md">
            {/* years badge */}
            <div className="absolute -left-4 -top-9 z-20 flex h-28 w-28 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-[#25204A] bg-[#FF8FB1] shadow-[4px_4px_0_0_#25204A]">
              <span
                className={`${display.className} text-4xl font-bold leading-none`}
              >
                2.5
              </span>
              <span className="mt-1 text-xs font-bold leading-tight text-center">
                years of
                <br />
                real work
              </span>
            </div>

            {/* browser window */}
            <div className="rotate-2 overflow-hidden rounded-2xl border-2 border-[#25204A] bg-white shadow-[10px_10px_0_0_#25204A]">
              <div className="flex items-center gap-3 border-b-2 border-[#25204A] bg-[#FFC93C] px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full border-2 border-[#25204A] bg-white" />
                  <span className="h-3 w-3 rounded-full border-2 border-[#25204A] bg-white" />
                  <span className="h-3 w-3 rounded-full border-2 border-[#25204A] bg-white" />
                </div>
                <div className="flex-1 truncate rounded-full border-2 border-[#25204A] bg-white px-3 py-0.5 text-xs font-medium">
                  dawoodrajpoot-portfolio.vercel.app
                </div>
              </div>

              <div className="space-y-4 p-5">
                <div className="space-y-2">
                  <div className="h-4 w-2/3 rounded-full bg-[#25204A]" />
                  <div className="h-3 w-1/2 rounded-full bg-[#25204A]/25" />
                </div>

                <div className="relative flex h-32 items-center justify-center rounded-xl border-2 border-[#25204A] bg-[#B9A7FF]">
                  <Star
                    className="h-12 w-12 fill-[#FFC93C] stroke-[#25204A]"
                    strokeWidth={2}
                  />
                  <span className="absolute bottom-2 right-3 text-xs font-bold">
                    hero section
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="h-16 rounded-lg border-2 border-[#25204A] bg-[#9FE5CB]" />
                  <div className="h-16 rounded-lg border-2 border-[#25204A] bg-[#FF8FB1]" />
                  <div className="h-16 rounded-lg border-2 border-[#25204A] bg-[#FFC93C]" />
                </div>
              </div>
            </div>

            {/* bottom sticker */}
            <div className="absolute -bottom-6 -right-2 z-20 rotate-3 rounded-full border-2 border-[#25204A] bg-[#9FE5CB] px-4 py-2 text-sm font-bold shadow-[4px_4px_0_0_#25204A]">
              Fast, clean &amp; responsive
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
