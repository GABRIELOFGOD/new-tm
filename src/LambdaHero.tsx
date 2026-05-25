import { useEffect, useState } from 'react'
import { BackgroundAnimation } from './BackgroundAnimation'

/* ============================================================
   NAV DATA
   ============================================================ */

const navItems = [
  {
    label: 'Cloud',
    dropdown: [
      { label: 'On-demand instances', href: '#' },
      { label: '1-Click Clusters', href: '#' },
      { label: 'Pricing', href: '#' },
    ],
  },
  {
    label: 'Supercomputers',
    dropdown: [
      { label: 'AI Supercomputers', href: '#' },
      { label: 'Superclusters', href: '#' },
      { label: 'AI Infrastructure', href: '#' },
    ],
  },
  { label: '1-Click Clusters', href: '#' },
  {
    label: 'Enterprise',
    dropdown: [
      { label: 'Enterprise overview', href: '#' },
      { label: 'For superintelligence', href: '#' },
    ],
  },
  { label: 'Pricing', href: '#' },
  { label: 'Docs', href: '#' },
]

/* ============================================================
   BACKGROUND CANVAS — light streak tunnel
   ============================================================ */

/* ============================================================
   NAVBAR
   ============================================================ */

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`lambda-nav${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        <div className="lambda-nav-inner">
          {/* Logo */}
          <a href="https://lambda.ai" className="lambda-logo" aria-label="Lambda home">
            <img src="/images/logo.svg" alt="Lambda" />
          </a>

          {/* Desktop nav links */}
          <ul className="nav-links" role="list">
            {navItems.map((item) => (
              <li key={item.label}>
                {item.dropdown ? (
                  <>
                    <button className="nav-link" type="button" aria-haspopup="true">
                      {item.label}
                      <svg viewBox="0 0 10 6" fill="none" aria-hidden="true">
                        <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    <div className="nav-dropdown" role="menu">
                      {item.dropdown.map((sub) => (
                        <a key={sub.label} href={sub.href} role="menuitem">{sub.label}</a>
                      ))}
                    </div>
                  </>
                ) : (
                  <a href={item.href ?? '#'} className="nav-link">{item.label}</a>
                )}
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="nav-actions">
            <a href="#" className="nav-signin">Sign in</a>
            <a href="#" className="nav-get-started">Get started</a>
            <button
              className="nav-hamburger no-ui-button"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span style={{ transform: mobileOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none' }} />
              <span style={{ opacity: mobileOpen ? 0 : 1 }} />
              <span style={{ transform: mobileOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`nav-mobile-menu${mobileOpen ? ' open' : ''}`} aria-hidden={!mobileOpen}>
        {navItems.map((item) => (
          <a key={item.label} href={item.href ?? '#'} onClick={() => setMobileOpen(false)}>
            {item.label}
          </a>
        ))}
        <a href="#" onClick={() => setMobileOpen(false)}>Sign in</a>
      </div>
    </>
  )
}

/* ============================================================
   AGENT TERMINAL SIDEBAR
   ============================================================ */

function AgentTerminal() {
  return (
    <aside className="agent-terminal" aria-label="Lambda Agent Terminal">
      <span className="agent-terminal-text">// Lambda Agent Terminal //</span>
    </aside>
  )
}

/* ============================================================
   HERO SECTION
   ============================================================ */

function HeroSection() {
  return (
    <section className="hero-section" id="section-home-hero" aria-labelledby="hero-heading">
      {/* WebGL light-streak tunnel background */}
      <div className="bg-canvas-wrapper" aria-hidden="true">
        <BackgroundAnimation />
      </div>

      {/* Reduced-motion static bg fallback */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 120% 60% at 50% 40%, rgba(20,20,40,0.7) 0%, transparent 70%)',
        }}
      />

      <div className="hero-content container">
        {/* Eyebrow */}
        <p className="hero-eyebrow">Supercomputers for training and inference</p>

        {/* Reduced-motion heading */}
        <div className="_reducedMotionTitle_m4xpb_75" aria-hidden="true">
          <h1 className="h1-large">
            <span>The Superintelligence <br/>Cloud</span>
          </h1>
        </div>

        {/* Main animated heading */}
        <div className="hero-title-container _titleContainer_m4xpb_58">
          <h1 id="hero-heading" className="h1-large _heroTitle_m4xpb_78" aria-label="The Superintelligence Cloud">
            <span className="sr-only">The Superintelligence Cloud</span>
            <span aria-hidden="true">
              <AnimatedHeroTitle />
            </span>
          </h1>

          {/* CTA Buttons */}
          <div className="buttonGroup _buttonGroup_m4xpb_63 hero-button-group" data-align="center">
            <a href="/sign-up" className="button" aria-label="Launch GPU instance">
              Launch GPU instance
            </a>
            <a href="/talk-to-our-team" className="button button--secondary" aria-label="Talk to our team">
              Talk to our team
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   ANIMATED HERO TITLE
   The actual lambda.ai heading is "The Superintelligence Cloud"
   with a pixel-font animated character for the "e" in "Superintelligence"
   and "o" in "Cloud" — pixel cursor blinking effect
   Words fade-slide in with staggered delays on mount
   ============================================================ */

function AnimatedHeroTitle() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50)
    return () => clearTimeout(t)
  }, [])

  const lines: Array<{ text: string; delay: number }[]> = [
    [
      { text: 'The', delay: 0 },
      { text: ' ', delay: 0 },
      { text: 'Superintellig', delay: 80 },
      { text: 'e', delay: 160 }, // pixel highlight char
      { text: 'nce', delay: 200 },
    ],
    [
      { text: 'Cl', delay: 280 },
      { text: 'o', delay: 320 }, // pixel highlight char
      { text: 'ud', delay: 360 },
    ],
  ]

  return (
    <>
      {lines.map((line, li) => (
        <span key={li} className="no-wrap" style={{ display: 'block' }}>
          {line.map(({ text, delay }, wi) => {
            const isPixel = (li === 0 && wi === 3) || (li === 1 && wi === 1)
            return (
              <span
                key={wi}
                className={visible ? 'animate-fade-slide' : ''}
                style={{
                  animationDelay: `${delay}ms`,
                  opacity: visible ? undefined : 0,
                  display: 'inline',
                }}
              >
                {isPixel ? (
                  <span data-variant="pixel">{text}</span>
                ) : text}
              </span>
            )
          })}
        </span>
      ))}
    </>
  )
}

/* ============================================================
   FEATURES / ACCORDION SECTION
   ============================================================ */

interface AccordionItem {
  num: string
  title: string
  content: string
  locked?: boolean
}

const accordionItems: AccordionItem[] = [
  {
    num: '01',
    title: 'You bring models. We bring the compute.',
    content: 'Get complete AI factories integrating high-density power, liquid cooling, and NVIDIA GPUs into one system designed for peak AI performance.',
    locked: true,
  },
  {
    num: '02',
    title: 'Your supercomputer. Your rules.',
    content: 'Accelerate every stage of your AI lifecycle. Train foundation models and serve billions of tokens.',
  },
  {
    num: '03',
    title: 'Orchestration, handled.',
    content: 'Run large-scale AI workloads without the operational burden. We manage your clusters so you can focus on innovation.',
  },
  {
    num: '04',
    title: 'Experts included.',
    content: 'Co-engineer your workloads with the very people building the infrastructure behind the world\'s most advanced models.',
  },
]

function FeaturesSection() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (i: number) => {
    if (accordionItems[i].locked) return
    setOpenIndex(i === openIndex ? -1 : i)
  }

  return (
    <section className="features-section module-comp pt-xl pb-xl">
      <div className="sectionBorder" aria-hidden="true" />
      <div className="container">
        <div className="stack--md">
          {/* Title */}
          <div className="dark-mode titleBlock">
            <div className="grid-x grid-margin-x">
              <div className="cell small-12 medium-7">
                <h2 className="h2">Built for AI. Ready for superintelligence.</h2>
                <div className="content noContent" />
              </div>
            </div>
          </div>

          {/* Accordion + illustration */}
          <div className="grid-x grid-margin-x">
            <div className="cell small-12 medium-7">
              <div className="accordion" role="list">
                {accordionItems.map((item, i) => {
                  const isOpen = i === openIndex
                  return (
                    <div className="accordionItem" key={item.num} role="listitem">
                      <div className="accordionItemNumberColumn">
                        <span
                          className={`h5 _accordionActiveItemNumber_1wr90_1${isOpen ? ' _active_1wr90_5' : ''}`}
                          aria-hidden="true"
                        >
                          {item.num}
                        </span>
                      </div>
                      <div className="accordionItemContentColumn">
                        <h3 className="accordionItemHeader">
                          <button
                            type="button"
                            className="accordionItemHeaderButton no-ui-button"
                            aria-expanded={isOpen}
                            data-locked={item.locked ? 'true' : undefined}
                            onClick={() => toggle(i)}
                          >
                            <span className="accordionItemTitle">{item.title}</span>
                            <span className="accordionToggle" aria-hidden="true">
                              {isOpen ? '−' : '+'}
                            </span>
                          </button>
                        </h3>
                        <div
                          className={`accordionItemContent${isOpen ? ' accordionItemContentOpen' : ''}`}
                          role="region"
                          // eslint-disable-next-line @typescript-eslint/no-explicit-any
                          {...(!isOpen ? { inert: '' as any } : {})}
                        >
                          <div className="accordionItemRich">
                            <div>{item.content}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Right: Isometric illustration */}
            <div className="cell small-12 medium-5">
              <div className="_animationContainer_1wr90_9">
                <IsometricIllustration activeIndex={openIndex} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   ISOMETRIC ILLUSTRATION (SVG)
   ============================================================ */

function IsometricIllustration({ activeIndex }: { activeIndex: number }) {
  const layers = [
    { label: 'Purpose-built datacenters', y: 0 },
    { label: 'AI infrastructure', y: 1 },
    { label: 'Managed services', y: 2 },
    { label: 'Co-engineering', y: 3 },
  ]

  const rightLabels = ['AI DEVELOPERS', 'ENTERPRISE', 'SUPERINTELLIGENCE']

  // Isometric box dimensions
  const W = 340, H = 420
  const boxW = 220, boxH = 55, depth = 30
  const startX = 80, startY = 80
  const gap = 68

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', maxHeight: 480 }}
      aria-label="Lambda infrastructure layers diagram"
      role="img"
    >
      {/* Background dots grid */}
      {Array.from({ length: 10 }).map((_, row) =>
        Array.from({ length: 10 }).map((_, col) => (
          <circle
            key={`d-${row}-${col}`}
            cx={startX + col * 28 - row * 10}
            cy={startY - 30 + row * 28 + col * 8}
            r={1}
            fill="#262625"
          />
        ))
      )}

      {/* Isometric layers (bottom to top = index 3 to 0) */}
      {[3, 2, 1, 0].map((li) => {
        const { label } = layers[li]
        const y = startY + li * gap
        const isActive = li === activeIndex

        // Top face
        const topFace = [
          [startX, y + depth],
          [startX + boxW / 2, y],
          [startX + boxW, y + depth],
          [startX + boxW / 2, y + depth * 2],
        ]

        // Left face
        const leftFace = [
          [startX, y + depth],
          [startX + boxW / 2, y + depth * 2],
          [startX + boxW / 2, y + depth * 2 + boxH],
          [startX, y + depth + boxH],
        ]

        // Right face
        const rightFace = [
          [startX + boxW / 2, y + depth * 2],
          [startX + boxW, y + depth],
          [startX + boxW, y + depth + boxH],
          [startX + boxW / 2, y + depth * 2 + boxH],
        ]

        const pts = (arr: number[][]) => arr.map((p) => p.join(',')).join(' ')

        const topColor = isActive ? '#271662' : '#1a1a1a'
        const leftColor = isActive ? '#1e1456' : '#141414'
        const rightColor = isActive ? '#241960' : '#111111'
        const strokeColor = isActive ? '#6236F4' : '#262625'
        const dotColor = isActive ? '#6236F4' : '#3a3a3a'

        // Dots on top face
        const dotRows = 3, dotCols = 5
        const dotSpacingX = (boxW * 0.4) / (dotCols - 1)
        const dotSpacingY = (depth * 0.6) / (dotRows - 1)

        return (
          <g key={li} style={{ transition: 'all 0.4s ease' }}>
            <polygon points={pts(topFace)} fill={topColor} stroke={strokeColor} strokeWidth="0.8" />
            <polygon points={pts(leftFace)} fill={leftColor} stroke={strokeColor} strokeWidth="0.8" />
            <polygon points={pts(rightFace)} fill={rightColor} stroke={strokeColor} strokeWidth="0.8" />

            {/* Dots on top face */}
            {Array.from({ length: dotRows }).map((_, dr) =>
              Array.from({ length: dotCols }).map((_, dc) => (
                <circle
                  key={`dot-${li}-${dr}-${dc}`}
                  cx={startX + boxW * 0.3 + dc * dotSpacingX - dr * 12}
                  cy={y + depth + dr * dotSpacingY + dc * 5}
                  r={isActive ? 1.8 : 1.2}
                  fill={dotColor}
                  style={{ transition: 'all 0.4s ease' }}
                />
              ))
            )}

            {/* Corner highlight lines */}
            {isActive && (
              <>
                <line
                  x1={startX} y1={y + depth}
                  x2={startX + boxW / 2} y2={y}
                  stroke="#a186f8" strokeWidth="1.5"
                />
                <line
                  x1={startX + boxW / 2} y1={y}
                  x2={startX + boxW} y2={y + depth}
                  stroke="#00e6d9" strokeWidth="1.5"
                />
              </>
            )}

            {/* Layer label */}
            <text
              x={startX + 6}
              y={y + depth * 2 + 10}
              fill={isActive ? '#e7e6d9' : '#5e5d58'}
              fontSize="9"
              fontFamily="'Suisse Intl', Helvetica, sans-serif"
              fontWeight="600"
              style={{ transition: 'all 0.4s ease' }}
            >
              {label}
            </text>
          </g>
        )
      })}

      {/* Right-side labels */}
      {rightLabels.map((rl, i) => (
        <g key={rl}>
          <line
            x1={W - 80}
            y1={startY + 30 + i * 80}
            x2={W - 10}
            y2={startY + 30 + i * 80}
            stroke="#262625"
            strokeWidth="0.5"
            strokeDasharray="2,3"
          />
          <text
            x={W - 8}
            y={startY + 34 + i * 80}
            fill={i === activeIndex ? '#e7e6d9' : '#42413e'}
            fontSize="7"
            fontFamily="'Suisse Intl Mono', monospace"
            fontWeight="400"
            letterSpacing="0.08em"
            textAnchor="end"
            style={{ transition: 'all 0.4s ease' }}
          >
            {rl}
          </text>
        </g>
      ))}
    </svg>
  )
}

/* ============================================================
   HARDWARE SECTION
   ============================================================ */

interface HardwareItem {
  name: string
  description: string
  image: string
  alt: string
}

const hardwareItems: HardwareItem[] = [
  {
    name: 'NVIDIA VR200 NVL72',
    description: 'Rack-scale systems optimized for agentic AI.',
    image: '/images/vr200.jpg',
    alt: 'NVIDIA VR200 NVL72',
  },
  {
    name: 'NVIDIA GB300 NVL72',
    description: 'Rack-scale systems optimized for AI reasoning.',
    image: '/images/gb300.png',
    alt: 'NVIDIA GB300 NVL72',
  },
  {
    name: 'NVIDIA HGX B300',
    description: 'Peak performance per watt for the largest training runs.',
    image: '/images/hgx-b300.png',
    alt: 'NVIDIA HGX B300',
  },
  {
    name: 'NVIDIA HGX B200',
    description: 'Versatile fine-tuning and inference.',
    image: '/images/hgx-b200.png',
    alt: 'NVIDIA HGX B200',
  },
]

function HardwareSection() {
  const [activeIndex, setActiveIndex] = useState(2) // HGX B300 active per screenshot

  return (
    <section className="hardwareSection" aria-labelledby="hardware-heading">
      <div className="hardwareInner">
        <div className="hardwareTitleBlock">
          <div className="hardwareTitleLeft">
            <h2 id="hardware-heading" className="hardwareHeading">
              The engines of<br />superintelligence
            </h2>
          </div>
          <div className="hardwareTitleRight">
            <p className="hardwareSubtitle">
              Give your team the computational precision to train foundation models and serve inference at global scale.
            </p>
          </div>
        </div>

        <div className="hardwareAccordionItems">
          {hardwareItems.map((item, i) => {
            const isActive = i === activeIndex
            return (
              <button
                key={item.name}
                type="button"
                className={`hardwareAccordionItem no-ui-button${isActive ? ' hardwareActive' : ''}`}
                aria-expanded={isActive}
                onClick={() => setActiveIndex(i)}
              >
                <div className={`hardwareAccordionImage${isActive ? ' hardwareActiveImage' : ''}`}>
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={410}
                    height={410}
                    className="hardwareAccordionImg"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback if image not found — show placeholder
                      const el = e.currentTarget
                      el.style.opacity = '0.15'
                    }}
                  />
                </div>
                <div className="hardwareAccordionItemInner">
                  <div className={`hardwareAccordionTextContent${isActive ? ' hardwareActiveTextContent' : ''}`}>
                    <h3 className="hardwareAccordionItemTitle">{item.name}</h3>
                    <div className={`hardwareAccordionItemRichText${isActive ? ' hardwareActiveRichText' : ''}`}>
                      {item.description}
                    </div>
                  </div>
                </div>
                <div className={`hardwareAccordionItemIndicator${isActive ? ' hardwareActiveIndicator' : ''}`} />
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   ROOT COMPONENT
   ============================================================ */

export default function LambdaHero() {
  return (
    <>
      <Navbar />
      <AgentTerminal />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HardwareSection />
      </main>
    </>
  )
}
