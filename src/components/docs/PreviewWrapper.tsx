"use client"

import { useState, useCallback } from "react"
import type { RefObject } from "react"

// UI
import { Badge } from "@/components/library/ui/Badge"
import { Avatar } from "@/components/library/ui/Avatar"
import { Tooltip } from "@/components/library/ui/Tooltip"
import { Toast } from "@/components/library/ui/Toast"
import { Modal } from "@/components/library/ui/Modal"
import { Drawer } from "@/components/library/ui/Drawer"
import { Tabs } from "@/components/library/ui/Tabs"
import { Accordion } from "@/components/library/ui/Accordion"
import { Stepper } from "@/components/library/ui/Stepper"
import { ProgressBar } from "@/components/library/ui/ProgressBar"
import { Kbd } from "@/components/library/ui/Kbd"
import { Tag, TagGroup } from "@/components/library/ui/Tag"

// Forms (new)
import { PasswordInput } from "@/components/library/forms/PasswordInput"
import { Toggle } from "@/components/library/forms/Toggle"
import { Slider } from "@/components/library/forms/Slider"
import { Select } from "@/components/library/forms/Select"
import { Textarea } from "@/components/library/forms/Textarea"
import { FileUpload } from "@/components/library/forms/FileUpload"
import { ColorPicker } from "@/components/library/forms/ColorPicker"

// Navigation
import { Breadcrumb } from "@/components/library/navigation/Breadcrumb"
import { Pagination } from "@/components/library/navigation/Pagination"
import { BottomNav } from "@/components/library/navigation/BottomNav"
import { NavMenu } from "@/components/library/navigation/NavMenu"
import { CommandMenu } from "@/components/library/navigation/CommandMenu"

// Feedback
import { Skeleton } from "@/components/library/feedback/Skeleton"
import { LoadingDots } from "@/components/library/feedback/LoadingDots"
import { LoadingSpinner } from "@/components/library/feedback/LoadingSpinner"
import { EmptyState } from "@/components/library/feedback/EmptyState"
import { SuccessState } from "@/components/library/feedback/SuccessState"
import { ErrorState } from "@/components/library/feedback/ErrorState"

// Data
import { StatCard } from "@/components/library/data/StatCard"
import { Timeline } from "@/components/library/data/Timeline"
import { Table } from "@/components/library/data/Table"
import { CodeSnippet } from "@/components/library/data/CodeSnippet"
import { Callout } from "@/components/library/data/Callout"

// Backgrounds
import { AuroraBackground } from "@/components/library/backgrounds/AuroraBackground"
import { NoiseMesh } from "@/components/library/backgrounds/NoiseMesh"
import { GridPattern } from "@/components/library/backgrounds/GridPattern"
import { BeamsBackground } from "@/components/library/backgrounds/BeamsBackground"
import { ParticleField } from "@/components/library/backgrounds/ParticleField"
import { WaveBackground } from "@/components/library/backgrounds/WaveBackground"
import { DotGrid } from "@/components/library/backgrounds/DotGrid"
import { GradientMesh } from "@/components/library/backgrounds/GradientMesh"

// Text
import { ScrambleText } from "@/components/library/text/ScrambleText"
import { RevealOnScroll } from "@/components/library/text/RevealOnScroll"
import { GradientText } from "@/components/library/text/GradientText"
import { TypingText } from "@/components/library/text/TypingText"
import { SplitTextReveal } from "@/components/library/text/SplitTextReveal"
import { TextPressure } from "@/components/library/text/TextPressure"

// Buttons
import { MagneticButton } from "@/components/library/buttons/MagneticButton"
import { LiquidButton } from "@/components/library/buttons/LiquidButton"
import { SpotlightButton } from "@/components/library/buttons/SpotlightButton"
import { GlitchButton } from "@/components/library/buttons/GlitchButton"
import { RippleButton } from "@/components/library/buttons/RippleButton"
import { CreepyButton } from "@/components/library/buttons/CreepyButton"

// Cards
import { TiltCard } from "@/components/library/cards/TiltCard"
import { SpotlightCard } from "@/components/library/cards/SpotlightCard"
import { GlassCard } from "@/components/library/cards/GlassCard"
import { FlipCard } from "@/components/library/cards/FlipCard"
import { MagneticCard } from "@/components/library/cards/MagneticCard"

// Forms
import { FloatingInput } from "@/components/library/forms/FloatingInput"
import { AnimatedCheckbox } from "@/components/library/forms/AnimatedCheckbox"
import { OTPInput } from "@/components/library/forms/OTPInput"
import { SearchBar } from "@/components/library/forms/SearchBar"

// Scroll
import { ScrollProgress } from "@/components/library/scroll/ScrollProgress"
import { ParallaxSection } from "@/components/library/scroll/ParallaxSection"
import { StickyReveal } from "@/components/library/scroll/StickyReveal"

// GSAP
import { StaggerReveal } from "@/components/library/gsap/StaggerReveal"
import { CounterAnimation } from "@/components/library/gsap/CounterAnimation"
import { PathDraw } from "@/components/library/gsap/PathDraw"
import { TextScrub } from "@/components/library/gsap/TextScrub"

// Effects
import { CursorFollower } from "@/components/library/effects/CursorFollower"
import { RippleEffect } from "@/components/library/effects/RippleEffect"
import { MagneticArea } from "@/components/library/effects/MagneticArea"
import { GlitchImage } from "@/components/library/effects/GlitchImage"
import { ParticleBurst } from "@/components/library/effects/ParticleBurst"
import LogoTicker from "../library/effects/LogoTicker"

function BgDemo({ title, subtitle }: { title: string; subtitle: string }) {
    return (
        <div className="flex min-h-[380px] items-center justify-center p-8">
            <div className="text-center space-y-3 max-w-xs">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-mono">Preview</p>
                <h3 className="text-xl font-semibold text-white/90 tracking-tight">{title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{subtitle}</p>
            </div>
        </div>
    )
}

function PreviewShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-[380px] items-center justify-center p-8 bg-[#09090b]">
            {children}
        </div>
    )
}

