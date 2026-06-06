import Link from 'next/link';

const boardMembers = [
  { role: 'CEO', name: 'Elena Solari', focus: 'Strategic direction', initials: 'ES', color: '#818cf8', bg: 'rgba(99,102,241,0.12)' },
  { role: 'CTO', name: 'Marcus Chen', focus: 'Execution feasibility', initials: 'MC', color: '#c084fc', bg: 'rgba(139,92,246,0.12)' },
  { role: 'CFO', name: 'Sarah Voss', focus: 'Unit economics', initials: 'SV', color: '#fbbf24', bg: 'rgba(245,158,11,0.12)' },
  { role: 'CMO', name: 'Julian Banks', focus: 'Growth narrative', initials: 'JB', color: '#34d399', bg: 'rgba(16,185,129,0.12)' },
  { role: 'Investor', name: 'Vance Sterling', focus: 'Scalable upside', initials: 'VS', color: '#60a5fa', bg: 'rgba(96,165,250,0.12)' },
];

const features = [
  {
    icon: 'psychology',
    title: 'Persistent Strategic Memory',
    desc: 'Every decision made in every meeting is stored, indexed, and instantly retrievable. Your board never forgets.',
    color: '#818cf8',
    bg: 'rgba(99,102,241,0.10)',
  },
  {
    icon: 'warning',
    title: 'Real-Time Contradiction Detection',
    desc: 'The moment a founder\'s new direction conflicts with a past decision, the system flags it before any damage is done.',
    color: '#fbbf24',
    bg: 'rgba(245,158,11,0.10)',
  },
  {
    icon: 'history_edu',
    title: 'Cited Evidence, Not Opinions',
    desc: 'Board members don\'t just disagree — they cite the exact meeting number and decision that proves the conflict.',
    color: '#34d399',
    bg: 'rgba(16,185,129,0.10)',
  },
  {
    icon: 'groups',
    title: '5 Specialist AI Executives',
    desc: 'A CEO, CTO, CFO, CMO, and Investor — each with a distinct lens and voice — debate your every strategic move.',
    color: '#c084fc',
    bg: 'rgba(139,92,246,0.10)',
  },
];

const steps = [
  {
    num: '01',
    title: 'Enter your boardroom',
    desc: 'Your startup\'s history, decisions, and context are already loaded. The board is waiting.',
    color: '#818cf8',
  },
  {
    num: '02',
    title: 'Propose a strategic direction',
    desc: 'Type any founder message — pricing, pivots, hiring, positioning. Speak freely.',
    color: '#10b981',
  },
  {
    num: '03',
    title: 'Watch memory and logic collide',
    desc: 'If your move breaks a past agreement, the board fires back with the exact source. If not, they execute.',
    color: '#f59e0b',
  },
];

