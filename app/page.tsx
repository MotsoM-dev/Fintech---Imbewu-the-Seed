"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties, type PointerEvent } from "react";
import styles from "./landing.module.css";
import theme from "./landing-theme.module.css";

type Audience = "entrepreneur" | "funder";
type PhoneView = "market" | "dashboard" | "analytics";

const audienceContent: Record<Audience, { eyebrow: string; title: string; body: string; cta: string; stat: string; label: string; points: string[] }> = {
  entrepreneur: { eyebrow: "FOR THE PEOPLE BUILDING", title: "Make the work you do impossible to overlook.", body: "Turn the everyday reality of your business into a clearer story: your activity, your ambition and the next move you want to make.", cta: "Build my footprint", stat: "68%", label: "profile clarity", points: ["Shape a business profile people understand", "Keep sales, expenses and documents together", "See what can strengthen your funding readiness"] },
  funder: { eyebrow: "FOR THE PEOPLE BACKING", title: "Find the signal inside the story.", body: "Meet businesses through more than a pitch. Explore clearer information, follow progress and build relationships with people doing meaningful work.", cta: "Explore the community", stat: "24", label: "new opportunities", points: ["Discover businesses with a clearer operating picture", "Review evidence and updates in one place", "Stay close to the progress you help make possible"] },
};

const capabilities = [
  ["Plant your identity", "Set a clear foundation with a profile and storefront that shows people what you do, where you are and why it matters."],
  ["Nourish the record", "Capture sales, expenses, receipts and documents so the everyday work feeding your business becomes useful evidence."],
  ["Grow with insight", "See patterns, gaps and practical next steps that help your business story take stronger shape."],
  ["Reach the opportunity", "Discover the right relationships, communicate with context and keep track of the progress you are growing toward."],
];
const capabilityStages = ["PLANT", "NOURISH", "GROW", "REACH"];

