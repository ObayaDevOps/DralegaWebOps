import { useEffect } from 'react';
import { FONTS, PALETTE } from '../../../../data/tokens';
import { HOME } from '../../../../data/home';
import SanityImage from '../../../primitives/SanityImage';
import Button from '../../../primitives/Button';

const p = PALETTE;

const imageRevealCSS = `
  .tfs-feat-img[data-reveal] {
    opacity: 0;
    transform: translateX(var(--slide-x, -120px)) translateY(32px) scale(0.86);
    transition: opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1),
                transform 1.1s cubic-bezier(0.16, 1, 0.3, 1);
    will-change: opacity, transform;
  }
  .tfs-feat-img[data-reveal][data-dir="right"] {
    --slide-x: 120px;
  }
  .tfs-feat-img[data-reveal][data-dir="left"] {
    --slide-x: -120px;
  }
  .tfs-feat-img[data-reveal][data-revealed="1"] {
    opacity: 1;
    transform: translateX(0) translateY(0) scale(1);
  }
  .tfs-feat-img[data-mreveal] {
    opacity: 0;
    transform: translateY(100px) scale(0.84);
    transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1),
                transform 1s cubic-bezier(0.16, 1, 0.3, 1);
    will-change: opacity, transform;
  }
  .tfs-feat-img[data-mreveal][data-revealed="1"] {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

function PhonePlaceholder({ caption, size = 220 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{
        width: '100%',
        maxWidth: size,
        aspectRatio: '9 / 19.5',
        background: `${p.bg}08`,
        border: `1px solid ${p.bg}22`,
        borderRadius: 32,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto',
      }}>
        <div style={{
          fontFamily: FONTS.mono,
          fontSize: 9,
          letterSpacing: '0.1em',
          color: `${p.bg}35`,
          textAlign: 'center',
          lineHeight: 1.8,
        }}>
          SCREENSHOT<br />PLACEHOLDER
        </div>
      </div>
      {caption && (
        <div style={{
          fontFamily: FONTS.mono,
          fontSize: 10,
          letterSpacing: '0.07em',
          color: `${p.bg}45`,
          marginTop: 14,
          textAlign: 'center',
        }}>{caption}</div>
      )}
    </div>
  );
}

function FeatureImage({ layer, variant, bg, sizeOverride }) {
  const isMobile = variant === 'mobile';
  const size = sizeOverride ?? (isMobile ? 518 : 713);
  const hasImage = layer.image?.url;

  if (hasImage) {
    return (
      <div style={{ maxWidth: size, margin: '0 auto', background: bg || 'transparent', borderRadius: 24 }}>
        <SanityImage
          source={layer.image}
          alt={layer.imageAlt || layer.imageCaption || ''}
          imgStyle={{ borderRadius: 24 }}
        />
        {layer.imageCaption && (
          <div style={{
            fontFamily: FONTS.mono,
            fontSize: isMobile ? 9 : 10,
            letterSpacing: '0.07em',
            color: `${p.bg}45`,
            marginTop: 14,
            textAlign: 'center',
          }}>{layer.imageCaption}</div>
        )}
      </div>
    );
  }

  return <PhonePlaceholder caption={layer.imageCaption} size={size} />;
}

function DesktopLayer({ layer, i }) {
  const reversed = i % 2 === 1;
  const imgCol = reversed ? '7 / span 5' : '1 / span 5';
  const txtCol = reversed ? '1 / span 5' : '7 / span 5';
  const baseDelay = i * 100;

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(12, 1fr)',
      gap: 24,
      paddingTop: 72,
      paddingBottom: 72,
      borderBottom: `1px solid ${p.bg}18`,
      alignItems: 'center',
    }}>
      {/* Image */}
      <div
        className="tfs-feat-img"
        data-reveal
        data-dir={reversed ? 'right' : 'left'}
        data-reveal-delay={baseDelay}
        style={{ gridColumn: imgCol, gridRow: 1, display: 'flex', justifyContent: 'center' }}
      >
        <FeatureImage layer={layer} variant="desktop" bg={layer.imageBg ? p.fg : undefined} sizeOverride={layer.desktopSize} />
      </div>

      {/* Text */}
      <div style={{
        gridColumn: txtCol,
        gridRow: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingLeft: reversed ? 0 : 24,
        paddingRight: reversed ? 24 : 0,
      }}>
        <div data-reveal data-reveal-delay={baseDelay + 80} style={{
          fontFamily: FONTS.mono,
          fontSize: 11,
          letterSpacing: '0.1em',
          color: p.accent,
          marginBottom: 16,
        }}>/{layer.label}</div>

        <h3 data-reveal data-reveal-delay={baseDelay + 160} style={{
          fontFamily: FONTS.serif,
          fontWeight: 300,
          fontSize: 'clamp(42.9px, 3.9vw, 58.5px)',
          lineHeight: 1.2,
          letterSpacing: '-0.012em',
          color: p.bg,
          margin: '0 0 20px',
        }}>{layer.heading}</h3>

        <p data-reveal data-reveal-delay={baseDelay + 240} style={{
          fontFamily: FONTS.serif,
          fontWeight: 300,
          fontSize: 'clamp(21.6px, 1.8vw, 26.4px)',
          lineHeight: 1.5,
          letterSpacing: '-0.005em',
          color: p.bg,
          margin: '0 0 4px',
        }}>{layer.subheading}</p>

        {(layer.bullets || []).map((b, j) => (
          <div key={j} data-reveal data-reveal-delay={baseDelay + 320 + j * 60} style={{
            fontFamily: FONTS.serif,
            fontSize: 'clamp(15.1px, 1.26vw, 18.5px)',
            letterSpacing: '0.005em',
            color: p.bg,
            lineHeight: 1.6,
            display: 'flex',
            gap: 12,
          }}><span aria-hidden>-</span><span>{b}</span></div>
        ))}

        {layer.cta && (
          <div data-reveal data-reveal-delay={baseDelay + 320 + (layer.bullets?.length || 0) * 60}>
            <Button
              href={layer.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              color={p.accent}
              border={`${p.bg}33`}
              style={{ marginTop: 24 }}
            >
              {layer.cta.label} <span aria-hidden>→</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function MobileLayer({ layer, i }) {
  const baseDelay = i * 80;

  return (
    <div style={{
      paddingTop: 48,
      paddingBottom: 48,
      borderBottom: `1px solid ${p.bg}18`,
    }}>
      <div data-mreveal data-mreveal-delay={baseDelay} style={{
        fontFamily: FONTS.mono,
        fontSize: 10,
        letterSpacing: '0.1em',
        color: p.accent,
        marginBottom: 12,
      }}>/{layer.label}</div>

      <h3 data-mreveal data-mreveal-delay={baseDelay + 80} style={{
        fontFamily: FONTS.serif,
        fontWeight: 300,
        fontSize: 33.8,
        lineHeight: 1.2,
        letterSpacing: '-0.012em',
        color: p.bg,
        margin: '0 0 16px',
      }}>{layer.heading}</h3>

      <p data-mreveal data-mreveal-delay={baseDelay + 160} style={{
        fontFamily: FONTS.serif,
        fontWeight: 300,
        fontSize: 26.4,
        lineHeight: 1.5,
        letterSpacing: '-0.005em',
        color: p.bg,
        margin: '0 0 2px',
      }}>{layer.subheading}</p>

      {(layer.bullets || []).map((b, j) => (
        <div key={j} data-mreveal data-mreveal-delay={baseDelay + 240 + j * 50} style={{
          fontFamily: FONTS.serif,
          fontSize: 18,
          letterSpacing: '0.005em',
          color: p.bg,
          lineHeight: 1.6,
          marginBottom: 8,
          display: 'flex',
          gap: 12,
        }}><span aria-hidden>-</span><span>{b}</span></div>
      ))}

      {layer.cta && (
        <div data-mreveal data-mreveal-delay={baseDelay + 240 + (layer.bullets?.length || 0) * 50}>
          <Button
            href={layer.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            color={p.accent}
            border={`${p.bg}33`}
            style={{ marginTop: 16 }}
          >
            {layer.cta.label} <span aria-hidden>→</span>
          </Button>
        </div>
      )}

      <div
        className="tfs-feat-img"
        data-mreveal
        data-mreveal-delay={baseDelay + 320}
        style={{ marginTop: 32, ...(layer.mobileBleed ? { marginLeft: -20, marginRight: -20 } : {}) }}
      >
        <FeatureImage layer={layer} variant="mobile" bg={layer.imageBg ? p.fg : undefined} sizeOverride={layer.mobileSize} />
      </div>
    </div>
  );
}

function useFeatImageReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.tfs-feat-img[data-reveal], .tfs-feat-img[data-mreveal]');
    if (!els.length) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const delay = parseInt(e.target.dataset.revealDelay || e.target.dataset.mrevealDelay || '0', 10);
        setTimeout(() => { e.target.dataset.revealed = '1'; }, delay);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function DesktopFeatures({ data }) {
  useFeatImageReveal();
  const layers = data.layers || [];
  return (
    <section style={{
      background: p.fg,
      padding: '0 32px 80px',
      boxSizing: 'border-box',
    }}>
      <style>{imageRevealCSS}</style>

      <div style={{
        fontFamily: FONTS.mono,
        fontSize: 14,
        letterSpacing: '0.08em',
        color: `${p.bg}55`,
        paddingTop: 48,
        paddingBottom: 0,
      }} data-reveal>{data.eyebrow}</div>

      {layers.map((layer, i) => (
        <DesktopLayer key={layer.label} layer={layer} i={i} />
      ))}
    </section>
  );
}

function MobileFeatures({ data }) {
  useFeatImageReveal();
  const layers = data.layers || [];
  return (
    <section style={{
      background: p.fg,
      padding: '0 20px 60px',
      boxSizing: 'border-box',
    }}>
      <style>{imageRevealCSS}</style>

      <div style={{
        fontFamily: FONTS.mono,
        fontSize: 13,
        letterSpacing: '0.08em',
        color: `${p.bg}55`,
        paddingTop: 32,
        paddingBottom: 0,
      }} data-mreveal>{data.eyebrow}</div>

      {layers.map((layer, i) => (
        <MobileLayer key={layer.label} layer={layer} i={i} />
      ))}
    </section>
  );
}

export default function Features({ variant = 'desktop', featuresSection = HOME.featuresSection }) {
  const Inner = variant === 'mobile' ? MobileFeatures : DesktopFeatures;
  return <Inner data={featuresSection} />;
}
