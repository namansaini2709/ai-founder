import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import LogoutButton from '../dashboard/LogoutButton';

export const dynamic = 'force-dynamic';

const categoryConfig: Record<string, { label: string; color: string; bg: string; border: string }> = {
  pricing: { label: 'Pricing', color: '#fbbf24', bg: 'rgba(245,158,11,0.10)', border: 'rgba(245,158,11,0.25)' },
  audience: { label: 'Audience', color: '#34d399', bg: 'rgba(16,185,129,0.10)', border: 'rgba(16,185,129,0.25)' },
  business_model: { label: 'Business Model', color: '#818cf8', bg: 'rgba(99,102,241,0.10)', border: 'rgba(99,102,241,0.25)' },
  product: { label: 'Product', color: '#60a5fa', bg: 'rgba(96,165,250,0.10)', border: 'rgba(96,165,250,0.25)' },
  hiring: { label: 'Hiring', color: '#c084fc', bg: 'rgba(192,132,252,0.10)', border: 'rgba(192,132,252,0.25)' },
};

function getCat(cat: string) {
  return categoryConfig[cat] ?? { label: cat, color: '#94a3b8', bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.10)' };
}

const roleConfig: Record<string, { color: string; initials?: string }> = {
  founder: { color: '#818cf8' },
  CEO: { color: '#818cf8' },
  CTO: { color: '#c084fc' },
  CFO: { color: '#fbbf24' },
  CMO: { color: '#34d399' },
  Investor: { color: '#60a5fa' },
  agent: { color: '#94a3b8' },
  system: { color: '#f59e0b' },
};

function getRoleColor(role: string, agentName?: string | null): string {
  if (agentName && roleConfig[agentName]) return roleConfig[agentName].color;
  return roleConfig[role]?.color ?? '#94a3b8';
}

