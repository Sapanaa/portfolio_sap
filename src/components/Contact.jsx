import useBreakpoint from "../hooks/useBreakpoint";
import SectionHeading from "../hooks/SectionHeading";
import { useFadeIn } from "../hooks/useFadeIn";
import { ME } from "../data/data";

// ── Update your details here ──────────────────────────
const CONTACT_INFO = {
  email:    "sapanadhami1111@gmail.com",
  linkedin: "https://www.linkedin.com/in/sapana-dhami/",
  github:   "https://github.com/Sapanaa",
  phone:    "+351 00000 00000",   // ← update or set to "" to hide
};
// ─────────────────────────────────────────────────────

const CARDS = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="4" width="20" height="16" rx="3" stroke="#34d399" strokeWidth="1.8"/>
        <path d="M2 8l10 6 10-6" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    label: "Mail Me",
    value: CONTACT_INFO.email,
    href:  `mailto:${CONTACT_INFO.email}`,
    color: "#34d399",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke="#34d399" strokeWidth="1.8"/>
        <path d="M16 8h-2a4 4 0 00-4 4v2H8v3h2v5h3v-5h2l1-3h-3v-2a1 1 0 011-1h2V8z" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "LinkedIn",
    value: CONTACT_INFO.linkedin.replace("https://", ""),
    href:  CONTACT_INFO.linkedin,
    color: "#34d399",
  },
  ...(CONTACT_INFO.phone ? [{
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1L6.6 10.8z" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Call Me",
    value: CONTACT_INFO.phone,
    href:  `tel:${CONTACT_INFO.phone.replace(/\s/g,"")}`,
    color: "#34d399",
  }] : []),
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#34d399" strokeWidth="1.8"/>
        <path d="M12 2C12 2 8 7 8 12s4 10 4 10M12 2c0 0 4 5 4 10s-4 10-4 10M2 12h20" stroke="#34d399" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M4.93 7h14.14M4.93 17h14.14" stroke="#34d399" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    label: "GitHub",
    value: CONTACT_INFO.github.replace("https://", ""),
    href:  CONTACT_INFO.github,
    color: "#34d399",
  },
];

export default function Contact() {
  const { isMobile } = useBreakpoint();
  const ref = useFadeIn();

  return (
    <section
      id="contact"
      style={{
        padding: isMobile ? "68px 20px 64px" : "88px 40px 80px",
        background: "#0d1117",
      }}
    >
      <style>{`
        .contact-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px 22px;
          border-radius: 14px;
          background: #161b27;
          border: 1px solid rgba(255,255,255,0.07);
          text-decoration: none;
          transition: border-color 0.25s, background 0.25s, transform 0.25s;
          cursor: pointer;
        }
        .contact-card:hover {
          border-color: rgba(52,211,153,0.4);
          background: #1a2235;
          transform: translateY(-3px);
        }
        .contact-icon-wrap {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: rgba(52,211,153,0.08);
          border: 1px solid rgba(52,211,153,0.18);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: background 0.25s, border-color 0.25s;
        }
        .contact-card:hover .contact-icon-wrap {
          background: rgba(52,211,153,0.15);
          border-color: rgba(52,211,153,0.4);
        }
      `}</style>

      <div style={{ maxWidth: 1000, margin: "0 auto" }}>

        {/* Heading */}
        <div ref={ref} className="fade-in" style={{ marginBottom: 40 }}>
          <h2 style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: isMobile ? "clamp(28px,8vw,40px)" : "clamp(32px,4vw,48px)",
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            marginBottom: 16,
            color: "#f1f5f9",
          }}>
            Let's{" "}
            <span style={{ color: "#34d399" }}>Connect</span>
          </h2>
          <p style={{
            fontFamily: "'Epilogue', sans-serif",
            fontSize: isMobile ? 14 : 15,
            color: "#475569",
            lineHeight: 1.8,
            maxWidth: 600,
          }}>
            Feel free to get in touch with me. I am always open to discussing new projects,
            creative ideas or opportunities to be part of your visions.
          </p>
        </div>

        {/* 2×2 Grid of contact cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: 14,
        }}>
          {CARDS.map((card) => (
            <a
              key={card.label}
              href={card.href}
              target={card.href.startsWith("mailto") || card.href.startsWith("tel") ? "_self" : "_blank"}
              rel="noreferrer"
              className="contact-card"
            >
              {/* Icon */}
              <div className="contact-icon-wrap">
                {card.icon}
              </div>

              {/* Text */}
              <div style={{ minWidth: 0 }}>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#34d399",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 5,
                }}>
                  {card.label}
                </div>
                <div style={{
                  fontFamily: "'Epilogue', sans-serif",
                  fontWeight: 700,
                  fontSize: isMobile ? 13 : 14,
                  color: "#e2e8f0",
                  letterSpacing: "-0.01em",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}>
                  {card.value}
                </div>
              </div>

              {/* Arrow */}
              <div style={{ marginLeft: "auto", flexShrink: 0, color: "#2d3f58", fontSize: 16, transition: "color 0.2s, transform 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.color="#34d399"; e.currentTarget.style.transform="translateX(3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.color="#2d3f58"; e.currentTarget.style.transform="none"; }}
              >
                ↗
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}