export default function LandingPage() {
  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>

      {/* ── Fixed ambient background ── */}
      <div aria-hidden="true" style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 70% 60% at 50% -10%, rgba(99,102,241,0.18), transparent),
          radial-gradient(ellipse 50% 40% at 90% 30%, rgba(139,92,246,0.10), transparent),
          radial-gradient(ellipse 40% 30% at 5% 70%, rgba(16,185,129,0.06), transparent)
        `,
      }} />

      {/* ── Header / Nav ── */}
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(3,5,10,0.75)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '38px', height: '38px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(99,102,241,0.40)',
            }}>
              <span className="material-symbols-outlined" style={{ color: 'white', fontSize: '20px', fontVariationSettings: "'FILL' 1" }}>network_intelligence</span>
            </div>
            <span style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.01em' }}>
              Founder Boardroom AI
            </span>
          </div>

          {/* Nav links */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <a href="#features" className="nav-link" style={{ fontSize: '14px' }}>Features</a>
            <a href="#how-it-works" className="nav-link" style={{ fontSize: '14px' }}>How It Works</a>
            <a href="#about" className="nav-link" style={{ fontSize: '14px' }}>About</a>
            <a href="#board" className="nav-link" style={{ fontSize: '14px' }}>The Board</a>
            <Link href="/login" style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: 'white', padding: '9px 20px', borderRadius: '10px',
              fontSize: '13px', fontWeight: '600', marginLeft: '8px',
              boxShadow: '0 4px 16px rgba(99,102,241,0.35)',
              transition: 'opacity 0.2s ease, transform 0.15s ease',
            }}>
              Sign In
              <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>arrow_forward</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* ── HERO ── */}
      <section style={{ position: 'relative', zIndex: 1, paddingTop: '160px', paddingBottom: '120px', textAlign: 'center', maxWidth: '900px', margin: '0 auto', padding: '160px 24px 120px' }}>
        {/* Top badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: '6px 16px 6px 10px', borderRadius: '999px',
          background: 'rgba(99,102,241,0.10)', border: '1px solid rgba(99,102,241,0.25)',
          marginBottom: '36px',
        }}>
          <div className="dot-emerald" style={{ width: '7px', height: '7px' }} />
          <span style={{ fontSize: '12px', fontWeight: '600', color: '#818cf8', letterSpacing: '0.06em' }}>
            AI-Powered · Memory-Driven · Built for Founders
          </span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: "'Space Grotesk', system-ui, sans-serif",
          fontSize: 'clamp(40px, 7vw, 76px)',
          fontWeight: '900',
          letterSpacing: '-0.04em',
          lineHeight: '1.05',
          color: 'var(--text-primary)',
          marginBottom: '28px',
        }}>
          Your board of directors<br />
          <span style={{
            background: 'linear-gradient(135deg, #818cf8 0%, #c084fc 50%, #34d399 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            backgroundSize: '200% 200%',
            animation: 'gradient-shift 5s ease infinite',
          }}>
            never forgets a word.
          </span>
        </h1>

        {/* Subheading */}
        <p style={{
          fontSize: 'clamp(16px, 2vw, 20px)',
          color: 'var(--text-secondary)',
          lineHeight: '1.7',
          maxWidth: '620px',
          margin: '0 auto 48px',
        }}>
          A live AI board of directors that stores every strategic decision across meetings — then cites the exact source when your next move breaks the company story.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/login" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: 'white', padding: '15px 32px', borderRadius: '14px',
            fontSize: '15px', fontWeight: '700',
            boxShadow: '0 8px 32px rgba(99,102,241,0.40)',
            transition: 'all 0.2s ease',
            letterSpacing: '-0.01em',
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}>play_circle</span>
            Enter the Boardroom
          </Link>
          <a href="#how-it-works" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'transparent', color: 'var(--text-secondary)',
            padding: '15px 28px', borderRadius: '14px', fontSize: '15px', fontWeight: '600',
            border: '1px solid var(--border-default)',
            transition: 'all 0.2s ease',
          }}>
            See how it works
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>south</span>
          </a>
        </div>

        {/* Hero visual — mock conversation */}
        <div style={{
          marginTop: '72px', padding: '32px',
          background: 'rgba(8,13,26,0.8)', backdropFilter: 'blur(20px)',
          border: '1px solid var(--border-default)', borderRadius: '28px',
          textAlign: 'left', maxWidth: '680px', margin: '72px auto 0',
          boxShadow: '0 40px 80px rgba(0,0,0,0.5), 0 0 60px rgba(99,102,241,0.06)',
        }}>
          {/* Dots */}
          <div style={{ display: 'flex', gap: '6px', marginBottom: '24px' }}>
            {['#f43f5e', '#f59e0b', '#10b981'].map((c) => (
              <div key={c} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c, opacity: 0.8 }} />
            ))}
          </div>
          {/* Founder message */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
            <div style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: '16px 16px 4px 16px', padding: '12px 18px', maxWidth: '70%', fontSize: '14px', color: 'white', lineHeight: '1.6' }}>
              Let's charge Rs. 2999/month for the premium tier.
            </div>
          </div>
          {/* Conflict banner */}
          <div style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.22)', borderRadius: '14px', padding: '14px 16px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="material-symbols-outlined" style={{ color: '#fbbf24', fontSize: '16px', fontVariationSettings: "'FILL' 1" }}>warning</span>
              <span style={{ fontSize: '11px', fontWeight: '700', color: '#fbbf24', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Contradiction Detected</span>
              <div className="dot-amber" style={{ width: '6px', height: '6px' }} />
            </div>
            <p style={{ fontSize: '13px', color: '#fde68a', lineHeight: '1.6' }}>Conflicts with Meeting #3 pricing decision of Rs. 499/month for a price-sensitive student audience.</p>
            <button style={{ marginTop: '10px', padding: '5px 12px', borderRadius: '8px', background: 'rgba(245,158,11,0.10)', border: '1px solid rgba(245,158,11,0.25)', color: '#fbbf24', fontSize: '11px', fontWeight: '600', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>history_edu</span>Meeting #3
            </button>
          </div>
          {/* CFO response */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: 'rgba(245,158,11,0.12)', color: '#fbbf24', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif", flexShrink: 0, border: '1px solid rgba(245,158,11,0.2)' }}>
              SV
            </div>
            <div>
              <p style={{ fontSize: '11px', color: '#fbbf24', fontWeight: '600', marginBottom: '5px' }}>CFO <span style={{ color: 'var(--text-muted)', fontWeight: '400' }}>· Economics</span></p>
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: '14px 14px 14px 4px', padding: '12px 16px', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.65', maxWidth: '85%' }}>
                In Meeting #3, we committed to Rs. 499/month specifically because college students are price-sensitive. A 6× jump needs a complete audience change to justify — which Meeting #2 explicitly ruled out.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', padding: '100px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="badge badge-violet" style={{ marginBottom: '16px', display: 'inline-flex' }}>Features</div>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '800',
            color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: '1.1', marginBottom: '16px',
          }}>
            Everything your board needs.<br />Nothing you don't.
          </h2>
          <p style={{ fontSize: '17px', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto', lineHeight: '1.7' }}>
            Built specifically for founders who move fast and need a system that keeps pace — and keeps score.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
          {features.map((f, i) => (
            <div key={f.title} style={{
              padding: '36px', borderRadius: '24px',
              background: i === 0 ? 'linear-gradient(145deg, rgba(99,102,241,0.10), rgba(99,102,241,0.04))' : 'var(--bg-card)',
              border: `1px solid ${i === 0 ? 'rgba(99,102,241,0.25)' : 'var(--border-subtle)'}`,
              boxShadow: i === 0 ? '0 8px 40px rgba(99,102,241,0.08)' : 'none',
              transition: 'border-color 0.2s ease, transform 0.2s ease',
            }}>
              <div style={{
                width: '52px', height: '52px', borderRadius: '16px', marginBottom: '24px',
                background: f.bg, border: `1px solid ${f.color}25`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span className="material-symbols-outlined" style={{ color: f.color, fontSize: '26px', fontVariationSettings: "'FILL' 1" }}>{f.icon}</span>
              </div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '12px' }}>
                {f.title}
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.7' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', padding: '100px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="badge badge-emerald" style={{ marginBottom: '16px', display: 'inline-flex' }}>How It Works</div>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '800',
            color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: '1.1', marginBottom: '16px',
          }}>
            Three steps to strategic clarity.
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {steps.map((step) => (
            <div key={step.num} style={{
              padding: '36px 32px',
              background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
              borderRadius: '24px', position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: '-20px', right: '-10px',
                fontSize: '100px', fontWeight: '900', color: `${step.color}06`,
                fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1, userSelect: 'none',
              }}>
                {step.num}
              </div>
              <p style={{ fontSize: '13px', fontWeight: '700', color: step.color, letterSpacing: '0.10em', textTransform: 'uppercase', marginBottom: '20px' }}>
                Step {step.num}
              </p>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '21px', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '12px', lineHeight: '1.3' }}>
                {step.title}
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.7' }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── BOARD ── */}
      <section id="board" style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', padding: '100px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="badge badge-violet" style={{ marginBottom: '16px', display: 'inline-flex' }}>The Board</div>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '800',
            color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: '1.1', marginBottom: '16px',
          }}>
            Five minds. One mission.
          </h2>
          <p style={{ fontSize: '17px', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto', lineHeight: '1.7' }}>
            Each board member has a distinct perspective, a different risk tolerance, and one job — to keep the company story consistent.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px' }}>
          {boardMembers.map((m) => (
            <div key={m.role} style={{
              padding: '28px 20px', textAlign: 'center',
              background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
              borderRadius: '22px', transition: 'all 0.25s ease',
              cursor: 'default',
            }}>
              <div style={{
                width: '60px', height: '60px', borderRadius: '18px',
                background: m.bg, color: m.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px', fontWeight: '800', fontFamily: "'Space Grotesk', sans-serif",
                margin: '0 auto 16px', border: `1px solid ${m.color}25`,
                boxShadow: `0 4px 20px ${m.color}20`,
              }}>
                {m.initials}
              </div>
              <p style={{ fontSize: '11px', fontWeight: '700', color: m.color, letterSpacing: '0.10em', textTransform: 'uppercase', marginBottom: '6px' }}>{m.role}</p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>{m.name}</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.5' }}>{m.focus}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', padding: '100px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div>
            <div className="badge badge-amber" style={{ marginBottom: '20px', display: 'inline-flex' }}>About</div>
            <h2 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: '800',
              color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: '1.15', marginBottom: '24px',
            }}>
              The system remembers the earlier decision before the founder does.
            </h2>
            <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '20px' }}>
              Founders move fast. That's their superpower. But speed creates a hidden problem — strategic drift. Decisions made in Meeting #2 get forgotten by Meeting #7, and suddenly the company is pulling in two directions at once.
            </p>
            <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '20px' }}>
              Founder Boardroom AI was built to solve this. It's a strategic memory layer — a board that sits in every meeting, stores every decision, and speaks up the moment something doesn't add up.
            </p>
            <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
              Not a chatbot. Not a note-taker. A permanent institutional memory with a voice.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { label: 'Board Protocol', items: ['Store every meeting.', 'Extract every strategic decision.', 'Challenge every contradiction with proof.'] },
              { label: 'What We Believe', items: ['Speed without memory is just drift.', 'A cited fact beats an opinion every time.', 'The best advisors remember what you said six months ago.'] },
            ].map((block) => (
              <div key={block.label} style={{ padding: '28px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '20px' }}>
                <p style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-accent)', letterSpacing: '0.10em', textTransform: 'uppercase', marginBottom: '16px' }}>
                  {block.label}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {block.items.map((item) => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-violet)', flexShrink: 0 }} />
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', padding: '60px 24px 120px' }}>
        <div style={{
          padding: '72px', borderRadius: '32px', textAlign: 'center',
          background: 'linear-gradient(145deg, rgba(99,102,241,0.14) 0%, rgba(139,92,246,0.08) 50%, rgba(16,185,129,0.06) 100%)',
          border: '1px solid rgba(99,102,241,0.20)',
          boxShadow: '0 0 80px rgba(99,102,241,0.08)',
          position: 'relative', overflow: 'hidden',
        }}>
          <div aria-hidden="true" style={{
            position: 'absolute', top: '-80px', right: '-80px',
            width: '300px', height: '300px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(99,102,241,0.20), transparent)',
            pointerEvents: 'none',
          }} />
          <div aria-hidden="true" style={{
            position: 'absolute', bottom: '-60px', left: '-60px',
            width: '240px', height: '240px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(16,185,129,0.12), transparent)',
            pointerEvents: 'none',
          }} />

          <div className="badge badge-emerald" style={{ marginBottom: '24px', display: 'inline-flex', fontSize: '12px' }}>
            <div className="dot-emerald" style={{ width: '6px', height: '6px' }} />
            Demo Ready · No Setup Required
          </div>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: '900',
            color: 'var(--text-primary)', letterSpacing: '-0.04em', lineHeight: '1.1', marginBottom: '20px',
          }}>
            Ready to stop forgetting<br />what you decided?
          </h2>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '480px', margin: '0 auto 40px', lineHeight: '1.7' }}>
            The board is already briefed. Three meetings of history are loaded. Enter and try a contradiction.
          </p>
          <Link href="/login" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: 'white', padding: '17px 40px', borderRadius: '16px',
            fontSize: '16px', fontWeight: '700', letterSpacing: '-0.01em',
            boxShadow: '0 8px 40px rgba(99,102,241,0.45)',
            transition: 'all 0.2s ease',
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: '22px', fontVariationSettings: "'FILL' 1" }}>play_circle</span>
            Enter the Boardroom
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{
        position: 'relative', zIndex: 1,
        borderTop: '1px solid var(--border-subtle)',
        padding: '32px 24px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="material-symbols-outlined" style={{ color: 'white', fontSize: '14px', fontVariationSettings: "'FILL' 1" }}>network_intelligence</span>
            </div>
            <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', fontFamily: "'Space Grotesk', sans-serif" }}>Founder Boardroom AI</span>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Built for founders who cannot afford to forget.</p>
          <Link href="/login" style={{ fontSize: '13px', color: 'var(--text-accent)', fontWeight: '600' }}>Sign In →</Link>
        </div>
      </footer>
    </div>
  );
}
