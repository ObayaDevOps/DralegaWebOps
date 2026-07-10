import Head from 'next/head';
import PageLayout from '../components/layout/PageLayout';
import { PALETTE, FONTS, MOTION } from '../data/tokens';
import SectionLabel from '../components/primitives/SectionLabel';
import Button from '../components/primitives/Button';
import { grid12 } from '../lib/styles/layout';
import { mergeLayoutProps } from '../lib/cms/withLayoutProps';

const p = PALETTE;

export async function getStaticProps() {
  return mergeLayoutProps({ props: {}, revalidate: 300 });
}

// ─── shared data ──────────────────────────────────────────────────────────

const COLORS = [
  { token: 'accent', label: 'Neon — primary', hex: p.accent, text: p.fg },
  { token: 'accent3', label: 'Forest — secondary', hex: p.accent3, text: '#FFFFFF' },
  { token: 'fg', label: 'Foreground', hex: p.fg, text: '#FFFFFF' },
  { token: 'bg', label: 'Background', hex: p.bg, text: p.fg },
  { token: 'rule', label: 'Rule', hex: p.rule, text: '#FFFFFF' },
  { token: 'fgDim', label: 'Dim (60%)', hex: p.fgDim, text: '#FFFFFF' },
  { token: 'fgFaint', label: 'Faint (40%)', hex: p.fgFaint, text: '#FFFFFF' },
  { token: 'grid', label: 'Grid texture', hex: p.grid, text: p.fg },
];

const TYPE = [
  { role: 'Display — Instrument Serif', font: FONTS.serif, weight: 400,
    size: 'clamp(40px, 6vw, 88px)', ls: '-0.025em', lh: 0.94,
    sample: 'Built to last.' },
  { role: 'Alt / tagline — Red Hat Display', font: FONTS.sans2, weight: 300,
    size: 'clamp(20px, 2vw, 28px)', ls: '0', lh: 1.4,
    sample: 'Designed to compete globally. Built for how Uganda actually works.' },
  { role: 'Body — Inter', font: FONTS.sans, weight: 400,
    size: '18px', ls: '0', lh: 1.6,
    sample: 'Bank-grade engineering meets working-artist sensibility. Every page is treated like it’s an exhibition, because it should be.' },
  { role: 'Label / data — IBM Plex Mono', font: FONTS.mono, weight: 500,
    size: '13px', ls: '0.08em', lh: 1.4,
    sample: '/SECTION 01 — STUDIO · KAMPALA, UG' },
];

function Row({ label, children }) {
  return (
    <div style={{ ...grid12({ alignItems: 'baseline', marginBottom: 56 }) }}>
      <div style={{ gridColumn: 'span 2' }}>
        <SectionLabel reveal={false}>{label}</SectionLabel>
      </div>
      <div style={{ gridColumn: 'span 10' }}>{children}</div>
    </div>
  );
}