/**
 * ScrollShell — scrollable preview container.
 * Uses a state-based ref so children only mount AFTER the container is in the
 * DOM. This guarantees ref.current is non-null when Framer Motion initialises
 * its IntersectionObserver, so `whileInView` with a custom root works correctly.
 */
function ScrollShell({
  children,
  className = "",
}: {
  children: (ref: RefObject<HTMLDivElement>) => React.ReactNode
  className?: string
}) {
  const [containerEl, setContainerEl] = useState<HTMLDivElement | null>(null)

  const callbackRef = useCallback((el: HTMLDivElement | null) => {
    if (el) setContainerEl(el)
  }, [])

  // Create a stable RefObject from the DOM element once it's mounted.
  // Children never render with a null ref.current.
  const stableRef = containerEl
    ? ({ current: containerEl } as RefObject<HTMLDivElement>)
    : null

  return (
    <div
      ref={callbackRef}
      className={"relative overflow-y-auto bg-[#09090b] " + className}
      style={{ height: 380 }}
    >
      {stableRef !== null && children(stableRef)}
    </div>
  )
}

const previewMap: Record<string, () => React.JSX.Element> = {
  // ── Backgrounds ──────────────────────────────────────────────────────
  "aurora-background": () => (
    <AuroraBackground className="min-h-[380px]">
      <BgDemo title="Aurora Background" subtitle="Layered blobs animate slowly to create a soft aurora." />
    </AuroraBackground>
  ),
  "noise-mesh": () => (
    <NoiseMesh className="min-h-[380px]">
      <BgDemo title="Noise Mesh" subtitle="Gradient mesh with procedural grain for physical depth." />
    </NoiseMesh>
  ),
  "grid-pattern": () => (
    <GridPattern className="min-h-[380px]" opacity={0.3} fade>
      <BgDemo title="Grid Pattern" subtitle="Crisp dot grid with radial fade. Adapts to any surface." />
    </GridPattern>
  ),
  "beams-background": () => (
    <BeamsBackground className="min-h-[380px]" beamCount={8}>
      <BgDemo title="Beams Background" subtitle="Diagonal light beams sweep continuously across a dark surface." />
    </BeamsBackground>
  ),
  "particle-field": () => (
    <ParticleField className="min-h-[380px]" particleCount={60}>
      <BgDemo title="Particle Field" subtitle="Canvas particles drift and connect when close." />
    </ParticleField>
  ),
  "wave-background": () => (
    <WaveBackground className="min-h-[380px]">
      <BgDemo title="Wave Background" subtitle="Layered SVG waves animate at the base of any section." />
    </WaveBackground>
  ),
  "dot-grid": () => (
    <DotGrid className="min-h-[380px]" animate>
      <BgDemo title="Dot Grid" subtitle="Canvas dot grid with a ripple pulse wave from the center." />
    </DotGrid>
  ),
  "gradient-mesh": () => (
    <GradientMesh className="min-h-[380px]">
      <BgDemo title="Gradient Mesh" subtitle="Multi-color gradient morphs continuously in the background." />
    </GradientMesh>
  ),

  // ── Text ─────────────────────────────────────────────────────────────
  "text-pressure": () => (
    <div className="flex min-h-[380px] flex-col items-center justify-center gap-6 bg-[#09090b] px-6 py-10 select-none">
      <p className="text-[10px] uppercase tracking-widest text-zinc-600 font-mono">
        Move cursor over the text
      </p>
      <TextPressure
        text="PRESSURE"
        fontSize="clamp(3rem, 9vw, 6rem)"
        maxDistance={180}
        maxWeight={900}
        minWeight={100}
        maxWidth={130}
        minWidth={70}
        maxSlant={-10}
        color="#fafafa"
      />
      <TextPressure
        text="TYPOGRAPHY"
        fontSize="clamp(1.4rem, 4vw, 2.8rem)"
        maxDistance={150}
        maxWeight={800}
        minWeight={100}
        maxWidth={120}
        minWidth={80}
        maxSlant={-8}
        color="#52525b"
      />
    </div>
  ),
  "scramble-text": () => (
    <PreviewShell>
        <ScrambleText
            text="CRAFT/UI LIBRARY"
            className="text-3xl font-semibold tracking-tight text-white"
            speed={35}
            loopDelay={1800}
        />
    </PreviewShell>
  ),
  "reveal-on-scroll": () => (
    <ScrollShell>
      {(ref) => (
        /*
         * Header visible (~60px) + spacer 340px → 1er bloc à ~400px,
         * hors du fold de 380px. Spacers de 280px entre blocs.
         * Total ≈ 1340px. La box scrolle et threshold={0} déclenche
         * dès qu'un seul pixel du mot entre dans la box.
         */
        <div style={{ paddingLeft: 32, paddingRight: 32, paddingBottom: 100 }}>
          <div className="flex items-center justify-between py-5 border-b border-zinc-800/60">
            <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-mono">
              Scroll pour révéler les mots
            </span>
            <span className="text-[10px] text-zinc-700 font-mono">↓</span>
          </div>

          <div style={{ height: 340 }} aria-hidden="true" />

          <RevealOnScroll
            className="text-3xl font-semibold text-white leading-tight tracking-tight"
            viewportRoot={ref as RefObject<Element>}
            once={false}
            threshold={0.5}
            stagger={0.09}
          >
            Beautiful interfaces worth building.
          </RevealOnScroll>

          <div style={{ height: 280 }} aria-hidden="true" />

          <RevealOnScroll
            className="text-sm text-zinc-400 leading-relaxed"
            stagger={0.06}
            viewportRoot={ref as RefObject<Element>}
            once={false}
            threshold={0.5}
          >
            Each word slides up from a hidden overflow clip.
          </RevealOnScroll>

          <div style={{ height: 280 }} aria-hidden="true" />

          <RevealOnScroll
            className="text-2xl font-semibold text-zinc-200 w-full tracking-tight"
            stagger={0.12}
            duration={0.7}
            viewportRoot={ref as RefObject<Element>}
            once={false}
            threshold={0.5}
          >
            Design. Animate. Ship.
          </RevealOnScroll>
        </div>
      )}
    </ScrollShell>
  ),
  "gradient-text": () => (
    <PreviewShell>
      <div className="text-center space-y-4">
        <GradientText className="text-4xl font-semibold tracking-tight" speed={4}>
          Gradient Text
        </GradientText>
        <br />
        <GradientText
          className="text-lg font-medium tracking-tight"
          colors={["#f472b6", "#fb923c", "#facc15"]}
          speed={3}
        >
          Animated shifting colors
        </GradientText>
      </div>
    </PreviewShell>
  ),
  "typing-text": () => (
    <PreviewShell>
      <div className="text-center space-y-2">
        <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono">Currently typing</p>
        <TypingText
          texts={["Magnetic buttons.", "Tilt cards.", "Aurora backgrounds.", "Particle bursts."]}
          className="text-2xl font-semibold text-white"
          speed={70}
          deleteSpeed={35}
          pauseDuration={1200}
        />
      </div>
    </PreviewShell>
  ),
  "split-text-reveal": () => (
    <PreviewShell>
      <div className="text-center space-y-4 max-w-xs">
        <SplitTextReveal className="text-3xl font-semibold text-white tracking-tight leading-snug">
          Every word slides up on mount.
        </SplitTextReveal>
      </div>
    </PreviewShell>
  ),

  // ── Buttons ───────────────────────────────────────────────────────────
  "magnetic-button": () => (
    <PreviewShell>
      <MagneticButton
        className="px-8 py-3 border border-zinc-700 text-zinc-100 text-sm font-medium rounded-full hover:border-zinc-400 transition-colors"
        strength={0.4}
      >
        Hover me
      </MagneticButton>
    </PreviewShell>
  ),
  "liquid-button": () => (
    <PreviewShell>
      <div className="flex gap-4">
        <LiquidButton
          className="px-8 py-3 text-sm font-medium rounded-full border border-white text-white"
          fillColor="#ffffff"
          textColor="#000000"
        >
          Liquid Fill
        </LiquidButton>
        <LiquidButton
          className="px-8 py-3 text-sm font-medium rounded-full border border-zinc-600 text-zinc-300"
          fillColor="#27272a"
          textColor="#fafafa"
        >
          Dark Fill
        </LiquidButton>
      </div>
    </PreviewShell>
  ),
  "spotlight-button": () => (
    <PreviewShell>
      <SpotlightButton
        className="px-8 py-3 text-sm font-medium rounded-full border border-zinc-700 text-zinc-100"
        spotlightSize={140}
      >
        Move cursor inside
      </SpotlightButton>
    </PreviewShell>
  ),
  "glitch-button": () => (
    <PreviewShell>
      <GlitchButton
        className="px-8 py-3 text-sm font-semibold uppercase tracking-wider border border-zinc-600 text-zinc-100 rounded"
        intensity={5}
      >
        Hover to glitch
      </GlitchButton>
    </PreviewShell>
  ),
  "ripple-button": () => (
    <PreviewShell>
      <RippleButton
        className="px-8 py-3 text-sm font-medium rounded-full bg-zinc-800 text-zinc-100 border border-zinc-700"
        rippleColor="rgba(255,255,255,0.2)"
      >
        Click for ripple
      </RippleButton>
    </PreviewShell>
  ),
  "creepy-button": () => (
    <PreviewShell>
      <div className="flex flex-wrap items-center justify-center gap-8 font-black">
        {/* Default — blue */}
        <CreepyButton>Default</CreepyButton>

        {/* Angry — red: override --cb-primary5 / --cb-primary6 on wrapper */}
        <div
          style={
            {
              "--cb-primary5": "hsl(0deg 90% 55%)",
              "--cb-primary6": "hsl(0deg 90% 45%)",
            } as React.CSSProperties
          }
        >
          <CreepyButton>Angry</CreepyButton>
        </div>

        {/* Cyber — green */}
        <div
          style={
            {
              "--cb-primary5": "hsl(140deg 70% 40%)",
              "--cb-primary6": "hsl(140deg 70% 30%)",
            } as React.CSSProperties
          }
        >
          <CreepyButton>Cyber</CreepyButton>
        </div>
      </div>
    </PreviewShell>
  ),

  // ── Cards ────────────────────────────────────────────────────────────
  "tilt-card": () => (
    <PreviewShell>
        <TiltCard>
            <div className="w-64 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono mb-3">Hover me</p>
                <h3 className="text-lg font-semibold text-zinc-100 mb-2">Tilt Card</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">3D perspective follows your cursor with spring physics.</p>
            </div>
        </TiltCard>
    </PreviewShell>
  ),
  "spotlight-card": () => (
    <PreviewShell>
      <SpotlightCard className="w-64 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
        <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono mb-3">Move cursor</p>
        <h3 className="text-lg font-semibold text-zinc-100 mb-2">Spotlight Card</h3>
        <p className="text-sm text-zinc-500 leading-relaxed">Radial gradient spotlight tracks your cursor inside the card.</p>
      </SpotlightCard>
    </PreviewShell>
  ),
  "glass-card": () => (
    <div
      className="flex min-h-[380px] items-center justify-center p-8"
      style={{
        background: "radial-gradient(ellipse at center, #1e1b4b 0%, #09090b 70%)",
      }}
    >
      <GlassCard className="w-64 p-6" blur={14} bgOpacity={0.06}>
        <p className="text-[11px] uppercase tracking-widest text-white/40 font-mono mb-3">Glass</p>
        <h3 className="text-lg font-semibold text-white mb-2">Glass Card</h3>
        <p className="text-sm text-white/50 leading-relaxed">Frosted glass with subtle refraction. Best over dark gradients.</p>
      </GlassCard>
    </div>
  ),
  "flip-card": () => (
    <PreviewShell>
      <FlipCard
        width={240}
        height={300}
        front={
          <div className="flex h-full flex-col items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 p-6 text-center">
            <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono mb-3">Front</p>
            <h3 className="text-lg font-semibold text-zinc-100 mb-2">Click to flip</h3>
            <p className="text-sm text-zinc-500">Click anywhere on this card to reveal the back.</p>
          </div>
        }
        back={
          <div className="flex h-full flex-col items-center justify-center rounded-xl border border-zinc-600 bg-zinc-800 p-6 text-center">
            <p className="text-[11px] uppercase tracking-widest text-zinc-500 font-mono mb-3">Back</p>
            <h3 className="text-lg font-semibold text-zinc-100 mb-2">The back face</h3>
            <p className="text-sm text-zinc-400">Click again to flip back.</p>
          </div>
        }
      />
    </PreviewShell>
  ),
  "magnetic-card": () => (
    <PreviewShell>
      <MagneticCard className="w-64 rounded-xl border border-zinc-800 bg-zinc-900 p-6" strength={0.12}>
        <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono mb-3">Hover me</p>
        <h3 className="text-lg font-semibold text-zinc-100 mb-2">Magnetic Card</h3>
        <p className="text-sm text-zinc-500 leading-relaxed">Subtle magnetic pull follows your cursor with spring smoothing.</p>
      </MagneticCard>
    </PreviewShell>
  ),

  // ── Forms ─────────────────────────────────────────────────────────────
  "floating-input": () => (
    <PreviewShell>
      <div className="w-72 space-y-6">
        <FloatingInput label="Name" id="preview-name" />
        <FloatingInput label="Email address" id="preview-email" type="email" />
        <FloatingInput label="Password" id="preview-pass" type="password" />
      </div>
    </PreviewShell>
  ),
  "animated-checkbox": () => (
    <PreviewShell>
      <div className="space-y-5">
        <AnimatedCheckbox label="Design with intention" />
        <br />
        <AnimatedCheckbox label="Animate with purpose" color="#ffffff" />
        <br />
        <AnimatedCheckbox label="Ship with confidence" color="#22d3ee" />
      </div>
    </PreviewShell>
  ),
  "otp-input": () => (
    <PreviewShell>
      <div className="space-y-4 text-center">
        <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono">Enter verification code</p>
        <OTPInput length={6} />
      </div>
    </PreviewShell>
  ),
  "search-bar": () => (
    <PreviewShell>
      <SearchBar placeholder="Search components..." autoExpand />
    </PreviewShell>
  ),

  // ── Scroll ────────────────────────────────────────────────────────────
  "scroll-progress": () => (
    <ScrollShell>
      {(ref) => (
        <>
          {/* Bar sticks to top of this box and tracks its scroll */}
          <ScrollProgress
            container={ref as RefObject<HTMLElement>}
            color="#ffffff"
            height={3}
            zIndex={10}
            position="top"
          />
          <div className="px-8 pt-10 pb-8 space-y-5">
            <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono">
              Scroll inside this box
            </p>
            {Array.from({ length: 10 }).map((_, i) => (
              <p key={i} className="text-sm text-zinc-500 leading-relaxed max-w-sm">
                La barre avance au fur et à mesure que tu scrolles dans cette box.
                Elle track ce conteneur, pas la page.
              </p>
            ))}
          </div>
        </>
      )}
    </ScrollShell>
  ),
  "parallax-section": () => (
    <ScrollShell>
      {(ref) => (
        <div style={{ height: 900 }}>
          <ParallaxSection
            container={ref as RefObject<HTMLElement>}
            className="flex items-center justify-center"
            speed={0.5}
          >
            <div className="text-center py-32 space-y-4 px-8">
              <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono">
                Scroll dans la box
              </p>
              <h3 className="text-3xl font-semibold text-zinc-100 tracking-tight">
                Parallax Layer
              </h3>
              <p className="text-sm text-zinc-500 max-w-xs mx-auto leading-relaxed">
                Ce contenu se déplace plus lentement que le scroll de cette box.
              </p>
            </div>
          </ParallaxSection>
        </div>
      )}
    </ScrollShell>
  ),
  "sticky-reveal": () => (
    <ScrollShell>
      {(ref) => (
        <div className="px-6 py-4">
          <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono mb-2 pb-2">
            Scroll pour révéler
          </p>
          <StickyReveal
            sectionHeight={260}
            viewportRoot={ref as RefObject<Element>}
          >
            {[
              <div key={0} className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono mb-2">01</p>
                <h4 className="text-lg font-semibold text-zinc-100">Design with care</h4>
              </div>,
              <div key={1} className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono mb-2">02</p>
                <h4 className="text-lg font-semibold text-zinc-100">Animate with purpose</h4>
              </div>,
              <div key={2} className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono mb-2">03</p>
                <h4 className="text-lg font-semibold text-zinc-100">Ship with confidence</h4>
              </div>,
            ]}
          </StickyReveal>
        </div>
      )}
    </ScrollShell>
  ),
  "horizontal-scroll": () => (
    /* HorizontalScroll est fondamentalement window-based (GSAP pin).
       On montre ici le layout CSS fallback : scroll horizontal natif. */
    <div className="min-h-[380px] bg-[#09090b] flex flex-col justify-center gap-4">
      <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono text-center pt-6">
        Drag / scroll horizontalement
      </p>
      <div className="overflow-x-auto flex gap-4 px-8 pb-6" style={{ scrollSnapType: "x mandatory" }}>
        {["Motion", "Physics", "Easing", "Spring", "Timing", "Stagger", "Scrub"].map((label) => (
          <div
            key={label}
            className="shrink-0 w-44 h-48 rounded-xl border border-zinc-800 bg-zinc-900 flex flex-col items-center justify-center gap-2"
            style={{ scrollSnapAlign: "start" }}
          >
            <span className="text-zinc-100 font-semibold text-sm">{label}</span>
            <span className="text-zinc-700 text-[11px] font-mono">panel</span>
          </div>
        ))}
      </div>
    </div>
  ),

  // ── GSAP ─────────────────────────────────────────────────────────────
  "stagger-reveal": () => (
    <PreviewShell>
      <StaggerReveal
        items={["Design systems", "Component libraries", "Animation patterns", "Scroll interactions", "Spring physics"]}
        itemClassName="text-zinc-100 text-base font-medium py-2 border-b border-zinc-800"
        stagger={0.1}
      />
    </PreviewShell>
  ),
  "counter-animation": () => (
    <PreviewShell>
      <div className="grid grid-cols-3 gap-8">
        <div className="text-center">
          <CounterAnimation to={42} suffix="k" className="text-4xl font-bold text-white font-mono" />
          <p className="text-[11px] text-zinc-500 mt-1 uppercase tracking-wider font-mono">Downloads</p>
        </div>
        <div className="text-center">
          <CounterAnimation to={98.7} decimals={1} suffix="%" className="text-4xl font-bold text-white font-mono" />
          <p className="text-[11px] text-zinc-500 mt-1 uppercase tracking-wider font-mono">Uptime</p>
        </div>
        <div className="text-center">
          <CounterAnimation to={12} prefix="v" className="text-4xl font-bold text-white font-mono" />
          <p className="text-[11px] text-zinc-500 mt-1 uppercase tracking-wider font-mono">Version</p>
        </div>
      </div>
    </PreviewShell>
  ),
  "path-draw": () => (
    <PreviewShell>
      <PathDraw
        path="M 10 50 C 30 20 50 80 70 50 C 90 20 110 80 130 50 C 150 20 170 80 190 50"
        color="#ffffff"
        strokeWidth={2}
        width={200}
        height={80}
        duration={2}
        loop
      />
    </PreviewShell>
  ),
  "text-scrub": () => (
    <ScrollShell>
      {(ref) => (
        <div>
          <div className="px-8 pt-8 pb-4">
            <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono">
              Scroll pour scrubber
            </p>
          </div>
          <div style={{ height: 320 }} />
          <TextScrub
            container={ref as RefObject<HTMLElement>}
            text="Scroll pour animer chaque mot au fur et à mesure que tu passes à travers cette section."
            className="px-8 text-2xl font-semibold leading-relaxed text-zinc-100"
            triggerStart="start end"
            triggerEnd="end start"
          />
          <div style={{ height: 400 }} />
        </div>
      )}
    </ScrollShell>
  ),

  // ── Effects ───────────────────────────────────────────────────────────
  "cursor-follower": () => (
    <div className="relative min-h-[380px] bg-[#09090b] flex items-center justify-center overflow-hidden">
      <CursorFollower size={32} color="rgba(255,255,255,0.6)" lag={0.1} />
      <div className="text-center space-y-3 pointer-events-none">
        <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono">Move your cursor</p>
        <p className="text-zinc-400 text-sm">A lagged circle follows your cursor anywhere on this preview.</p>
      </div>
    </div>
  ),
  "ripple-effect": () => (
    <RippleEffect
      className="min-h-[380px] bg-[#09090b] flex items-center justify-center cursor-pointer"
      color="rgba(255,255,255,0.2)"
    >
      <div className="text-center space-y-2 pointer-events-none">
        <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono">Click anywhere</p>
        <p className="text-zinc-400 text-sm">Ripple expands from your click point.</p>
      </div>
    </RippleEffect>
  ),
  "logo-ticker": () => (
    <PreviewShell>
        <LogoTicker />
    </PreviewShell>
  ),
  "magnetic-area": () => (
    <PreviewShell>
      <MagneticArea strength={0.35} radius={100}>
        {["01", "02", "03", "04"].map((n) => (
          <div
            key={n}
            className="w-16 h-16 rounded-xl border border-zinc-700 bg-zinc-900 flex items-center justify-center text-zinc-300 font-mono text-sm font-medium"
          >
            {n}
          </div>
        ))}
      </MagneticArea>
    </PreviewShell>
  ),
  "glitch-image": () => (
    <PreviewShell>
      <GlitchImage
        src="https://picsum.photos/seed/craft-ui-glitch/320/220"
        alt="Sample image with glitch effect"
        width={320}
        height={220}
        intensity={10}
        className="rounded-xl overflow-hidden"
      />
    </PreviewShell>
  ),
  "particle-burst": () => (
    <ParticleBurst
      className="min-h-[380px] bg-[#09090b] flex items-center justify-center cursor-pointer"
      particleCount={16}
      maxDistance={130}
    >
      <div className="text-center space-y-2 pointer-events-none">
        <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono">Click anywhere</p>
        <p className="text-zinc-400 text-sm">Particles burst from the click point.</p>
      </div>
    </ParticleBurst>
  ),

  // ── UI ───────────────────────────────────────────────────────────────
  "badge": () => (
    <PreviewShell>
      <div className="flex flex-wrap gap-4 items-center justify-center">
        <Badge colors={["#3b82f6","#8b5cf6","#ec4899","#f97316"]} speed={3}>New</Badge>
        <Badge colors={["#22c55e","#06b6d4"]} speed={4} borderWidth={1.5}>Live</Badge>
        <Badge colors={["#f97316","#facc15","#fb923c"]} speed={2.5}>Beta</Badge>
      </div>
    </PreviewShell>
  ),
  "avatar": () => (
    <PreviewShell>
      <div className="space-y-6 text-center">
        <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono">Hover to spread</p>
        <Avatar
          avatars={[
            { alt: "Alice", initials: "AL", color: "#3b82f6" },
            { alt: "Bob", initials: "BO", color: "#8b5cf6" },
            { alt: "Cara", initials: "CA", color: "#ec4899" },
            { alt: "Dan", initials: "DA", color: "#f97316" },
            { alt: "Eve", initials: "EV", color: "#22c55e" },
            { alt: "Frank", initials: "FR", color: "#06b6d4" },
          ]}
          size={40}
          max={5}
        />
      </div>
    </PreviewShell>
  ),
  "tooltip": () => (
    <PreviewShell>
      <div className="flex items-center gap-8">
        {(["top","right","bottom","left"] as const).map((side) => (
          <Tooltip key={side} content={side + " tooltip"} side={side} delay={100}>
            <button className="px-3 py-1.5 text-xs font-mono text-zinc-400 border border-zinc-800 rounded-lg hover:border-zinc-600 transition-colors">
              {side}
            </button>
          </Tooltip>
        ))}
      </div>
    </PreviewShell>
  ),
  "toast": () => {
    function ToastPreview() {
      const [show, setShow] = useState(true)
      const [variant, setVariant] = useState<"default"|"success"|"error"|"warning">("success")
      return (
        <PreviewShell>
          <div className="flex gap-2 flex-wrap justify-center">
            {(["default","success","error","warning"] as const).map((v) => (
              <button
                key={v}
                onClick={() => { setVariant(v); setShow(true) }}
                className="px-3 py-1.5 text-xs font-mono text-zinc-400 border border-zinc-800 rounded-lg hover:border-zinc-600 transition-colors capitalize"
              >
                {v}
              </button>
            ))}
          </div>
          <Toast show={show} message="Action completed" description="Changes saved successfully." variant={variant} duration={3000} onDismiss={() => setShow(false)} />
        </PreviewShell>
      )
    }
    return <ToastPreview />
  },
  "modal": () => {
    function ModalPreview() {
      const [open, setOpen] = useState(false)
      return (
        <PreviewShell>
          <button onClick={() => setOpen(true)} className="px-5 py-2 text-sm font-medium text-zinc-900 bg-white rounded-lg hover:bg-zinc-100 transition-colors">
            Open modal
          </button>
          <Modal open={open} onClose={() => setOpen(false)} title="Confirm action" description="This action cannot be undone. Are you sure you want to continue?">
            <div className="flex gap-2 justify-end mt-4">
              <button onClick={() => setOpen(false)} className="px-4 py-1.5 text-sm text-zinc-400 border border-zinc-800 rounded-lg">Cancel</button>
              <button onClick={() => setOpen(false)} className="px-4 py-1.5 text-sm text-zinc-900 bg-white rounded-lg">Confirm</button>
            </div>
          </Modal>
        </PreviewShell>
      )
    }
    return <ModalPreview />
  },
  "drawer": () => {
    function DrawerPreview() {
      const [open, setOpen] = useState(false)
      const [side, setSide] = useState<"bottom"|"left"|"right">("bottom")
      return (
        <PreviewShell>
          <div className="flex gap-2 flex-wrap justify-center">
            {(["bottom","left","right"] as const).map((s) => (
              <button key={s} onClick={() => { setSide(s); setOpen(true) }} className="px-3 py-1.5 text-xs font-mono text-zinc-400 border border-zinc-800 rounded-lg hover:border-zinc-600 transition-colors capitalize">{s}</button>
            ))}
          </div>
          <Drawer open={open} onClose={() => setOpen(false)} side={side} title="Drawer panel">
            <p className="text-sm text-zinc-400 leading-relaxed">Slide from {side}. Drag down to dismiss on mobile.</p>
          </Drawer>
        </PreviewShell>
      )
    }
    return <DrawerPreview />
  },
  "tabs": () => (
    <PreviewShell>
      <div className="w-72 space-y-6">
        <Tabs
          tabs={[
            { id: "design", label: "Design", content: "Visual decisions that matter — spacing, color, and motion working in harmony." },
            { id: "build", label: "Build", content: "Components that are production-ready and copy-paste friendly." },
            { id: "ship", label: "Ship", content: "From prototype to production without compromising on craft." },
          ]}
        />
      </div>
    </PreviewShell>
  ),
  "accordion": () => (
    <PreviewShell>
      <div className="w-72">
        <Accordion
          defaultOpen={["q1"]}
          items={[
            { id: "q1", title: "What makes a component good?", content: "A good component does one thing well, handles its own state, and gives the user clear feedback on every interaction." },
            { id: "q2", title: "When should I animate?", content: "Animate when motion helps the user understand what changed — not to fill silence." },
            { id: "q3", title: "How do I pick a spring?", content: "Start with stiffness 300 and damping 25. Stiffer for buttons, looser for decorative motion." },
          ]}
        />
      </div>
    </PreviewShell>
  ),
  "stepper": () => {
    function StepperPreview() {
      const [step, setStep] = useState(1)
      return (
        <PreviewShell>
          <div className="w-full max-w-sm space-y-6">
            <Stepper steps={[{ title: "Account" }, { title: "Details" }, { title: "Review" }, { title: "Done" }]} currentStep={step} />
            <div className="flex gap-2 justify-center">
              <button onClick={() => setStep(Math.max(0, step - 1))} className="px-3 py-1 text-xs text-zinc-400 border border-zinc-800 rounded" disabled={step === 0}>Back</button>
              <button onClick={() => setStep(Math.min(4, step + 1))} className="px-3 py-1 text-xs text-zinc-400 border border-zinc-800 rounded" disabled={step === 4}>Next</button>
            </div>
          </div>
        </PreviewShell>
      )
    }
    return <StepperPreview />
  },
  "progress-bar": () => (
    <PreviewShell>
      <div className="w-72 space-y-5">
        <ProgressBar value={72} label="Storage" color="#ffffff" />
        <ProgressBar value={45} label="Upload" color="#22c55e" height={4} />
        <ProgressBar value={91} label="CPU" color="#ef4444" height={8} showShimmer={false} />
      </div>
    </PreviewShell>
  ),
  "kbd": () => (
    <PreviewShell>
      <div className="flex flex-col gap-4 items-center">
        <div className="flex items-center gap-1 text-zinc-400 text-sm">
          <Kbd>⌘</Kbd><Kbd>K</Kbd>
          <span className="ml-2 text-zinc-600 text-xs">Command palette</span>
        </div>
        <div className="flex items-center gap-1 text-zinc-400 text-sm">
          <Kbd>⌃</Kbd><Kbd>⇧</Kbd><Kbd>P</Kbd>
          <span className="ml-2 text-zinc-600 text-xs">Command palette (Win)</span>
        </div>
        <div className="flex items-center gap-1 text-zinc-400 text-sm">
          <Kbd size="lg">ESC</Kbd>
          <span className="ml-2 text-zinc-600 text-xs">Dismiss</span>
        </div>
      </div>
    </PreviewShell>
  ),
  "tag": () => {
    function TagPreview() {
      const [tags, setTags] = useState(["React","TypeScript","Motion","Dark mode"])
      return (
        <PreviewShell>
          <div className="space-y-3 text-center">
            <p className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono">Click × to remove</p>
            <TagGroup>
              {tags.map((t) => (
                <Tag key={t} onRemove={() => setTags(tags.filter((x) => x !== t))} color={["#60a5fa","#818cf8","#22d3ee","#4ade80"][tags.indexOf(t) % 4]}>
                  {t}
                </Tag>
              ))}
            </TagGroup>
          </div>
        </PreviewShell>
      )
    }
    return <TagPreview />
  },

  // ── Forms (new) ──────────────────────────────────────────────────────
  "password-input": () => (
    <PreviewShell>
      <div className="w-72 space-y-4">
        <PasswordInput label="Password" placeholder="Enter your password" />
        <PasswordInput label="Confirm password" error="Passwords do not match" />
      </div>
    </PreviewShell>
  ),
  "toggle": () => {
    function TogglePreview() {
      const [states, setStates] = useState({ notifications: true, darkMode: false, sync: true })
      return (
        <PreviewShell>
          <div className="space-y-4">
            {(Object.entries(states) as [keyof typeof states, boolean][]).map(([key, val]) => (
              <Toggle key={key} checked={val} onChange={(v) => setStates({ ...states, [key]: v })} label={key.charAt(0).toUpperCase() + key.slice(1)} />
            ))}
            <div className="flex gap-4 pt-2">
              <Toggle checked={true} onChange={() => {}} size="sm" label="sm" />
              <Toggle checked={true} onChange={() => {}} size="md" label="md" />
              <Toggle checked={true} onChange={() => {}} size="lg" label="lg" />
            </div>
          </div>
        </PreviewShell>
      )
    }
    return <TogglePreview />
  },
  "slider": () => {
    function SliderPreview() {
      const [vol, setVol] = useState(68)
      const [bright, setBright] = useState(40)
      return (
        <PreviewShell>
          <div className="w-72 space-y-6">
            <Slider label="Volume" value={vol} onChange={setVol} />
            <Slider label="Brightness" value={bright} onChange={setBright} min={0} max={100} step={5} />
          </div>
        </PreviewShell>
      )
    }
    return <SliderPreview />
  },
  "select": () => (
    <PreviewShell>
      <div className="w-64 space-y-4">
        <Select label="Framework" placeholder="Choose a framework" options={[{ value: "next", label: "Next.js" }, { value: "remix", label: "Remix" }, { value: "astro", label: "Astro" }, { value: "nuxt", label: "Nuxt" }]} />
        <Select label="Theme" options={[{ value: "dark", label: "Dark" }, { value: "light", label: "Light" }, { value: "auto", label: "Auto" }]} />
      </div>
    </PreviewShell>
  ),
  "textarea": () => (
    <PreviewShell>
      <div className="w-72 space-y-4">
        <Textarea label="Message" placeholder="Write something thoughtful..." maxLength={200} rows={3} />
        <Textarea label="Bio" placeholder="Tell us about yourself..." rows={2} />
      </div>
    </PreviewShell>
  ),
  "file-upload": () => (
    <PreviewShell>
      <div className="w-72">
        <FileUpload accept="image/*,.pdf" multiple label="Drop images or PDFs here" maxSizeMb={5} />
      </div>
    </PreviewShell>
  ),
  "color-picker": () => {
    function ColorPickerPreview() {
      const [color, setColor] = useState("#60a5fa")
      return (
        <PreviewShell>
          <div className="space-y-4">
            <ColorPicker value={color} onChange={setColor} label="Accent color" />
            <div className="w-32 h-10 rounded-lg transition-colors duration-200" style={{ backgroundColor: color + "40", border: `1px solid ${color}40` }} />
          </div>
        </PreviewShell>
      )
    }
    return <ColorPickerPreview />
  },

  // ── Navigation ───────────────────────────────────────────────────────
  "breadcrumb": () => (
    <PreviewShell>
      <div className="space-y-5">
        <Breadcrumb items={[{ label: "Home", href: "#" }, { label: "Components", href: "#" }, { label: "Breadcrumb" }]} separator="chevron" />
        <Breadcrumb items={[{ label: "Library", href: "#" }, { label: "Navigation", href: "#" }, { label: "Breadcrumb" }]} separator="slash" />
        <Breadcrumb items={[{ label: "Docs", href: "#" }, { label: "API", href: "#" }, { label: "Props" }]} separator="dot" />
      </div>
    </PreviewShell>
  ),
  "pagination": () => {
    function PaginationPreview() {
      const [page, setPage] = useState(4)
      return (
        <PreviewShell>
          <div className="space-y-4 text-center">
            <Pagination total={12} page={page} onPageChange={setPage} />
            <p className="text-xs text-zinc-600 font-mono">Page {page} of 12</p>
          </div>
        </PreviewShell>
      )
    }
    return <PaginationPreview />
  },
  "bottom-nav": () => (
    <PreviewShell>
      <div className="w-72 overflow-hidden rounded-2xl border border-zinc-800">
        <div className="bg-[#09090b] h-24 flex items-center justify-center">
          <p className="text-xs text-zinc-600 font-mono">App content</p>
        </div>
        <BottomNav
          items={[
            { id: "home", label: "Home", icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 7.5L9 2l6 5.5V15a1 1 0 01-1 1H4a1 1 0 01-1-1V7.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg> },
            { id: "search", label: "Search", icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="8" cy="8" r="5" stroke="currentColor" strokeWidth="1.3"/><path d="M12 12l4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg> },
            { id: "library", label: "Library", icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.3"/><rect x="10" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.3"/><rect x="2" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.3"/><rect x="10" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.3"/></svg> },
            { id: "profile", label: "Profile", icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="6" r="3" stroke="currentColor" strokeWidth="1.3"/><path d="M2 16c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg> },
          ]}
        />
      </div>
    </PreviewShell>
  ),
  "nav-menu": () => (
    <PreviewShell>
      <NavMenu
        trigger={
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-zinc-300 border border-zinc-800 rounded-lg hover:border-zinc-600 transition-colors">
            Components
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
          </button>
        }
        items={[
          { label: "Badge", description: "Rotating gradient border", href: "#" },
          { label: "Avatar", description: "Stacked group with hover spread", href: "#" },
          { label: "Modal", description: "Spring-animated dialog", href: "#" },
          { label: "Drawer", description: "Physics-based slide panel", href: "#" },
        ]}
      />
    </PreviewShell>
  ),
  "command-menu": () => {
    function CommandMenuPreview() {
      const [open, setOpen] = useState(false)
      return (
        <PreviewShell>
          <div className="space-y-3 text-center">
            <button
              onClick={() => setOpen(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-zinc-400 border border-zinc-800 rounded-lg hover:border-zinc-600 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/><path d="M10 10l3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
              Search commands...
              <kbd className="ml-1 text-[10px] px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 rounded font-mono text-zinc-600">⌘K</kbd>
            </button>
            <p className="text-[10px] text-zinc-700 font-mono">or press ⌘K</p>
          </div>
          <CommandMenu
            open={open}
            onOpenChange={setOpen}
            items={[
              { id: "1", label: "Toggle dark mode", shortcut: "⌘D" },
              { id: "2", label: "Copy component", shortcut: "⌘C", description: "Copy the current component code" },
              { id: "3", label: "View on GitHub", description: "Open in a new tab" },
              { id: "4", label: "Report issue", description: "File a bug or feature request" },
              { id: "5", label: "Documentation", description: "Read the full API reference" },
            ]}
          />
        </PreviewShell>
      )
    }
    return <CommandMenuPreview />
  },

  // ── Feedback ─────────────────────────────────────────────────────────
  "skeleton": () => (
    <PreviewShell>
      <div className="w-72 space-y-6">
        <Skeleton variant="avatar" />
        <Skeleton variant="card" />
        <Skeleton variant="text" lines={4} />
      </div>
    </PreviewShell>
  ),
  "loading-dots": () => (
    <PreviewShell>
      <div className="flex flex-col items-center gap-6">
        <LoadingDots />
        <LoadingDots size={8} color="#60a5fa" gap={6} />
        <LoadingDots size={5} color="#71717a" gap={4} />
      </div>
    </PreviewShell>
  ),
  "loading-spinner": () => (
    <PreviewShell>
      <div className="flex items-center gap-10">
        <div className="flex flex-col items-center gap-3">
          <LoadingSpinner variant="arc" size={36} />
          <span className="text-[10px] text-zinc-700 font-mono">arc</span>
        </div>
        <div className="flex flex-col items-center gap-3">
          <LoadingSpinner variant="dots" size={36} />
          <span className="text-[10px] text-zinc-700 font-mono">dots</span>
        </div>
        <div className="flex flex-col items-center gap-3">
          <LoadingSpinner variant="pulse" size={36} />
          <span className="text-[10px] text-zinc-700 font-mono">pulse</span>
        </div>
      </div>
    </PreviewShell>
  ),
  "empty-state": () => (
    <PreviewShell>
      <EmptyState
        title="No components yet"
        description="Start building your library by adding your first component."
        action={<button className="px-4 py-1.5 text-sm text-zinc-900 bg-white rounded-lg font-medium">Add component</button>}
      />
    </PreviewShell>
  ),
  "success-state": () => (
    <PreviewShell>
      <SuccessState
        title="Changes saved!"
        description="Your component has been updated and is ready to use."
        action={<button className="px-4 py-1.5 text-sm text-zinc-400 border border-zinc-800 rounded-lg">Back to library</button>}
      />
    </PreviewShell>
  ),
  "error-state": () => (
    <PreviewShell>
      <ErrorState
        title="Build failed"
        description="TypeScript found 3 errors. Fix them before deploying."
        action={<button className="px-4 py-1.5 text-sm text-zinc-400 border border-zinc-800 rounded-lg">View errors</button>}
      />
    </PreviewShell>
  ),

  // ── Data Display ─────────────────────────────────────────────────────
  "stat-card": () => (
    <PreviewShell>
      <div className="flex justify-center items-center flex-wrap-reverse gap-8">
        <StatCard value={12847} label="Downloads" suffix="+" trend={8.2} />
        <StatCard value={98.7} label="Uptime" suffix="%" decimals={1} trend={0.3} />
        <StatCard value={42} label="Components" trend={-2} />
      </div>
    </PreviewShell>
  ),
  "timeline": () => (
    <PreviewShell>
      <div className="w-72">
        <Timeline
          items={[
            { id: "1", title: "Component designed", date: "9:00", description: "Initial wireframes approved by the team.", variant: "success" },
            { id: "2", title: "Code shipped", date: "11:30", description: "PR merged to main branch.", variant: "success" },
            { id: "3", title: "Tests failing", date: "13:00", description: "CI pipeline reports 2 failures.", variant: "error" },
            { id: "4", title: "Fix deployed", date: "14:15", description: "Hotfix landed in production." },
          ]}
        />
      </div>
    </PreviewShell>
  ),
  "table": () => (
    <PreviewShell>
      <div className="w-full max-w-lg">
        <Table
          columns={[
            { key: "name" as const, label: "Component", sortable: true },
            { key: "category" as const, label: "Category", sortable: true },
            { key: "deps" as const, label: "Deps" },
          ]}
          data={[
            { name: "Badge", category: "UI", deps: "framer-motion" },
            { name: "Toggle", category: "Forms", deps: "framer-motion" },
            { name: "Skeleton", category: "Feedback", deps: "framer-motion" },
            { name: "StatCard", category: "Data", deps: "framer-motion" },
          ]}
        />
      </div>
    </PreviewShell>
  ),
  "code-snippet": () => (
    <PreviewShell>
      <div className="w-full max-w-sm">
        <CodeSnippet
          filename="Toggle.tsx"
          language="tsx"
          code={`import { Toggle } from "@/components"

export function Demo() {
  const [on, setOn] = useState(false)
  return (
    <Toggle
      checked={on}
      onChange={setOn}
      label="Enable feature"
    />
  )
}`}
        />
      </div>
    </PreviewShell>
  ),
  "callout": () => (
    <PreviewShell>
      <div className="w-80 space-y-3">
        <Callout variant="info" title="Tip">Import from the component file directly for tree-shaking.</Callout>
        <Callout variant="warning" title="Breaking change">The API changed in v2. Update your imports.</Callout>
        <Callout variant="error" title="Error">Failed to resolve module. Check your paths.</Callout>
        <Callout variant="success" title="Done">All components compiled successfully.</Callout>
      </div>
    </PreviewShell>
  ),
}

interface PreviewWrapperProps {
  slug: string
}

export function PreviewWrapper({ slug }: PreviewWrapperProps) {
  const Preview = previewMap[slug]
  if (!Preview) {
    return (
      <div className="flex min-h-[380px] items-center justify-center text-zinc-600 text-sm">
        No preview available
      </div>
    )
  }
  return <Preview />
}