export default async function MeetingsPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get('fbai_session');
  if (!session?.value) redirect('/login');
  const startup = await prisma.startup.findFirst({
    where: { name: 'FitAI' },
    include: {
      meetings: {
        orderBy: { meetingNumber: 'desc' },
        include: {
          decisions: true,
          messages: { orderBy: { createdAt: 'asc' } },
        },
      },
    },
  });

  if (!startup) {
    return (
      <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <div style={{ maxWidth: '480px', textAlign: 'center', padding: '48px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '24px' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '40px', color: '#818cf8', marginBottom: '16px', display: 'block' }}>folder_off</span>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '22px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '10px' }}>No startup found</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.65' }}>
            Run the Prisma seed first: <code style={{ background: 'rgba(255,255,255,0.08)', padding: '2px 8px', borderRadius: '6px', fontSize: '12px' }}>npx prisma db seed</code>
          </p>
        </div>
      </main>
    );
  }

  const totalDecisions = startup.meetings.reduce((s, m) => s + m.decisions.length, 0);
  const totalMessages = startup.meetings.reduce((s, m) => s + m.messages.length, 0);

  return (
    <main style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Ambient bg */}
      <div aria-hidden="true" style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(ellipse 50% 40% at 30% -5%, rgba(99,102,241,0.08), transparent)',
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link href="/" style={{
              width: '36px', height: '36px', borderRadius: '11px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(99,102,241,0.35)',
              transition: 'opacity 0.2s ease',
            }}>
              <span className="material-symbols-outlined" style={{ color: 'white', fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>network_intelligence</span>
            </Link>
            <div>
              <p style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>
                {startup.name} · Meeting Archive
              </p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' }}>Full strategic memory record</p>
            </div>
          </div>

          <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Link href="/dashboard" className="nav-link">Overview</Link>
            <Link href="/boardroom" className="nav-link">Boardroom</Link>
            <span className="nav-link-active">Meetings</span>
            <div style={{ width: '1px', height: '20px', background: 'var(--border-subtle)', margin: '0 8px' }} />
            <LogoutButton />
          </nav>
        </div>
      </header>

      {/* ── Content ── */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', padding: '32px 24px 64px' }}>

        {/* Summary stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {[
            { label: 'Total Meetings', value: startup.meetings.length, color: '#818cf8', icon: 'group' },
            { label: 'Decisions Logged', value: totalDecisions, color: '#34d399', icon: 'task_alt' },
            { label: 'Messages Stored', value: totalMessages, color: '#fbbf24', icon: 'chat_bubble' },
          ].map((stat) => (
            <div key={stat.label} style={{
              padding: '22px 24px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '20px',
              display: 'flex', alignItems: 'center', gap: '16px',
            }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '14px', flexShrink: 0,
                background: `${stat.color}15`, border: `1px solid ${stat.color}25`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span className="material-symbols-outlined" style={{ color: stat.color, fontSize: '22px', fontVariationSettings: "'FILL' 1" }}>{stat.icon}</span>
              </div>
              <div>
                <p style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>{stat.label}</p>
                <p style={{ fontSize: '28px', fontWeight: '800', color: stat.color, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.03em', lineHeight: 1 }}>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Meetings list */}
        {startup.meetings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '48px', color: 'var(--text-muted)', display: 'block', marginBottom: '16px' }}>history</span>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>No meetings yet</h2>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '20px' }}>Enter the boardroom to start your first session.</p>
            <Link href="/boardroom" className="btn-primary">Enter Boardroom</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {startup.meetings.map((meeting) => (
              <article key={meeting.id} style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '24px',
                overflow: 'hidden',
                transition: 'border-color 0.2s ease',
              }}>
                {/* Meeting header */}
                <div style={{
                  padding: '28px 32px',
                  borderBottom: '1px solid var(--border-subtle)',
                  display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '24px',
                  background: 'linear-gradient(145deg, var(--bg-elevated) 0%, var(--bg-card) 100%)',
                }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                      <div style={{
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        width: '28px', height: '28px', borderRadius: '8px',
                        background: 'var(--accent-violet-dim)', border: '1px solid var(--border-accent)',
                        fontSize: '12px', fontWeight: '700', color: '#818cf8',
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}>
                        {meeting.meetingNumber}
                      </div>
                      <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        Meeting #{meeting.meetingNumber}
                      </span>
                    </div>
                    <h2 style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: '22px', fontWeight: '800', color: 'var(--text-primary)',
                      letterSpacing: '-0.02em', marginBottom: '6px',
                    }}>{meeting.title}</h2>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{meeting.topic}</p>
                  </div>

                  {/* Stats chips */}
                  <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
                    {[
                      { label: 'Decisions', value: meeting.decisions.length, color: '#34d399', icon: 'task_alt' },
                      { label: 'Messages', value: meeting.messages.length, color: '#818cf8', icon: 'chat_bubble' },
                    ].map((s) => (
                      <div key={s.label} style={{
                        padding: '10px 14px', borderRadius: '14px', textAlign: 'center',
                        background: `${s.color}10`, border: `1px solid ${s.color}25`,
                      }}>
                        <p style={{ fontSize: '20px', fontWeight: '800', color: s.color, fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1, marginBottom: '3px' }}>{s.value}</p>
                        <p style={{ fontSize: '10px', fontWeight: '600', color: s.color, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.7 }}>{s.label}</p>
                      </div>
                    ))}
                    <div style={{
                      padding: '10px 14px', borderRadius: '14px', textAlign: 'center',
                      background: 'var(--accent-emerald-dim)', border: '1px solid rgba(16,185,129,0.25)',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '3px', justifyContent: 'center' }}>
                        <div className="dot-emerald" style={{ width: '6px', height: '6px' }} />
                        <p style={{ fontSize: '11px', fontWeight: '700', color: '#34d399', fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1 }}>Indexed</p>
                      </div>
                      <p style={{ fontSize: '10px', fontWeight: '600', color: '#34d39980', letterSpacing: '0.08em', textTransform: 'uppercase' }}>State</p>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                {meeting.summary && (
                  <div style={{ padding: '18px 32px', borderBottom: '1px solid var(--border-subtle)', background: 'rgba(99,102,241,0.03)' }}>
                    <p style={{ fontSize: '11px', fontWeight: '600', color: '#818cf8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>Summary</p>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.65' }}>{meeting.summary}</p>
                  </div>
                )}

                {/* Decisions + Transcript */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0' }}>
                  {/* Decisions */}
                  <div style={{ padding: '24px 32px', borderRight: '1px solid var(--border-subtle)' }}>
                    <p style={{ fontSize: '11px', fontWeight: '600', color: '#818cf8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '14px' }}>
                      Strategic Decisions
                    </p>
                    {meeting.decisions.length === 0 ? (
                      <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic' }}>No decisions extracted yet.</p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {meeting.decisions.map((d) => {
                          const cat = getCat(d.category);
                          return (
                            <div key={d.id} style={{
                              padding: '12px 14px',
                              background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
                              borderRadius: '13px',
                              borderLeft: `3px solid ${cat.color}`,
                            }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                                <span style={{
                                  padding: '2px 8px', borderRadius: '999px',
                                  fontSize: '10px', fontWeight: '600', letterSpacing: '0.06em', textTransform: 'uppercase',
                                  background: cat.bg, color: cat.color, border: `1px solid ${cat.border}`,
                                }}>
                                  {cat.label}
                                </span>
                              </div>
                              <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: d.rationale ? '5px' : 0 }}>{d.decision}</p>
                              {d.rationale && <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.5' }}>{d.rationale}</p>}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Transcript */}
                  <div style={{ padding: '24px 32px' }}>
                    <p style={{ fontSize: '11px', fontWeight: '600', color: '#818cf8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '14px' }}>
                      Transcript
                    </p>
                    {meeting.messages.length === 0 ? (
                      <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic' }}>No messages stored for this meeting.</p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '320px', overflowY: 'auto' }}>
                        {meeting.messages.map((msg) => {
                          const color = getRoleColor(msg.role, msg.agentName);
                          const displayName = msg.role === 'agent' ? (msg.agentName ?? 'Agent') : msg.role === 'founder' ? 'Founder' : 'System';
                          return (
                            <div key={msg.id} style={{
                              padding: '10px 12px',
                              background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
                              borderRadius: '12px',
                            }}>
                              <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color, marginBottom: '5px' }}>
                                {displayName}
                              </p>
                              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                {msg.content.length > 200 ? `${msg.content.slice(0, 200)}…` : msg.content}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* CTA */}
        <div style={{
          marginTop: '40px', padding: '36px', borderRadius: '24px',
          background: 'linear-gradient(145deg, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.08) 100%)',
          border: '1px solid var(--border-accent)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px',
        }}>
          <div>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
              Ready to test a contradiction?
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Enter the boardroom and say "Let's charge Rs. 2999/month" to see memory in action.
            </p>
          </div>
          <Link href="/boardroom" className="btn-primary" style={{ whiteSpace: 'nowrap', padding: '12px 24px', fontSize: '14px' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>play_circle</span>
            Enter Boardroom
          </Link>
        </div>
      </div>
    </main>
  );
}
