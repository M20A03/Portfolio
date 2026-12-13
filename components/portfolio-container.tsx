"use client";
import { useRef as useFlagshipStoryRef, useEffect as useFlagshipStoryEffect } from "react";
import { useState as useFlagshipDeckState } from "react";

import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ProjectsSection } from "@/components/projects-section";
import { SkillsSection } from "@/components/skills-section";
import { CertificationsSection } from "@/components/certifications-section";
import { ContactSection } from "@/components/contact-section";
import { JourneySection } from "@/components/journey-section";
import { ProofSection } from "@/components/proof-section";
import { AIAssistant } from "@/components/ai-assistant";
import { ScrollProgress } from "@/components/scroll-progress";
import { ScrollToTop } from "@/components/scroll-to-top";
import { SectionDivider } from "@/components/section-divider";
import { LinearAtmosphere } from "@/components/linear-atmosphere";
import { CommandPalette } from "@/components/command-palette";
import { Separator } from "@/components/ui/separator";
import { Github, Linkedin, Mail, Heart, Sparkles } from "lucide-react";
import { motion, type HTMLMotionProps } from "framer-motion";

const siteUrl = "https://www.mayankraj.me";

const footerLinks = [
  { label: "About", href: "/#about" },
  { label: "Journey", href: "/#journey" },
  { label: "Projects", href: "/#projects" },
  { label: "Proof", href: "/#proof" },
  { label: "Skills", href: "/#skills" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Contact", href: "/#contact" },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/M20A03",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mayank-raj-gupta",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:mayankrajgupta01@gmail.com",
    icon: Mail,
  },
];

// Lightweight, 60fps GPU-composited fade-up without spring mass
const sectionAnimation: HTMLMotionProps<"div"> = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45, ease: [0.25, 1, 0.5, 1] },
};

export function PortfolioContainer() {
  const profilePageLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: "Mayank Raj Gupta | Full Stack Developer Portfolio",
    url: siteUrl,
    mainEntity: {
      "@type": "Person",
      name: "Mayank Raj Gupta",
      jobTitle: "Full Stack Developer",
      url: siteUrl,
      sameAs: [
        "https://github.com/M20A03",
        "https://www.linkedin.com/in/mayank-raj-gupta",
      ],
    },
  };

  return (
    <main id="main-content" className="min-h-screen bg-transparent relative selection:bg-primary/20">
      <LinearAtmosphere />
      <CommandPalette />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageLd) }}
      />
      <ScrollProgress />

      <HeroSection />

      <SectionDivider />

      <motion.div {...sectionAnimation}>
        <AboutSection />
      </motion.div>

      <SectionDivider flip />

      <motion.div {...sectionAnimation}>
        <JourneySection />
      </motion.div>

      <SectionDivider />

      <motion.div {...sectionAnimation}>
      <FlagshipScrollStory />
      <FlagshipSpatialDeck />
        <ProjectsSection />
      </motion.div>

      <SectionDivider flip />

      <motion.div {...sectionAnimation}>
        <ProofSection />
      </motion.div>

      <SectionDivider />

      <motion.div {...sectionAnimation}>
        <SkillsSection />
      </motion.div>

      <SectionDivider />

      <motion.div {...sectionAnimation}>
        <CertificationsSection />
      </motion.div>

      <SectionDivider flip />

      <motion.div {...sectionAnimation}>
        <ContactSection />
      </motion.div>

      <AIAssistant />
      <ScrollToTop />

      {/* ─── Footer ─────────────────────────────────────────── */}
      <motion.footer
        {...sectionAnimation}
        className="pt-0 pb-10 px-6 md:px-12 bg-transparent"
      >
        <Separator className="mb-10" />
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div className="space-y-3">
            <p className="text-lg font-bold bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
              Mayank Raj Gupta
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              BCA Student &amp; Full‑Stack Developer passionate about building
              clean, accessible, and performant web experiences.
            </p>
            <p className="text-xs text-muted-foreground/80 leading-relaxed pt-1">
              <span className="font-semibold text-primary inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-primary" /> AntiGravity Skill:
              </span>{" "}
              Proficient in autonomous multi-agent AI pair-programming, prompt engineering, and rapid architectural execution.
            </p>
            <div className="flex gap-3 pt-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Navigation
            </p>
            <ul className="space-y-2">
              {footerLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Built with */}
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Built with
            </p>
            <div className="flex flex-wrap gap-2">
              {["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Motion", "AntiGravity AI", "shadcn/ui"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-1 rounded-full border border-border text-muted-foreground"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        <Separator className="mb-6" />

        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Mayank Raj Gupta. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> in India
          </p>
        </div>
      </motion.footer>
    </main>
  );
}

