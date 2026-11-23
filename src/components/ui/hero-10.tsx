"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import Balancer from "react-wrap-balancer";

import { cn } from "@/lib/utils";

import { Cta, type CtaProps } from "@/components/ui/hero-10-utils/cta";

export interface Hero10Props {
  title: React.ReactNode;
  titleLine2Prefix?: string;
  titleHighlight?: string;
  description: string;
  socialProof?: string;
  images: string[];
  imageAlts?: string[];
  animation?: "none" | "subtle";
  primaryCTA?: CtaProps;
  secondaryCTA?: CtaProps;
  customCTA?: React.ReactNode;
  variant?: "standard" | "compact";
  backgroundImage?: string;
}

const variantStyles = {
  standard: {
    section: "py-14 sm:py-16 md:py-20",
    title: "text-3xl sm:text-4xl md:text-5xl",
    description: "max-w-lg text-sm sm:text-base",
    header: "gap-5",
    content: "gap-8 sm:gap-10",
    fan: "max-w-3xl",
    fanCard: "aspect-4/5",
  },
  compact: {
    section: "py-12 sm:py-14 md:py-16",
    title: "text-2xl sm:text-3xl md:text-4xl",
    description: "max-w-md text-sm",
    header: "gap-4",
    content: "gap-6 sm:gap-8",
    fan: "max-w-2xl",
    fanCard: "aspect-4/5",
  },
} as const;

const fanSlots = [
  { width: "w-[38%]", layout: "-mr-8 z-10", rotate: -6, x: 48, ty: 24 },
  { width: "w-[42%]", layout: "z-20", rotate: 0, x: 0, ty: -8 },
  { width: "w-[38%]", layout: "-ml-8 z-10", rotate: 6, x: -48, ty: 24 },
];

const fanContainer: Variants = {
  hidden: { opacity: 0, y: 12, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.4,
      delayChildren: 0.5,
      staggerChildren: 0.1,
    },
  },
};

const fanCard: Variants = {
  hidden: (slot: (typeof fanSlots)[number]) => ({
    x: slot.x,
    rotate: slot.rotate,
    y: slot.ty,
  }),
  visible: (slot: (typeof fanSlots)[number]) => ({
    x: 0,
    rotate: slot.rotate,
    y: slot.ty,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 12, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function Reveal({
  active,
  variants,
  className,
  children,
}: Readonly<{
  active: boolean;
  variants?: Variants;
  className?: string;
  children: React.ReactNode;
}>) {
  if (!active) return <div className={className}>{children}</div>;

  return (
    <motion.div variants={variants ?? item} className={className}>
      {children}
    </motion.div>
  );
}

function ImageFan({
  images,
  imageAlts,
  cardAspect,
  animate,
}: Readonly<{
  images: string[];
  imageAlts?: string[];
  cardAspect: string;
  animate: boolean;
}>) {
  return (
    <motion.div
      className="pointer-events-none relative flex w-full items-center justify-center"
      variants={fanContainer}
      initial={animate ? "hidden" : false}
      whileInView={animate ? "visible" : undefined}
      animate={animate ? undefined : "visible"}
      viewport={{ once: true, margin: "-80px" }}
    >
      {images.slice(0, 3).map((src, i) => {
        const slot = fanSlots[i] ?? fanSlots[1];
        return (
          <motion.div
            key={src}
            custom={slot}
            variants={fanCard}
            className={cn(
              "relative shrink-0 overflow-hidden rounded-xl shadow-xl outline outline-black/10 dark:outline-white/10",
              cardAspect,
              slot.width,
              slot.layout,
            )}
          >
            <img
              src={src}
              alt={imageAlts?.[i] ?? ""}
              decoding="async"
              className="size-full object-cover"
            />
          </motion.div>
        );
      })}
    </motion.div>
  );
}

export function Hero10({
  title,
  titleLine2Prefix,
  titleHighlight,
  description,
  socialProof,
  images,
  imageAlts,
  animation = "none",
  primaryCTA,
  secondaryCTA,
  customCTA,
  variant = "standard",
  backgroundImage,
}: Readonly<Hero10Props>) {
  const reduce = useReducedMotion();
  const animate = animation === "subtle" && !reduce;
  const vs = variantStyles[variant];

  const titleElement = title && (
    <h1
      className={cn(
        "text-foreground font-serif font-normal tracking-tight text-balance",
        vs.title,
      )}
    >
      <Balancer>{title}</Balancer>
      {(titleLine2Prefix || titleHighlight) && (
        <>
          <br />
          <Balancer>
            {titleLine2Prefix && <span>{titleLine2Prefix} </span>}
            {titleHighlight && (
              <span className="text-primary">{titleHighlight}</span>
            )}
          </Balancer>
        </>
      )}
    </h1>
  );

  const descriptionElement = description && (
    <p className={cn("text-muted-foreground", vs.description)}>
      <Balancer>{description}</Balancer>
    </p>
  );

  const ctasElement =
    (customCTA || primaryCTA?.cta.ctaEnabled || secondaryCTA?.cta?.ctaEnabled) && (
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 sm:gap-x-4">
        {customCTA ?? (primaryCTA?.cta.ctaEnabled && <Cta cta={primaryCTA.cta} />)}
        {secondaryCTA?.cta?.ctaEnabled && (
          <Cta
            cta={{
              ...secondaryCTA.cta,
              variant: secondaryCTA.cta.variant ?? "outline",
            }}
          />
        )}
      </div>
    );

  const socialProofElement = socialProof && (
    <p className="text-muted-foreground text-xs font-medium">
      {socialProof}
    </p>
  );

  const mediaElement = images?.length ? (
    <ImageFan
      images={images}
      imageAlts={imageAlts}
      cardAspect={vs.fanCard}
      animate={animate}
    />
  ) : null;

  return (
    <section
      className={cn(
        "relative isolate min-h-[620px] w-full overflow-hidden sm:min-h-[680px]",
        backgroundImage ? undefined : "bg-background",
      )}
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center center",
              backgroundRepeat: "no-repeat",
            }
          : undefined
      }
    >
      <motion.div
        className={cn(
          "relative z-10 mx-auto flex min-h-[620px] max-w-6xl flex-col items-center justify-center px-5 text-center sm:min-h-[680px] sm:px-6",
          vs.section,
          vs.content,
        )}
        variants={animate ? container : undefined}
        initial={animate ? "hidden" : false}
        whileInView={animate ? "visible" : undefined}
        viewport={{ once: true, margin: "-80px" }}
      >
        <Reveal
          active={animate}
          className={cn(
            "flex w-full max-w-3xl flex-col items-center",
            vs.header,
          )}
        >
          {titleElement}
          {descriptionElement}
        </Reveal>

        {socialProofElement && (
          <Reveal active={animate} className="flex flex-col items-center gap-4">
            {socialProofElement}
          </Reveal>
        )}

        <div className={cn("relative mx-auto w-full -translate-y-6 sm:-translate-y-8", vs.fan)}>
          {mediaElement}
          {ctasElement && (
            <div className="pointer-events-none absolute inset-0 z-[50] flex items-center justify-center">
              <div className="pointer-events-auto relative z-[60] drop-shadow-xl">
                {ctasElement}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}

export default Hero10;