const phoneViews: Array<{ id: PhoneView; label: string }> = [
  { id: "market", label: "Broker" },
  { id: "dashboard", label: "Dashboard" },
  { id: "analytics", label: "Analytics" },
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

function LeafMark({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d="M11.8 18.3C8.1 16.9 7 13.8 7.8 10.2c3.8.1 6.1 2.1 6.4 5.7-0.5 1.2-1.2 2-2.4 2.4Z" fill="currentColor" opacity=".72"/><path d="M12.1 18.3c-.2-5.4 2.6-8.8 7.1-10.1.5 4.9-1.6 8.7-7.1 10.1Z" fill="currentColor"/><path d="M12.2 18.4v3.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>;
}

export default function LandingPage() {
  const [audience, setAudience] = useState<Audience>("entrepreneur");
  const [menuOpen, setMenuOpen] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [phoneView, setPhoneView] = useState<PhoneView>("market");
  const [phoneHovered, setPhoneHovered] = useState(false);
  const content = audienceContent[audience];

  useEffect(() => {
    if (!phoneHovered) return;
    const interval = window.setInterval(() => {
      setPhoneView((current) => phoneViews[(phoneViews.findIndex((view) => view.id === current) + 1) % phoneViews.length].id);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [phoneHovered]);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const reveal = (node: HTMLElement) => node.classList.add("is-visible");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { reveal(entry.target as HTMLElement); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -60px" });
    nodes.forEach((node) => observer.observe(node));
    nodes.forEach((node) => { if (node.getBoundingClientRect().top < window.innerHeight * 0.92) reveal(node); });
    return () => observer.disconnect();
  }, []);

  function moveHero(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    setPointer({ x: ((event.clientX - box.left) / box.width - 0.5) * 2, y: ((event.clientY - box.top) / box.height - 0.5) * 2 });
  }

  return <div className={`${styles.page} ${theme.page}`}>
    <div className={styles.noise} aria-hidden="true" /><div className={`${styles.aurora} ${theme.aurora}`} aria-hidden="true" />
    <header className={styles.header}>
      <Link href="/" className={`${styles.logo} ${theme.logo}`} aria-label="Imbewu home"><Image src="/imbewu-logo.png" alt="Imbewu" width={210} height={58} priority /></Link>
      <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`} aria-label="Main navigation"><a href="#story" onClick={() => setMenuOpen(false)}>The idea</a><a href="#benefits" onClick={() => setMenuOpen(false)}>For you</a><a href="#capabilities" onClick={() => setMenuOpen(false)}>Platform</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a><Link href="/auth/signin" className={styles.mobileLogin}>Log in</Link></nav>
      <div className={styles.headerActions}><Link href="/auth/signin" className={styles.login}>Log in</Link><Link href="/auth/signup" className={styles.headerCta}>Enter Imbewu <Arrow /></Link><button className={styles.menu} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>☰</button></div>
    </header>

    <main>
      <section className={styles.hero} onPointerMove={moveHero} onPointerLeave={() => setPointer({ x: 0, y: 0 })}>
        <div className={styles.heroCopy} data-reveal><div className={styles.eyebrow}><span className={styles.pulse} /> A living network for business growth</div><h1>Where good work finds its <i>next.</i></h1><p className={styles.heroText}>Imbewu is a shared space for Entrepreneurs and Funders to make business more visible, more understandable and more possible.</p><div className={styles.heroActions}><Link href="/auth/signup" className={styles.primary}>Plant your first seed <Arrow /></Link><a href="#benefits" className={styles.textLink}>See what it unlocks <span>↓</span></a></div><div className={styles.heroMeta}><span><b className={styles.liveDot} /> Pilot access coming soon</span><span>Eastern Cape first</span></div></div>
        <div className={styles.heroStage} style={{ "--mx": `${pointer.x * 12}px`, "--my": `${pointer.y * 12}px` } as CSSProperties} aria-label="Imbewu platform preview" data-reveal>
          <div className={styles.stageHalo} /><div className={styles.stageGrid} /><div className={`${styles.glassChip} ${styles.chipOne}`}><span className={styles.chipDot} /> <b>Trust signal</b><small>Records are taking shape</small></div><div className={`${styles.glassChip} ${styles.chipTwo}`}><span className={styles.spark}>✦</span><div><b>New connection</b><small>Capital meets clarity</small></div></div>
          <div className={styles.phone} onMouseEnter={() => setPhoneHovered(true)} onMouseLeave={() => setPhoneHovered(false)}><div className={styles.phoneSide} /><div className={styles.phoneFrame}><div className={styles.phoneNotch} /><div className={styles.phoneScreen}><div className={styles.phoneBar}><span>9:41</span><span>● ◔ ▰</span></div><div className={styles.phoneLogo}><span><LeafMark className={styles.phoneLeaf} /></span> imbewu <small>money, with context</small></div>{phoneView === "market" && <div className={styles.phoneView}><div className={styles.phoneViewTag}>MARKETPLACE / EASTERN CAPE</div><div className={styles.phoneGreeting}>Find a business<br /><b>worth backing.</b></div><p className={styles.phoneMuted}>Clearer opportunities. Real operating stories.</p><div className={styles.marketCard}><div className={styles.marketImage}><span>✦</span><small>VERIFIED PROFILE</small></div><div className={styles.marketCardBody}><span>Food &amp; hospitality</span><strong>Thandi&apos;s Kitchen</strong><small>East London · revenue-generating</small><div><b>R 85,000</b><em>growth request</em></div></div></div><div className={styles.marketCard}><div className={`${styles.marketImage} ${styles.marketImageBlue}`}><span>◌</span><small>NEW MATCH</small></div><div className={styles.marketCardBody}><span>Services</span><strong>BuildRight Co.</strong><small>Mthatha · ready to connect</small><div><b>R 120,000</b><em>growth request</em></div></div></div></div>}{phoneView === "dashboard" && <div className={styles.phoneView}><div className={styles.phoneViewTag}>BUSINESS DASHBOARD / TODAY</div><div className={styles.phoneGreeting}>Good morning, Lungi <b>✦</b></div><p className={styles.phoneMuted}>Your business story is taking shape.</p><div className={styles.phoneScore}><div><small>READINESS</small><strong>82<span>/100</span></strong></div><div className={styles.scoreRing}><span>82</span></div></div><div className={styles.phoneChart}><small>ACTIVITY THIS MONTH</small><div><i /><i /><i /><i /><i /><i /><i /><i /></div><span><b>R 24,850</b><em>↗ 18.6%</em></span></div><div className={styles.phoneCard}><span>✦</span><div><b>One next step</b><small>Add your latest expense record</small></div><strong>›</strong></div></div>}{phoneView === "analytics" && <div className={styles.phoneView}><div className={styles.phoneViewTag}>INSIGHTS / BUSINESS HEALTH</div><div className={styles.phoneGreeting}>See the pattern.<br /><b>Make the move.</b></div><p className={styles.phoneMuted}>A gentle read on what your records are saying.</p><div className={styles.analyticsScore}><span>Business health</span><strong>Good momentum</strong><div><i /><i /><i /><i /><i /></div><small>Based on 42 recorded activities</small></div><div className={styles.analyticsRows}><div><span>Sales consistency</span><b>78%</b></div><div><span>Record keeping</span><b>64%</b></div><div><span>Funding readiness</span><b>82%</b></div></div><div className={styles.phoneCard}><span>↗</span><div><b>Suggested next step</b><small>Upload your latest statement</small></div><strong>›</strong></div></div>}<div className={styles.phoneNav}><span>⌂</span><span>◫</span><span className={styles.phoneActive}>✦</span><span>◌</span></div><div className={styles.phoneDots}>{phoneViews.map((view) => <button key={view.id} onClick={() => setPhoneView(view.id)} className={phoneView === view.id ? styles.phoneDotActive : ""} aria-label={`Show ${view.label} view`} />)}</div></div></div></div>
          <div className={styles.orbitDot} /><div className={styles.orbitDotTwo} />
        </div>
      </section>

      <section className={styles.marquee}><div><span>Business is personal</span><b>✦</b><span>Opportunity is shared</span><b>✦</b><span>Progress is a conversation</span><b>✦</b><span>Business is personal</span><b>✦</b><span>Opportunity is shared</span></div></section>

      <section id="story" className={styles.story}><div className={styles.storyHeader} data-reveal><div><p className={styles.eyebrow}>A DIFFERENT KIND OF PLATFORM</p><h2>Not a shortcut.<br /><em>A stronger starting point.</em></h2></div><p>Many businesses are active and growing, but their proof is scattered across cashbooks, receipts, messages and memory. Imbewu brings it into one clear business footprint—so Entrepreneurs can be understood and Funders can make more informed decisions.</p></div><div className={styles.storyCards} data-reveal>{[["01 / THE SIGNAL", "Make the invisible visible.", "Your sales, records and decisions already carry a story. We help you bring it forward."], ["02 / THE BRIDGE", "Put the right people closer.", "Entrepreneurs and Funders meet through context, not noise."], ["03 / THE MOMENTUM", "Let progress compound.", "One useful record becomes a better decision. One better decision becomes movement."]].map(([index, title, text], i) => <article key={index} className={`${styles.storyCard} ${i === 0 ? styles.storyCardLarge : ""}`}><span className={styles.cardIndex}>{index}</span><div><h3>{title}</h3><p>{text}</p></div><div className={i === 0 ? styles.signalVisual : i === 1 ? styles.bridgeVisual : styles.momentumVisual}>{i === 0 ? <><span /><span /><span /><span /><span /><b>clarity</b></> : i === 1 ? <Image src="/bridge-connection.png" alt="" width={420} height={180} className={styles.bridgeImage} /> : <><b>01</b><b>02</b><b>03</b><b>04</b></>}</div></article>)}</div></section>

      <section id="benefits" className={styles.benefits}><div className={styles.sectionLead} data-reveal><p className={styles.eyebrow}>BUILT AROUND BOTH SIDES</p><h2>More clarity for the people building.<br /><em>More confidence for the people backing.</em></h2><p>Imbewu is designed as a relationship layer—not a promise machine. It helps each side see what matters, ask better questions and move at the right pace.</p></div><div className={styles.benefitGrid}><article className={styles.benefitCard} data-reveal><span className={styles.benefitKicker}>FOR ENTREPRENEURS</span><h3>Your business is more than a funding request.</h3><p>Build the foundation first. Imbewu helps you organise the details that make your business easier to understand and support.</p><ul><li>Professional profile and storefront</li><li>Sales, expenses, receipts and documents</li><li>Financial health and readiness insights</li><li>Education, support and future mentorship</li></ul><Link href="/auth/signup?role=entrepreneur" className={styles.cardLink}>Build my footprint <Arrow /></Link></article><article className={`${styles.benefitCard} ${styles.benefitCardBlue}`} data-reveal><span className={styles.benefitKicker}>FOR FUNDERS</span><h3>Back a business with more than a pitch.</h3><p>Discover opportunities through organised information, transparent status and agreed updates after the introduction.</p><ul><li>Search by sector, location and stage</li><li>Review business evidence and context</li><li>Track conversations and portfolio activity</li><li>Stay informed through progress updates</li></ul><Link href="/auth/signup?role=funder" className={styles.cardLink}>Explore opportunities <Arrow /></Link></article></div></section>

      <section id="capabilities" className={styles.capabilities}><div className={styles.capabilityIntro} data-reveal><p className={styles.eyebrow}>THE IMBEWU PLATFORM</p><h2>From the first seed to the next <em>chapter.</em></h2><p>One connected experience that helps a business take root, build strength and move toward the relationships that can help it grow.</p></div><div className={styles.capabilityGrid}>{capabilities.map(([title, text], index) => <article key={title} data-reveal><span>0{index + 1}<small>{capabilityStages[index]}</small></span><div><h3>{title}</h3><p>{text}</p></div><b>↗</b></article>)}</div></section>

      <section className={styles.experience}><div className={styles.experienceTop} data-reveal><div><p className={styles.eyebrow}>YOUR PLACE IN THE NETWORK</p><h2>Choose what<br /><em>you are growing.</em></h2></div><div className={styles.switcher} role="tablist" aria-label="Choose your experience"><button className={audience === "entrepreneur" ? styles.switchActive : ""} onClick={() => setAudience("entrepreneur")} role="tab" aria-selected={audience === "entrepreneur"}>Entrepreneur</button><button className={audience === "funder" ? styles.switchActive : ""} onClick={() => setAudience("funder")} role="tab" aria-selected={audience === "funder"}>Funder</button></div></div><div className={styles.experienceGrid} data-reveal><div className={styles.experienceCopy}><p className={styles.eyebrow}>{content.eyebrow}</p><h3>{content.title}</h3><p>{content.body}</p><Link href={`/auth/signup?role=${audience}`} className={styles.outlineButton}>{content.cta} <Arrow /></Link></div><div className={styles.experiencePanel}><Image src={audience === "entrepreneur" ? "/imbewu-business-dashboard.svg" : "/imbewu-funder-dashboard.svg"} alt={`${audience === "entrepreneur" ? "Entrepreneur" : "Funder"} dashboard preview`} width={920} height={600} className={styles.dashboardImage} /></div></div></section>

      <section className={styles.plans}><div className={styles.sectionLead} data-reveal><p className={styles.eyebrow}>GROW INTO THE NEXT LAYER</p><h2>Tools that meet you<br /><em>where you are.</em></h2><p>Subscription access is coming soon. The first release will focus on useful, affordable tools that help businesses become clearer and more ready over time.</p></div><div className={styles.planGrid}>{[["SEED", "Start with the essentials.", "Your business identity, storefront and everyday records."], ["SPROUT", "Build insight and readiness.", "Cash-flow views, financial summaries and practical next steps."], ["HARVEST", "Prepare for bigger opportunities.", "Deeper analytics, forecasting and priority marketplace pathways."]].map(([name, title, text], index) => <article className={styles.planCard} key={name} data-reveal><span>0{index + 1}</span><small>COMING SOON</small><h3>{name}</h3><b>{title}</b><p>{text}</p><button type="button">Join the pilot list <Arrow /></button></article>)}</div></section>

      <section id="about" className={styles.about}><div className={styles.aboutMark}>i.</div><div className={styles.aboutCopy} data-reveal><p className={styles.eyebrow}>ABOUT IMBEWU</p><h2>Built for the growth already happening.</h2><p>Imbewu is being developed in South Africa as a digital funding and business-information marketplace. We start with a controlled Eastern Cape pilot and a simple belief: better information can create better relationships around business growth.</p><p>We do not guarantee funding, repayment or returns. We are building the tools, workflows and trust signals that help Entrepreneurs and Funders move with more context—and make room for sustainable opportunity.</p><div className={styles.aboutMeta}><span><b>VISION</b>A trusted marketplace for sustainable business growth.</span><span><b>MISSION</b>Connect businesses and Funders through clarity, responsible processes and ongoing reporting.</span></div></div></section>

      <section className={styles.finalCta}><div className={styles.ctaOrb} /><Image src="/imbewu-logo.png" alt="Imbewu" width={190} height={52} className={`${styles.ctaLogo} ${theme.ctaLogo}`} /><p className={styles.eyebrow}>THE FIRST STEP IS YOURS</p><h2>Plant your first seed.</h2><p>Bring the work. Bring the ambition. We’ll make more room for what comes next.</p><Link href="/auth/signup" className={styles.primary}>Join the movement <Arrow /></Link><small>Pilot access coming soon · no promises, just possibility</small></section>
    </main><footer className={styles.footer}><Image src="/imbewu-logo.png" alt="Imbewu" width={150} height={42} className={theme.footerLogo} /><span>Grow together. Build what matters.</span><div><a href="#story">The idea</a><a href="#benefits">For you</a><a href="#about">About</a><Link href="/auth/signin">Log in</Link></div><small>© {new Date().getFullYear()} Imbewu</small></footer>
  </div>;
}
