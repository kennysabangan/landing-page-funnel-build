"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import heroTeam from "../../public/photos/hero-team.jpg";
import { EASE } from "./Motion";
import { NextAvailable, NextAvailableFallback } from "./NextAvailable";
import { btnOutline, btnPrimary, container } from "./ui";

const CLIENTS = ["Harrow Dental", "Brightwell Physio", "Oak Street HVAC", "Fennel & Rye Catering", "Tamsin Row Interiors"];

const group = { show: { transition: { staggerChildren: 0.08 } } };
const item = {
  hide: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

export function Hero() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (v) =>
    reduced || typeof window === "undefined" || window.innerWidth < 1024 ? 0 : Math.min(v / 30, 24),
  );

  return (
    <section className="bg-linear-to-b from-surface to-white">
      <motion.div initial="hide" animate="show" variants={group} className={container}>
        <div className="grid gap-12 pt-10 pb-14 sm:pt-14 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-14 lg:pt-10 lg:pb-10">
          <div>
            <motion.h1
              variants={item}
              className="failsafe text-[2.375rem] leading-[1.08] font-extrabold tracking-[-0.03em]! sm:text-5xl lg:text-[3.625rem]"
            >
              More booked calls from the traffic you already have.
            </motion.h1>
            <motion.p variants={item} className="failsafe mt-6 max-w-[34rem] text-lg">
              We design and build landing pages and booking funnels for service businesses. Fixed price, live in 14
              days.
            </motion.p>
            <motion.div variants={item} className="failsafe mt-8">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/book" className={btnPrimary}>
                  Book a free call
                </Link>
                <a href="#estimate" className={btnOutline}>
                  Estimate my lift
                </a>
              </div>
              <p className="mt-4 text-sm">30-minute call · No obligation</p>
            </motion.div>
          </div>
          <motion.div variants={item} className="failsafe relative">
            <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-line shadow-lift lg:aspect-[1/0.98]">
              <motion.div style={{ y }} className="absolute inset-x-0 -top-6 bottom-0">
                <Image
                  src={heroTeam}
                  alt="A small business team talking around a desk in a bright, open office"
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1200px) 760px, (min-width: 1024px) 62vw, 100vw"
                  className="object-cover object-[72%_50%]"
                />
              </motion.div>
            </div>
            <div className="absolute -bottom-7 left-4 lg:bottom-8 lg:-left-10">
              <Suspense fallback={<NextAvailableFallback />}>
                <NextAvailable />
              </Suspense>
            </div>
          </motion.div>
        </div>
        <motion.div variants={item} className="failsafe border-t border-line py-8">
          <h2 className="sr-only">Clients (fictional)</h2>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 font-display font-bold tracking-[-0.02em] text-muted lg:justify-between lg:text-lg">
            {CLIENTS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
