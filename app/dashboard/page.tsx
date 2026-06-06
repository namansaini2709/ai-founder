import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import LogoutButton from './LogoutButton';

export const dynamic = 'force-dynamic';

const boardMembers = [
  { role: 'CEO', name: 'Elena Solari', focus: 'Strategic direction & company alignment', alignment: 96, initials: 'ES', color: '#818cf8', bg: 'rgba(99,102,241,0.12)' },
  { role: 'CTO', name: 'Marcus Chen', focus: 'Execution feasibility & tech strategy', alignment: 91, initials: 'MC', color: '#c084fc', bg: 'rgba(139,92,246,0.12)' },
  { role: 'CFO', name: 'Sarah Voss', focus: 'Unit economics & financial discipline', alignment: 88, initials: 'SV', color: '#fbbf24', bg: 'rgba(245,158,11,0.12)' },
  { role: 'CMO', name: 'Julian Banks', focus: 'Growth narrative & market positioning', alignment: 90, initials: 'JB', color: '#34d399', bg: 'rgba(16,185,129,0.12)' },
  { role: 'Investor', name: 'Vance Sterling', focus: 'Scalable upside & exit strategy', alignment: 94, initials: 'VS', color: '#60a5fa', bg: 'rgba(96,165,250,0.12)' },
];

const categoryConfig: Record<string, { label: string; color: string; bg: string; border: string }> = {
  pricing: { label: 'Pricing', color: '#fbbf24', bg: 'rgba(245,158,11,0.10)', border: 'rgba(245,158,11,0.25)' },
  audience: { label: 'Audience', color: '#34d399', bg: 'rgba(16,185,129,0.10)', border: 'rgba(16,185,129,0.25)' },
  business_model: { label: 'Business Model', color: '#818cf8', bg: 'rgba(99,102,241,0.10)', border: 'rgba(99,102,241,0.25)' },
  product: { label: 'Product', color: '#60a5fa', bg: 'rgba(96,165,250,0.10)', border: 'rgba(96,165,250,0.25)' },
  hiring: { label: 'Hiring', color: '#c084fc', bg: 'rgba(192,132,252,0.10)', border: 'rgba(192,132,252,0.25)' },
};

function getCategoryStyle(cat: string) {
  return categoryConfig[cat] ?? { label: cat, color: '#94a3b8', bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.10)' };
}

