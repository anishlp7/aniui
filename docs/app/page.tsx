"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "motion/react";
import { ThemePreview } from "@/components/theme-preview";
import { ThemeSelect } from "@/components/theme-select";
import { FeaturedShowcase } from "@/components/featured-showcase";
import { useTheme } from "@/components/theme-provider";
import { COMPONENT_COUNT } from "@/lib/constants";
import { type ColorDef, themeColors, radiusOptions, resolveVars, generateCSS, hsl, shuffleTheme } from "@/lib/theme-data";

/* ── Icons ─────────────────────────────────────────────────── */

function CopyIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ShuffleIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22" />
      <path d="m18 2 4 4-4 4" />
      <path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2" />
      <path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8" />
      <path d="m18 14 4 4-4 4" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

/* ── Motion variants ───────────────────────────────────────── */

const heroContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 140, damping: 20, mass: 0.6 } },
};

const pillItem: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 6 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 220, damping: 18 } },
};

const cardContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const cardItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 130, damping: 22 } },
};

const sectionFade: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 110, damping: 22 } },
};

/* ── Main ──────────────────────────────────────────────────── */

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AniUI",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "iOS, Android",
  description: `shadcn/ui for React Native. ${COMPONENT_COUNT} accessible components built with Uniwind or NativeWind and TypeScript. Now supports Expo SDK 57.`,
  url: "https://www.aniui.dev",
  author: { "@type": "Person", name: "Anish" },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5", ratingCount: "1" },
};

const sitelinksJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "AniUI",
  url: "https://www.aniui.dev",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: "https://www.aniui.dev/docs/{search_term_string}" },
    "query-input": "required name=search_term_string",
  },
};