function ColorGrid() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
      {COLORS.map((c) => (
        <div key={c.token} style={{ border: `1px solid ${p.fg}18`, borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ background: c.hex, height: 96, display: 'flex', alignItems: 'flex-end', padding: 12 }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: c.text, letterSpacing: '0.04em' }}>{c.hex}</span>
          </div>
          <div style={{ padding: '10px 12px' }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: p.fg, letterSpacing: '0.06em' }}>{c.token}</div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 12, color: p.fgDim, marginTop: 2 }}>{c.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function StyleGuide({ siteSettings, navLinks }) {
  const desktop = (
    <>
      <section style={{ padding: '80px 32px 40px' }}>
        <div style={grid12()}>
          <SectionLabel reveal={false}>/REFERENCE</SectionLabel>
          <div style={{ gridColumn: 'span 10' }}>
            <h1 style={{
              fontFamily: FONTS.serif, fontWeight: 300,
              fontSize: 'clamp(40px, 6vw, 88px)', lineHeight: 0.94,
              letterSpacing: '-0.025em', margin: 0, color: p.fg,
            }}>
              Design system
            </h1>
            <p style={{
              fontFamily: FONTS.sans, fontSize: 'clamp(16px, 1.4vw, 19px)',
              lineHeight: 1.6, color: p.fgDim, margin: '24px 0 0', maxWidth: '52ch',
            }}>
              Live tokens and components, rendered straight from <code style={{ fontFamily: FONTS.mono }}>data/tokens.js</code>.
              Full guidance lives in <code style={{ fontFamily: FONTS.mono }}>DESIGN_SYSTEM.md</code>.
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: '40px 32px 24px' }}>
        <Row label="/COLOR"><ColorGrid /></Row>

        <Row label="/TYPE">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
            {TYPE.map((t) => (
              <div key={t.role}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: p.fgDim, letterSpacing: '0.08em', marginBottom: 12 }}>{t.role}</div>
                <div style={{ fontFamily: t.font, fontWeight: t.weight, fontSize: t.size, letterSpacing: t.ls, lineHeight: t.lh, color: p.fg, maxWidth: '40ch' }}>{t.sample}</div>
              </div>
            ))}
          </div>
        </Row>

        <Row label="/BUTTONS">
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Button href="#" bg={p.accent} color={p.fg} border={p.accent}>PRIMARY →</Button>
            <Button href="#" color={p.fg} border={`${p.fg}44`}>SECONDARY →</Button>
            <Button href="#" color={p.accent3} border={`${p.fg}44`}>TERTIARY →</Button>
          </div>
        </Row>

        <Row label="/LABELS">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <SectionLabel reveal={false} style={{ gridColumn: 'auto' }}>/SECTION 01 — WORK</SectionLabel>
            <SectionLabel reveal={false} style={{ gridColumn: 'auto' }}>STUDIO · KAMPALA, UG</SectionLabel>
          </div>
        </Row>

        <Row label="/GRID">
          <div style={grid12()}>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} style={{
                gridColumn: 'span 1', height: 56, borderRadius: 2,
                background: `${p.accent3}14`, border: `1px solid ${p.fg}18`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: FONTS.mono, fontSize: 10, color: p.fgDim,
              }}>{i + 1}</div>
            ))}
          </div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: p.fgDim, marginTop: 12 }}>12 columns · 24px gutter · 768px breakpoint</div>
        </Row>

        <Row label="/MOTION">
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 12, padding: '14px 18px',
            borderRadius: 10, border: `1px solid ${p.fg}18`,
            fontFamily: FONTS.mono, fontSize: 12, color: p.fg,
            transition: `transform 200ms ${MOTION.ease}, background 200ms ${MOTION.ease}`,
          }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: p.accent }} />
            ease {MOTION.ease}
          </div>
        </Row>
      </section>
    </>
  );

  const mobile = (
    <>
      <section style={{ padding: '48px 20px 24px' }}>
        <SectionLabel variant="mobile" reveal={false}>/REFERENCE</SectionLabel>
        <h1 style={{ fontFamily: FONTS.serif, fontWeight: 400, fontSize: 'clamp(36px, 11vw, 52px)', lineHeight: 0.96, letterSpacing: '-0.025em', margin: 0, color: p.fg }}>Design system</h1>
        <p style={{ fontFamily: FONTS.sans, fontSize: 15, lineHeight: 1.6, color: p.fgDim, margin: '16px 0 0' }}>Live tokens from data/tokens.js. Full guidance in DESIGN_SYSTEM.md.</p>
      </section>

      <section style={{ padding: '0 20px 48px' }}>
        <SectionLabel variant="mobile" reveal={false}>/COLOR</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 40 }}>
          {COLORS.map((c) => (
            <div key={c.token} style={{ border: `1px solid ${p.fg}18`, borderRadius: 10, overflow: 'hidden' }}>
              <div style={{ background: c.hex, height: 72, display: 'flex', alignItems: 'flex-end', padding: 10 }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 10, color: c.text }}>{c.hex}</span>
              </div>
              <div style={{ padding: '8px 10px', fontFamily: FONTS.mono, fontSize: 10, color: p.fg }}>{c.token}</div>
            </div>
          ))}
        </div>

        <SectionLabel variant="mobile" reveal={false}>/TYPE</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, marginBottom: 40 }}>
          {TYPE.map((t) => (
            <div key={t.role}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: p.fgDim, letterSpacing: '0.08em', marginBottom: 8 }}>{t.role}</div>
              <div style={{ fontFamily: t.font, fontWeight: t.weight, fontSize: t.role.startsWith('Display') ? 36 : 16, letterSpacing: t.ls, lineHeight: t.lh, color: p.fg }}>{t.sample}</div>
            </div>
          ))}
        </div>

        <SectionLabel variant="mobile" reveal={false}>/BUTTONS</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Button href="#" bg={p.accent} color={p.fg} border={p.accent}>PRIMARY →</Button>
          <Button href="#" color={p.fg} border={`${p.fg}44`}>SECONDARY →</Button>
        </div>
      </section>
    </>
  );

  return (
    <>
      <Head>
        <title>Design system — twofivesix studio</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content="Internal design-system reference for twofivesix." />
      </Head>
      <PageLayout siteSettings={siteSettings} navLinks={navLinks} desktop={desktop} mobile={mobile} />
    </>
  );
}

StyleGuide.noLayout = true;