export default async function DashboardPage() {
  // Server-side auth check (belt & suspenders alongside middleware)
  const cookieStore = await cookies();
  const session = cookieStore.get('fbai_session');
  if (!session?.value) redirect('/login');

  const startup = await prisma.startup.findFirst({
    where: { name: 'FitAI' },
    include: {
      decisions: {
        where: { status: 'active' },
        orderBy: { createdAt: 'asc' },
        include: { meeting: true },
      },
      meetings: {
        orderBy: { meetingNumber: 'desc' },
        include: {
          decisions: true,
          messages: { orderBy: { createdAt: 'asc' }, take: 1 },
        },
      },
    },
  });

  if (!startup) {
    return (
      <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <div className="card" style={{ maxWidth: '480px', padding: '48px', textAlign: 'center' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '18px', background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <span className="material-symbols-outlined" style={{ color: '#818cf8', fontSize: '28px' }}>data_alert</span>
          </div>
          <p className="label-accent" style={{ marginBottom: '12px' }}>Boardroom Offline</p>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '12px', fontFamily: "'Space Grotesk', sans-serif" }}>Startup not found</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
            Run <code style={{ background: 'rgba(255,255,255,0.08)', padding: '2px 8px', borderRadius: '6px', fontSize: '12px', fontFamily: 'monospace' }}>npx prisma db seed</code> to seed FitAI demo data.
          </p>
        </div>
      </main>
    );
  }

  const latestMeeting = startup.meetings[0];
  const totalMessages = startup.meetings.reduce((sum, m) => sum + m.messages.length, 0);

  return (
    <main style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Ambient blobs */}
      <div aria-hidden="true" style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(ellipse 60% 50% at 70% -5%, rgba(99,102,241,0.10), transparent), radial-gradient(ellipse 40% 30% at 5% 50%, rgba(16,185,129,0.05), transparent)',
      }} />

      {/* ── Header ── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        borderBottom: '1px solid var(--border-subtle)',
        background: 'rgba(3,5,10,0.88)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '60px' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '11px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(99,102,241,0.35)',
            }}>
              <span className="material-symbols-outlined" style={{ color: 'white', fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>network_intelligence</span>
            </div>
            <div>
              <p style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.01em' }}>Founder Boardroom AI</p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' }}>Strategic command center</p>
            </div>
          </div>

          {/* Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span className="nav-link-active">Overview</span>
            <Link href="/boardroom" className="nav-link">Boardroom</Link>
            <Link href="/meetings" className="nav-link">Meetings</Link>
            <div style={{ width: '1px', height: '20px', background: 'var(--border-subtle)', margin: '0 8px' }} />
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* ── Content ── */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1400px', margin: '0 auto', padding: '32px 24px 64px' }}>

        {/* ── Hero section ── */}
        <section style={{
          borderRadius: '28px', border: '1px solid var(--border-subtle)',
          background: 'linear-gradient(145deg, #0c1424 0%, #080d1a 100%)',
          padding: '48px 48px 40px', marginBottom: '28px',
          position: 'relative', overflow: 'hidden',
        }}>
          <div aria-hidden="true" style={{
            position: 'absolute', top: '-60px', right: '-40px',
            width: '320px', height: '320px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(99,102,241,0.14) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
              <div className="dot-emerald" />
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--accent-emerald-bright)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Live — Strategic Memory Active · {startup.name}
              </span>
            </div>
            <h1 style={{
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: '800',
              color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: '1.1',
              maxWidth: '700px', marginBottom: '14px',
            }}>
              Strategic memory for founders who{' '}
              <span className="text-gradient">cannot afford to forget.</span>
            </h1>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.7', maxWidth: '540px', marginBottom: '32px' }}>
              {startup.description} — your board remembers pricing, audience, and direction across every meeting.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link href="/boardroom" className="btn-primary" style={{ fontSize: '14px', padding: '12px 24px' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>play_circle</span>
                Enter Boardroom
              </Link>
              <Link href="/meetings" className="btn-ghost" style={{ fontSize: '14px', padding: '12px 24px' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>history</span>
                Meeting Archive
              </Link>
            </div>
          </div>
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '40px', paddingTop: '32px', borderTop: '1px solid var(--border-subtle)' }}>
            {[
              { label: 'Meetings Stored', value: startup.meetings.length, sub: 'Seeded + live sessions', color: '#818cf8' },
              { label: 'Active Decisions', value: startup.decisions.length, sub: 'Pricing, audience, model', color: '#34d399' },
              { label: 'Messages Logged', value: totalMessages, sub: 'Every message is future proof', color: '#fbbf24' },
            ].map((stat) => (
              <div key={stat.label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '20px' }}>
                <p style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '10px' }}>{stat.label}</p>
                <p style={{ fontSize: '36px', fontWeight: '800', color: stat.color, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.03em', lineHeight: 1, marginBottom: '6px' }}>{stat.value}</p>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{stat.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Board members + sidebar ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 360px', gap: '28px', marginBottom: '28px' }}>
          {/* Board */}
          <section style={{ borderRadius: '28px', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)', padding: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
              <div>
                <p className="label-accent" style={{ marginBottom: '6px' }}>Board Surface</p>
                <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '22px', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                  Who shows up in the room
                </h2>
              </div>
              <div className="badge badge-emerald">
                <div className="dot-emerald" style={{ width: '6px', height: '6px' }} />
                5 Active Agents
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {boardMembers.map((member) => (
                <div key={member.role} style={{
                  display: 'flex', alignItems: 'center', gap: '16px',
                  padding: '16px 18px',
                  background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: '16px',
                }}>
                  <div className="agent-avatar" style={{ background: member.bg, color: member.color, border: `1px solid ${member.color}30` }}>
                    {member.initials}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>{member.name}</span>
                      <span style={{ fontSize: '11px', fontWeight: '600', color: member.color, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{member.role}</span>
                    </div>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{member.focus}</p>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <p style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>{member.alignment}%</p>
                    <div className="progress-bar" style={{ width: '80px', marginTop: '6px' }}>
                      <div className="progress-fill" style={{ width: `${member.alignment}%`, background: member.color }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Demo script */}
            <div style={{ borderRadius: '24px', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)', padding: '28px' }}>
              <p className="label-accent" style={{ marginBottom: '16px' }}>Live Demo Script</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ padding: '14px', background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: '14px' }}>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>Setup</p>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Show the timeline first so memory feels real before the contradiction fires.</p>
                </div>
                <div style={{ padding: '14px', background: 'var(--accent-amber-dim)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '14px' }}>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: '#fbbf24', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>Prompt 01</p>
                  <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px' }}>"Let's charge Rs. 2999/month."</p>
                  <p style={{ fontSize: '12px', color: '#fbbf2499' }}>Expect: conflict banner + CFO cites Meeting #3</p>
                </div>
                <div style={{ padding: '14px', background: 'var(--accent-emerald-dim)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '14px' }}>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: '#34d399', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>Prompt 02</p>
                  <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px' }}>"Let's pivot to B2B gyms."</p>
                  <p style={{ fontSize: '12px', color: '#34d39999' }}>Expect: strategy conflict + CEO cites Meeting #2</p>
                </div>
              </div>
            </div>

            {/* Latest meeting */}
            <div style={{ borderRadius: '24px', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)', padding: '28px', flex: 1 }}>
              <p className="label-accent" style={{ marginBottom: '12px' }}>Latest Session</p>
              {latestMeeting ? (
                <>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '17px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>
                    Meeting #{latestMeeting.meetingNumber}
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>{latestMeeting.title}</p>
                  <div style={{ padding: '12px', background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: '12px' }}>
                    <p style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>{latestMeeting.topic}</p>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{latestMeeting.summary ?? 'Ready to receive founder prompts.'}</p>
                  </div>
                </>
              ) : (
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No meetings yet. Enter the boardroom to start.</p>
              )}
            </div>
          </div>
        </div>

        {/* ── Decision timeline ── */}
        <section style={{ borderRadius: '28px', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)', padding: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
            <div>
              <p className="label-accent" style={{ marginBottom: '6px' }}>Decision Timeline</p>
              <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '22px', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>Memory ledger</h2>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', maxWidth: '280px', textAlign: 'right' }}>
              Every decision below can be cited when a new move breaks the story.
            </p>
          </div>

          {startup.decisions.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)', fontSize: '14px' }}>
              No decisions stored yet. Start a boardroom session.
            </div>
          ) : (
            <div style={{ position: 'relative', paddingLeft: '48px' }}>
              <div className="timeline-line" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {startup.decisions.map((decision, index) => {
                  const cat = getCategoryStyle(decision.category);
                  const isLatest = index === startup.decisions.length - 1;
                  return (
                    <div key={decision.id} style={{ position: 'relative' }}>
                      <div style={{
                        position: 'absolute', left: '-30px', top: '20px',
                        width: '13px', height: '13px', borderRadius: '50%',
                        background: isLatest ? '#6366f1' : cat.color,
                        boxShadow: isLatest ? '0 0 12px rgba(99,102,241,0.6)' : `0 0 8px ${cat.color}60`,
                        zIndex: 1,
                      }} />
                      <div style={{
                        background: 'var(--bg-elevated)', borderRadius: '18px', padding: '20px 24px',
                        border: `1px solid ${isLatest ? 'rgba(99,102,241,0.25)' : 'var(--border-subtle)'}`,
                        boxShadow: isLatest ? '0 4px 24px rgba(99,102,241,0.08)' : 'none',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                          <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '500' }}>
                            Meeting #{decision.meeting.meetingNumber}
                          </span>
                          <span style={{
                            padding: '3px 10px', borderRadius: '999px',
                            fontSize: '11px', fontWeight: '600', letterSpacing: '0.06em', textTransform: 'uppercase',
                            background: cat.bg, color: cat.color, border: `1px solid ${cat.border}`,
                          }}>
                            {cat.label}
                          </span>
                          {isLatest && <span className="badge badge-violet" style={{ fontSize: '10px' }}>Latest</span>}
                        </div>
                        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '17px', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '8px' }}>
                          {decision.decision}
                        </h3>
                        {decision.rationale && (
                          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.65' }}>{decision.rationale}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--border-subtle)' }}>
            <Link href="/boardroom" className="btn-primary">
              <span className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>add_circle</span>
              New Boardroom Session
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