export default function HomePage() {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [selectedPreset, setSelectedPreset] = useState("blue");
  const [customColor, setCustomColor] = useState<ColorDef | null>(null);
  const [selectedRadius, setSelectedRadius] = useState("0.75rem");
  const [previewMode, setPreviewMode] = useState<"light" | "dark">(theme);
  const userPickedMode = useRef(false);

  useEffect(() => {
    if (!userPickedMode.current) {
      setPreviewMode(theme);
    }
  }, [theme]);
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);

  const color = customColor ?? themeColors.find((c) => c.name === selectedPreset) ?? themeColors[0];
  const vars = useMemo(() => resolveVars(color, previewMode), [color, previewMode]);
  const cssCode = useMemo(() => generateCSS(color, selectedRadius), [color, selectedRadius]);

  const handlePresetChange = (name: string) => {
    setSelectedPreset(name);
    setCustomColor(null);
  };

  const handleCopyInstall = () => {
    navigator.clipboard.writeText("npx @aniui/cli init");
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2000);
  };

  const handleCopyCSS = () => {
    navigator.clipboard.writeText(cssCode);
    setCopiedCSS(true);
    setTimeout(() => setCopiedCSS(false), 2000);
  };

  const handleShuffle = () => {
    userPickedMode.current = true;
    const result = shuffleTheme(selectedRadius, previewMode);
    setCustomColor(result.color);
    setSelectedRadius(result.radius);
    setPreviewMode(result.mode);
  };

  const previewKey = `${color.name}-${previewMode}-${selectedRadius}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sitelinksJsonLd) }} />

    {/* ── Hero with subtle dot pattern ─── */}
    <div className="relative overflow-hidden">
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.03] dark:opacity-[0.06]"
        style={{ backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)", backgroundSize: "24px 24px" }}
        animate={prefersReducedMotion ? undefined : { backgroundPosition: ["0px 0px", "24px 24px"] }}
        transition={{ duration: 18, ease: "linear", repeat: Infinity }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-background" />

      {/* Soft animated radial glow */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden
          className="absolute left-1/2 top-[-200px] -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full blur-3xl"
          style={{ background: "radial-gradient(closest-side, hsl(var(--primary) / 0.18), transparent)" }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: [0.6, 0.9, 0.6], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
        />
      )}

      <div className="mx-auto max-w-[1400px] px-6">
        <motion.div
          className="flex flex-col items-center text-center pt-24 sm:pt-32 pb-20"
          variants={heroContainer}
          initial="hidden"
          animate="show"
        >
          {/* AI chat components announcement */}
          <motion.div variants={heroItem} className="mb-4">
            <Link
              href="/docs/prompt-input"
              className="group inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm px-4 py-1.5 transition-colors hover:border-primary/50 hover:bg-primary/15"
            >
              <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-foreground">New</span>
              <span className="text-xs font-medium text-foreground">AI chat components: Prompt Input + Streaming Text</span>
              <span className="text-xs text-muted-foreground transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
          </motion.div>

          {/* Component count badge */}
          <motion.div variants={heroItem} className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur-sm px-4 py-1.5">
            <motion.span
              className="h-2 w-2 rounded-full bg-green-500"
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.4, 1], opacity: [1, 0.7, 1] }}
              transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
            />
            <span className="text-xs font-medium text-muted-foreground"><span className="font-semibold text-foreground">{COMPONENT_COUNT} components</span> and counting</span>
          </motion.div>

          <motion.h1
            variants={heroItem}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground max-w-4xl leading-[1.05]"
          >
            Build React Native apps{" "}
            <motion.span
              className="bg-gradient-to-r from-foreground via-foreground/60 to-foreground/30 bg-clip-text text-transparent inline-block"
              style={{ backgroundSize: "200% 100%" }}
              animate={prefersReducedMotion ? undefined : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
            >
              that ship.
            </motion.span>
          </motion.h1>

          <motion.p variants={heroItem} className="mt-6 max-w-lg text-lg text-muted-foreground leading-relaxed">
            Copy-paste production-ready components with silky-smooth animations.
            You own every line of code.
          </motion.p>

          <motion.div
            variants={heroItem}
            className="flex flex-wrap items-center justify-center gap-2.5 mt-5"
          >
            {["Expo", "Bare RN", "Uniwind", "NativeWind", "TypeScript", "New Architecture"].map((label, i) => (
              <motion.span
                key={label}
                variants={pillItem}
                custom={i}
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.04 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-medium text-muted-foreground"
              >
                <span className="text-green-500">✓</span> {label}
              </motion.span>
            ))}
          </motion.div>

          {/* Stat strip */}
          <motion.div variants={heroItem} className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 mt-8">
            {[
              { value: String(COMPONENT_COUNT), label: "Components" },
              { value: "15", label: "Screen Blocks" },
              { value: "5", label: "Expo SDKs" },
              { value: "MIT", label: "Licensed" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="text-2xl font-extrabold tracking-tight text-foreground">{stat.value}</span>
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div variants={heroItem} className="flex flex-col sm:flex-row items-center gap-3 mt-8">
            <motion.div whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 320, damping: 20 }}>
              <Link
                href="/docs/components"
                className="h-12 px-8 rounded-lg bg-primary text-primary-foreground text-sm font-semibold flex items-center hover:opacity-90 transition-opacity"
              >
                View Components &rarr;
              </Link>
            </motion.div>
            <motion.a
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              href="https://github.com/anishlp7/aniui"
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 px-6 rounded-lg border border-border bg-background text-foreground text-sm font-medium flex items-center gap-2 hover:bg-accent transition-colors"
            >
              <StarIcon />
              Star on GitHub
            </motion.a>
          </motion.div>

          {/* Install command */}
          <motion.button
            variants={heroItem}
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            onClick={handleCopyInstall}
            className="mt-8 inline-flex items-center gap-3 rounded-lg border border-border bg-secondary/30 backdrop-blur-sm px-5 py-2.5 font-mono text-sm text-muted-foreground hover:bg-secondary/60 transition-colors cursor-pointer"
          >
            <span><span className="text-foreground/40 select-none">$</span> npx @aniui/cli init</span>
            <span className="text-muted-foreground/60">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copiedInstall ? "check" : "copy"}
                  initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.6, rotate: 20 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex"
                >
                  {copiedInstall ? <CheckIcon /> : <CopyIcon />}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </div>

    <div className="mx-auto max-w-[1400px] px-6">
      {/* ── How it works ─── */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-16"
        variants={cardContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        {[
          { step: "1", title: "Initialize", desc: "Run npx @aniui/cli init to set up theming, Tailwind config, and utilities in your Expo or bare RN project." },
          { step: "2", title: "Add components", desc: "Pick what you need with npx @aniui/cli add button card dialog — source files are copied directly into your project." },
          { step: "3", title: "Make it yours", desc: "Every component is a single file you own. Customize variants, tweak styles, or extend freely — no lock-in." },
        ].map((item) => (
          <motion.div
            key={item.step}
            variants={cardItem}
            whileHover={prefersReducedMotion ? undefined : { y: -4, transition: { type: "spring", stiffness: 300, damping: 22 } }}
            className="rounded-xl border border-border bg-card p-6"
          >
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold mb-3">
              {item.step}
            </div>
            <h3 className="text-base font-semibold text-foreground mb-1">{item.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* ── Featured showcase ─── */}
      <motion.div
        className="pb-16"
        variants={sectionFade}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        <div className="rounded-2xl border border-border bg-gradient-to-br from-card to-secondary/20 p-8 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Featured components</h2>
              <p className="mt-2 text-muted-foreground max-w-xl">
                Live web previews for carousels, motion, UI pieces, and Skia effects. CLI slugs stay stable — friendly names in docs only.
              </p>
            </div>
            <Link href="/docs/components" className="text-sm font-medium text-primary hover:underline">Browse all {COMPONENT_COUNT} →</Link>
          </div>
          <FeaturedShowcase />
        </div>
      </motion.div>

      {/* ── Preview on device ─── */}
      <motion.div
        className="flex flex-col sm:flex-row items-center justify-center gap-6 rounded-xl border border-border bg-card/50 px-8 py-6 mb-16"
        variants={sectionFade}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        <motion.img
          src="https://qr.expo.dev/eas-update?slug=exp&projectId=4d52bb77-8a04-4713-b4b9-e2ed4c5ec1a0&groupId=92d11b98-2c25-469d-bafd-8ae5522e9487&host=u.expo.dev"
          alt="Scan with Expo Go"
          className="w-28 h-28 rounded-xl"
          whileHover={prefersReducedMotion ? undefined : { scale: 1.05, rotate: -1 }}
          transition={{ type: "spring", stiffness: 280, damping: 18 }}
        />
        <div className="text-center sm:text-left">
          <p className="text-base font-semibold text-foreground">Preview on your device</p>
          <p className="text-sm text-muted-foreground mt-1 max-w-sm">
            Scan with Expo Go to try all {COMPONENT_COUNT} components live on a real device.
          </p>
        </div>
      </motion.div>

      {/* ── Live Theme Preview ─── */}
      <motion.div
        className="pb-20"
        variants={sectionFade}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Make it yours</h2>
            <p className="text-sm text-muted-foreground mt-1">Pick a preset, shuffle a random color, and copy the CSS into your project.</p>
          </div>
          <Link href="/create" className="text-sm font-medium text-primary hover:underline underline-offset-4">
            Open full theme editor &rarr;
          </Link>
        </div>

        {/* Controls bar */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <ThemeSelect value={customColor ? "" : selectedPreset} onChange={handlePresetChange} />

          {/* Radius */}
          <div className="flex items-center gap-1 rounded-md border border-border bg-background p-0.5">
            {radiusOptions.map((r) => (
              <button
                key={r.value}
                onClick={() => setSelectedRadius(r.value)}
                className={`h-7 px-2.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                  selectedRadius === r.value
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          {/* Mode */}
          <div className="flex items-center gap-1 rounded-md border border-border bg-background p-0.5">
            {(["light", "dark"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => { userPickedMode.current = true; setPreviewMode(mode); }}
                className={`h-7 px-3 rounded text-xs font-medium capitalize transition-colors cursor-pointer ${
                  previewMode === mode
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Shuffle */}
          <motion.button
            onClick={handleShuffle}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
            whileTap={{ scale: 0.94, rotate: -8 }}
            transition={{ type: "spring", stiffness: 320, damping: 16 }}
            className="h-8 px-3 rounded-md border border-border bg-background text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer inline-flex items-center gap-1.5"
          >
            <ShuffleIcon /> Random
          </motion.button>

          {/* Random color indicator */}
          <AnimatePresence>
            {customColor && (
              <motion.span
                key={customColor.name}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
              >
                <motion.span
                  layout
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: hsl(customColor.light["--primary"]) }}
                />
                {customColor.label}
              </motion.span>
            )}
          </AnimatePresence>

          <div className="sm:ml-auto">
            <motion.button
              onClick={handleCopyCSS}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              className="h-8 px-4 rounded-md bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copiedCSS ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <CheckIcon /> Copied!
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <CopyIcon /> Copy CSS
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Preview */}
        <motion.div
          layout
          className="rounded-xl border border-border p-4 sm:p-6"
          style={{
            ...Object.fromEntries(Object.entries(vars).map(([k, v]) => [k, v])),
            "--radius": selectedRadius,
            backgroundColor: hsl(vars["--background"]),
            transition: "background-color 280ms ease",
          } as React.CSSProperties}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={previewKey}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <ThemePreview vars={vars} radius={selectedRadius} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>

    </div>
    </>
  );
}