// User-controlled spatial carousel; no global wheel/touch interception or animation loop.
function FlagshipSpatialDeck() {
  const items = [["Retail experience","/images/amazon-clone.png","#projects"],["LumiGlow","/images/lumi-glow.png","#projects"],["Credex","/images/credex.png","#projects"],["Pokedex Lite","/images/pokedex-lite.png","#projects"],["Fintech","/images/fintech.png","#projects"]];
  const [active, setActive] = useFlagshipDeckState(0);
  const move = (delta: number) => setActive(i => (i + delta + items.length) % items.length);
  return <section className="flagship-deck" aria-label="Selected work, in perspective.">
    <style>{".flagship-deck{--deck-bg:#111821;--deck-fg:#f4f7f4;--deck-accent:#86d8c7;position:relative;isolation:isolate;background:var(--deck-bg);color:var(--deck-fg);padding:clamp(38px,7vw,94px) max(18px,5vw);overflow:hidden;text-align:center}.flagship-deck__eyebrow{color:var(--deck-accent);font-size:.72rem;letter-spacing:.18em;font-weight:700;text-transform:uppercase}.flagship-deck h2{font-size:clamp(2rem,5vw,4.4rem);font-weight:650;line-height:1.05;letter-spacing:-.045em;margin:.6rem auto 1.8rem;max-width:17ch;color:inherit}.flagship-deck__scene{position:relative;width:min(100%,900px);height:clamp(200px,39vw,390px);margin:0 auto;perspective:1100px;isolation:isolate}.flagship-deck__card{position:absolute;inset:0;margin:auto;width:min(64%,480px);height:80%;transform-style:preserve-3d;transition:transform 650ms cubic-bezier(.2,.75,.22,1),opacity 400ms;pointer-events:none;border-radius:12px;box-shadow:0 18px 55px #0004;background:var(--deck-bg);overflow:hidden;border:1px solid #8885}.flagship-deck__card img{width:100%;height:100%;object-fit:contain;display:block}.flagship-deck__controls{display:flex;align-items:center;justify-content:center;gap:clamp(14px,4vw,38px);margin-top:12px}.flagship-deck__controls button{border:1px solid currentColor;background:transparent;color:inherit;border-radius:50%;width:46px;height:46px;font-size:1.4rem;cursor:pointer;transition:background 180ms,color 180ms}.flagship-deck__controls button:hover{background:var(--deck-fg);color:var(--deck-bg)}.flagship-deck__controls button:focus-visible,.flagship-deck__link:focus-visible{outline:3px solid var(--deck-accent);outline-offset:5px}.flagship-deck__caption{display:grid;gap:4px;min-width:0;font-weight:650}.flagship-deck__caption small{color:var(--deck-accent);font-size:.75rem;letter-spacing:.12em}.flagship-deck__link{display:inline-block;color:inherit;text-decoration:underline;text-underline-offset:5px;margin-top:22px;font-size:.9rem}.flagship-deck__hint{font-size:.78rem;opacity:.8;margin-top:12px}.flagship-deck__scene:focus-visible{outline:2px solid var(--deck-accent)}@media(max-width:600px){.flagship-deck__card{width:76%;height:76%;border-radius:9px}.flagship-deck__scene{height:clamp(185px,55vw,320px)}}@media(prefers-reduced-motion:reduce){.flagship-deck__card,.flagship-deck__controls button{transition:none!important}.flagship-deck__card{transform:none!important}.flagship-deck__card[aria-hidden=true]{visibility:hidden}}"}</style>
    <p className="flagship-deck__eyebrow">PROJECT INDEX</p><h2>Selected work, in perspective.</h2>
    <div className="flagship-deck__scene" aria-hidden="true">
      {items.map(([title, src], i) => {
        let offset = (i - active + items.length) % items.length;
        if (offset > items.length / 2) offset -= items.length;
        const distance = Math.abs(offset);
        return <div key={title} className="flagship-deck__card" aria-hidden={distance !== 0} style={{transform: `translateX(${offset * 36}%) translateZ(${-distance * 120}px) rotateY(${-offset * 34}deg) rotateZ(${offset * 2}deg)`, opacity: distance > 2 ? 0 : distance === 0 ? 1 : .54, zIndex: 10 - distance}}><img src={src} alt="" loading="lazy" decoding="async" /></div>;
      })}
    </div>
    <div className="flagship-deck__controls" onKeyDown={event => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1); } }}><button type="button" onClick={() => move(-1)} aria-label="Previous item">←</button><div className="flagship-deck__caption" aria-live="polite"><small>{String(active + 1).padStart(2,"0")} / {String(items.length).padStart(2,"0")}</small><span>{items[active][0]}</span></div><button type="button" onClick={() => move(1)} aria-label="Next item">→</button></div>
    <a className="flagship-deck__link" href={items[active][2]}>Explore the project index ↗</a>
  </section>;
}

