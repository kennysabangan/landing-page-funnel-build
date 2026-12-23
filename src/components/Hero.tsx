"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import heroTeam from "../../public/photos/hero-team.jpg";
import { EASE } from "./Motion";
import { NextAvailable, NextAvailableFallback } from "./NextAvailable";
import { btnOutline, btnPrimary, container } from "./ui";

const group = { show: { transition: { staggerChildren: 0.04 } } };
const item = {
  hide: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } },
};

export function Hero() {
  return (
    <section>
      <motion.div initial="hide" animate="show" variants={group} className={container}>
        <div className="grid gap-10 pt-10 pb-10 sm:pt-14 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-14 lg:pt-12 lg:pb-6">
          <div>
            <motion.h1
              variants={item}
              className="failsafe text-[2.375rem] leading-[1.08] font-semibold tracking-[-0.035em] sm:text-5xl lg:text-[3.625rem]"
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
                  Estimate extra revenue
                </a>
              </div>
              <p className="mt-4 text-sm">A 30-minute video call. No obligation.</p>
            </motion.div>
          </div>
          <motion.div variants={item} className="failsafe relative">
            <div className="relative aspect-3/2 overflow-hidden rounded-xl bg-line lg:aspect-[1/0.98]">
                <Image
                  src={heroTeam}
                  alt="A small business team talking around a desk in a bright, open office"
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1200px) 760px, (min-width: 1024px) 62vw, 100vw"
                  className="object-cover object-[72%_50%]"
                />
            </div>
            <div className="absolute -bottom-7 left-4 lg:bottom-8 lg:-left-10">
              <Suspense fallback={<NextAvailableFallback />}>
                <NextAvailable />
              </Suspense>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