// Scroll-driven visual story. Native page scroll, bounded scene, static mobile/reduced-motion gallery.
function FlagshipScrollStory() {
  const root = useFlagshipStoryRef<HTMLElement>(null);
  const stage = useFlagshipStoryRef<HTMLDivElement>(null);
  useFlagshipStoryEffect(() => {
    const section = root.current, el = stage.current;
    if (!section || !el) return;
    const query = window.matchMedia('(min-width:900px) and (prefers-reduced-motion:no-preference)');
    const panels = Array.from(el.querySelectorAll<HTMLElement>('.flagship-story__panel'));
    let frame = 0, visible = true;
    const render = () => {
      frame = 0;
      if (!query.matches || !visible) return;
      const rect = el.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight * .76);
      const p = Math.max(0, Math.min(1, (window.innerHeight * .12 - rect.top) / distance));
      section.style.setProperty('--story-progress', String(p));
      panels.forEach((panel, i) => {
        const theta = i * Math.PI * .47 + p * Math.PI * 1.65;
        const radius = Math.min(280, el.clientWidth * .27);
        const x = Math.sin(theta) * radius, z = Math.cos(theta) * 220;
        const y = (i - (panels.length - 1) / 2) * 104 + (p - .5) * -170;
        panel.style.setProperty('--panel-motion', `translate3d(${x}px,${y}px,${z}px) rotateY(${theta * 180 / Math.PI}deg)`);
        panel.style.zIndex = String(Math.round(z + 250));
      });
    };
    const schedule = () => { if (!frame && visible && query.matches) frame = window.requestAnimationFrame(render); };
    const configure = () => { section.dataset.motion = query.matches ? 'on' : 'off'; schedule(); };
    const observer = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(entries => { visible = entries.some(entry => entry.isIntersecting); if (visible) schedule(); }, {rootMargin:'100px'}) : null;
    observer?.observe(el);
    configure(); query.addEventListener('change', configure);
    window.addEventListener('scroll', schedule, {passive:true}); window.addEventListener('resize', schedule);
    return () => { observer?.disconnect(); query.removeEventListener('change', configure); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); if(frame) window.cancelAnimationFrame(frame); };
  }, []);
  return <section ref={root} className="flagship-story" aria-label="A closer look at the work.">
    <style>{".flagship-story{position:relative;isolation:isolate;background:#101b21;color:#f0f5f0;padding:clamp(40px,7vw,92px) 18px;text-align:center;--story-progress:0}.flagship-story h2{font-size:clamp(2rem,5vw,4rem);font-weight:650;letter-spacing:-.045em;line-height:1.08;margin:10px auto 28px;max-width:18ch;color:inherit}.flagship-story>p{font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;opacity:.8}.flagship-story__stage{max-width:1050px;margin:auto;position:relative;min-width:0}.flagship-story__scene{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:12px;align-items:center}.flagship-story__panel{min-width:0;position:relative;aspect-ratio:4/3;margin:0;overflow:hidden;background:#8881;border:1px solid #8884;border-radius:8px}.flagship-story__panel img{height:100%;width:100%;object-fit:contain;display:block}.flagship-story__panel figcaption{position:absolute;inset:auto 0 0;padding:9px 12px;background:#121915dd;color:#fff;font-size:.75rem;text-align:left}.flagship-story__meter{height:2px;width:min(180px,50%);background:#8885;margin:28px auto 0;overflow:hidden}.flagship-story__meter:after{content:\"\";height:100%;display:block;background:currentColor;transform:scaleX(var(--story-progress));transform-origin:left}.flagship-story__skip{display:inline-block;margin:16px auto 0;color:inherit;text-decoration:underline;text-underline-offset:4px;font-size:.85rem}.flagship-story__skip:focus-visible{outline:2px solid currentColor;outline-offset:4px}.flagship-story__anchor{scroll-margin-top:90px}@media(min-width:900px) and (prefers-reduced-motion:no-preference){.flagship-story[data-motion=on] .flagship-story__stage{height:180vh;height:180svh}.flagship-story[data-motion=on] .flagship-story__scene{position:sticky;top:12vh;height:76vh;height:76svh;display:block;overflow:hidden;perspective:1100px;isolation:isolate}.flagship-story[data-motion=on] .flagship-story__panel{position:absolute;left:50%;top:50%;width:clamp(170px,29vw,410px);aspect-ratio:4/3;transform:translate(-50%,-50%) var(--panel-motion);transition:none;box-shadow:0 18px 60px #0003}.flagship-story[data-motion=on] .flagship-story__meter{position:sticky;bottom:16px}}@media(prefers-reduced-motion:reduce){.flagship-story__meter,.flagship-story__skip{display:none}}"}</style><p>SCROLL THROUGH THE PROJECTS</p><h2>A closer look at the work.</h2>
    <a className="flagship-story__skip" href="#flagship-story-end">Skip visual showcase ↓</a>
    <div className="flagship-story__stage" ref={stage}><div className="flagship-story__scene">
      {[["Amazon Clone","/images/amazon-clone.png"],["LumiGlow","/images/lumi-glow.png"],["Credex","/images/credex.png"],["Fintech","/images/fintech.png"],["Pokedex Lite","/images/pokedex-lite.png"]].map(([label,src]) => <figure key={src} className="flagship-story__panel"><img src={src} alt={label} loading="lazy" decoding="async"/><figcaption>{label}</figcaption></figure>)}
    </div><div className="flagship-story__meter" aria-hidden="true"/></div><div className="flagship-story__anchor" id="flagship-story-end" tabIndex={-1}/>
  </section>;
}
