"use client";

import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

/* ── Types ── */
type Startup = { id: string; name: string; description: string };
type Meeting = { id: string; meetingNumber: number; title: string; topic: string; summary?: string | null };
type Citation = { meetingId: string; meetingNumber: number; decisionId: string; label: string };
type ChatMessage = {
  role: 'founder' | 'agent' | 'system';
  type?: 'conflict';
  content: string;
  agentName?: string | null;
  citations?: Citation[];
};
type MeetingDetail = {
  id: string; meetingNumber: number; title: string; topic: string; summary?: string | null;
  decisions: Array<{ id: string; category: string; decision: string; rationale?: string | null }>;
  messages: Array<{ id: string; role: string; agentName?: string | null; content: string }>;
};

const QUICK_PROMPTS = [
  "Let's charge Rs. 2999/month.",
  "Let's pivot to B2B gyms.",
  "How do we improve retention?",
];

const BOARD_PRESENCE = [
  { name: 'CEO', full: 'Elena Solari', tone: 'Strategy', initials: 'ES', color: '#818cf8', bg: 'rgba(99,102,241,0.12)', status: 'Listening' },
  { name: 'CTO', full: 'Marcus Chen', tone: 'Execution', initials: 'MC', color: '#c084fc', bg: 'rgba(139,92,246,0.12)', status: 'Ready' },
  { name: 'CFO', full: 'Sarah Voss', tone: 'Economics', initials: 'SV', color: '#fbbf24', bg: 'rgba(245,158,11,0.12)', status: 'Watching' },
  { name: 'CMO', full: 'Julian Banks', tone: 'Growth', initials: 'JB', color: '#34d399', bg: 'rgba(16,185,129,0.12)', status: 'Monitoring' },
  { name: 'Investor', full: 'Vance Sterling', tone: 'Scale', initials: 'VS', color: '#60a5fa', bg: 'rgba(96,165,250,0.12)', status: 'Calibrating' },
];

export default function BoardroomPage() {
  const router = useRouter();
  const [startup, setStartup] = useState<Startup | null>(null);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [activeMeeting, setActiveMeeting] = useState<Meeting | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const [selectedMeeting, setSelectedMeeting] = useState<MeetingDetail | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const init = async () => {
      try {
        const { data: startups } = await axios.get('/api/startup');
        const fitAi = startups.find((s: Startup) => s.name === 'FitAI');
        if (!fitAi) { setInitializing(false); return; }
        setStartup(fitAi);

        const { data: existingMeetings } = await axios.get<Meeting[]>('/api/meeting', { params: { startupId: fitAi.id } });
        setMeetings(existingMeetings);

        let roomMeeting = existingMeetings.find((m) => m.title === 'Live Boardroom Session');
        if (!roomMeeting) {
          const nextNumber = existingMeetings.length > 0
            ? Math.max(...existingMeetings.map((m) => m.meetingNumber)) + 1 : 1;
          const { data: created } = await axios.post('/api/meeting', {
            startupId: fitAi.id, title: 'Live Boardroom Session',
            topic: 'Strategic Decision Review', meetingNumber: nextNumber,
          });
          roomMeeting = created;
          setMeetings((prev) => [created, ...prev]);
        }
        setActiveMeeting(roomMeeting ?? null);
      } catch (err) {
        console.error('Boardroom init failed', err);
      } finally {
        setInitializing(false);
      }
    };
    init();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const timelineMeetings = useMemo(() =>
    [...meetings].sort((a, b) => a.meetingNumber - b.meetingNumber),
    [meetings]
  );

  const sendMessage = useCallback(async (content?: string) => {
    const text = (content ?? input).trim();
    if (!text || !startup || !activeMeeting || loading) return;

    setMessages((prev) => [...prev, { role: 'founder', content: text }]);
    setInput('');
    setLoading(true);

    try {
      const { data } = await axios.post('/api/message', {
        startupId: startup.id, meetingId: activeMeeting.id, content: text,
      });

      const next: ChatMessage[] = [];

      if (data.conflict?.detected) {
        next.push({
          role: 'system', type: 'conflict',
          content: data.conflict.reason,
          citations: data.conflict.citations,
        });
      }

      data.agentMessages.forEach((msg: any) => {
        next.push({
          role: 'agent',
          agentName: msg.agentName ?? msg.agent,
          content: msg.content,
          citations: msg.citations ?? [],
        });
      });

      setMessages((prev) => [...prev, ...next]);
    } catch (err) {
      setMessages((prev) => [...prev, {
        role: 'system', type: 'conflict',
        content: 'The boardroom request failed. Check API keys or database connectivity.',
      }]);
    } finally {
      setLoading(false);
    }
  }, [input, startup, activeMeeting, loading]);

  const openCitation = useCallback(async (citation: Citation) => {
    setPanelOpen(true);
    setDetailLoading(true);
    try {
      const { data } = await axios.get(`/api/meeting/${citation.meetingId}`);
      setSelectedMeeting(data);
    } catch {
      setSelectedMeeting(null);
    } finally {
      setDetailLoading(false);
    }
  }, []);

  const agentPresence = (name: string) =>
    BOARD_PRESENCE.find((b) => b.name === name) ?? BOARD_PRESENCE[0];

  return (
    <main style={{ height: '100vh', maxHeight: '100vh', overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}>

      {/* ── Header ── */}
      <header style={{
        flexShrink: 0,
        zIndex: 50,
        borderBottom: '1px solid var(--border-subtle)',
        background: 'rgba(3,5,10,0.88)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
      }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '60px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link href="/dashboard" className="btn-icon" style={{ borderRadius: '11px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_back</span>
            </Link>
            <div>
              <p style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>Live Boardroom</p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' }}>
                {startup ? `${startup.name} strategic command session` : 'Initializing command room…'}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="badge badge-emerald">
              <div className="dot-emerald animate-pulse-glow" style={{ width: '6px', height: '6px' }} />
              Contradiction Engine Active
            </div>
            <Link href="/meetings" className="btn-ghost" style={{ padding: '8px 14px', fontSize: '12px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>history</span>
              Archive
            </Link>
            <button
              onClick={async () => { await fetch('/api/auth/logout', { method: 'POST' }); router.push('/'); router.refresh(); }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '10px', border: '1px solid var(--border-default)', background: 'transparent', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '500', cursor: 'pointer', transition: 'all 0.2s ease' }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>logout</span>
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* ── 3-column layout ── */}
      <div style={{
        flex: 1, minHeight: 0, maxWidth: '1440px', margin: '0 auto', width: '100%',
        display: 'grid', gridTemplateColumns: '280px minmax(0,1fr) 320px',
        gap: '0', overflow: 'hidden',
      }}>

        {/* ── Left sidebar: Board presence ── */}
        <aside style={{
          borderRight: '1px solid var(--border-subtle)',
          padding: '20px',
          display: 'flex', flexDirection: 'column', gap: '16px',
          overflowY: 'auto',
          height: '100%',
        }}>
          {/* Session info */}
          <div style={{ padding: '16px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '16px' }}>
            <p className="label" style={{ marginBottom: '8px' }}>Session</p>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>
              {activeMeeting?.title ?? 'Preparing room…'}
            </p>
            {activeMeeting && (
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                Meeting #{activeMeeting.meetingNumber} · {activeMeeting.topic}
              </p>
            )}
          </div>

          {/* Board presence */}
          <div>
            <p className="label" style={{ marginBottom: '10px' }}>Board Presence</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {BOARD_PRESENCE.map((member, i) => (
                <div key={member.name} style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '10px 12px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '13px',
                }}>
                  <div style={{
                    width: '34px', height: '34px', borderRadius: '10px',
                    background: member.bg, color: member.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '11px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif",
                    flexShrink: 0,
                  }}>
                    {member.initials}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>{member.name}</p>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{member.status}</p>
                  </div>
                  <div style={{
                    width: '7px', height: '7px', borderRadius: '50%',
                    background: i === 2 ? 'var(--accent-amber)' : 'var(--accent-emerald)',
                    boxShadow: i === 2 ? '0 0 8px rgba(245,158,11,0.6)' : '0 0 8px rgba(16,185,129,0.6)',
                  }} />
                </div>
              ))}
            </div>
          </div>

          {/* Quick prompts */}
          <div>
            <p className="label" style={{ marginBottom: '10px' }}>Quick Prompts</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {QUICK_PROMPTS.map((prompt) => (
                <button key={prompt} onClick={() => void sendMessage(prompt)} style={{
                  padding: '10px 12px', borderRadius: '12px', textAlign: 'left',
                  background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)', fontSize: '12px', lineHeight: '1.5',
                  transition: 'all 0.2s ease', cursor: 'pointer',
                }}
                  onMouseEnter={e => {
                    (e.target as HTMLButtonElement).style.borderColor = 'var(--border-accent)';
                    (e.target as HTMLButtonElement).style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={e => {
                    (e.target as HTMLButtonElement).style.borderColor = 'var(--border-subtle)';
                    (e.target as HTMLButtonElement).style.color = 'var(--text-secondary)';
                  }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* ── Center: Chat ── */}
        <section style={{
          display: 'flex', flexDirection: 'column',
          borderRight: '1px solid var(--border-subtle)',
          background: 'rgba(3,5,10,0.4)',
          height: '100%',
          minHeight: 0,
          overflow: 'hidden',
        }}>
          {/* Chat header */}
          <div style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--border-subtle)',
            flexShrink: 0,
          }}>
            <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '4px' }}>
              Challenge the company narrative
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              Contradictions are flagged with citations before any response is generated.
            </p>
          </div>

          {/* Messages */}
          <div ref={scrollRef} style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

            {initializing && (
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '12px',
                    background: 'var(--accent-violet-dim)', border: '1px solid var(--border-accent)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 12px',
                  }}>
                    <div className="dot-violet animate-pulse-glow" />
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Spinning up boardroom…</p>
                </div>
              </div>
            )}

            {!initializing && messages.length === 0 && (
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', maxWidth: '340px' }}>
                  <div style={{
                    width: '56px', height: '56px', borderRadius: '18px',
                    background: 'var(--accent-violet-dim)', border: '1px solid var(--border-accent)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 16px',
                    boxShadow: 'var(--shadow-glow-violet)',
                  }}>
                    <span className="material-symbols-outlined" style={{ color: '#818cf8', fontSize: '28px', fontVariationSettings: "'FILL' 0" }}>forum</span>
                  </div>
                  <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>
                    The board is ready
                  </h2>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                    Try the pricing contradiction prompt for the strongest demo reveal.
                  </p>
                </div>
              </div>
            )}

            <AnimatePresence initial={false}>
              {messages.map((msg, index) => (
                <motion.div
                  key={`${msg.role}-${index}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                >
                  {msg.type === 'conflict' ? (
                    /* ── Conflict Banner ── */
                    <div className="card-conflict" style={{ padding: '20px 22px' }}>
                      <div style={{ display: 'flex', gap: '14px' }}>
                        <div style={{
                          width: '40px', height: '40px', borderRadius: '12px', flexShrink: 0,
                          background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <span className="material-symbols-outlined" style={{ color: '#fbbf24', fontSize: '20px', fontVariationSettings: "'FILL' 1" }}>warning</span>
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                            <span style={{ fontSize: '11px', fontWeight: '700', color: '#fbbf24', letterSpacing: '0.10em', textTransform: 'uppercase' }}>
                              Contradiction Detected
                            </span>
                            <div className="dot-amber animate-pulse-glow" />
                          </div>
                          <p style={{ fontSize: '14px', color: '#fde68a', lineHeight: '1.65' }}>{msg.content}</p>
                          {msg.citations && msg.citations.length > 0 && (
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '14px' }}>
                              {msg.citations.map((c) => (
                                <button key={`${c.meetingId}-${c.decisionId}`} onClick={() => void openCitation(c)} style={{
                                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                                  padding: '6px 12px', borderRadius: '8px',
                                  background: 'rgba(245,158,11,0.10)', border: '1px solid rgba(245,158,11,0.25)',
                                  color: '#fbbf24', fontSize: '12px', fontWeight: '600',
                                  cursor: 'pointer', transition: 'all 0.2s ease',
                                  fontFamily: "'Space Grotesk', sans-serif",
                                }}>
                                  <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>history_edu</span>
                                  {c.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : msg.role === 'founder' ? (
                    /* ── Founder message ── */
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <div>
                        <p style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'right', marginBottom: '6px', fontWeight: '500' }}>You</p>
                        <div className="chat-bubble-founder">{msg.content}</div>
                      </div>
                    </div>
                  ) : (
                    /* ── Agent message ── */
                    <div style={{ display: 'flex', justifyContent: 'flex-start', gap: '10px' }}>
                      {(() => {
                        const agent = agentPresence(msg.agentName ?? '');
                        return (
                          <>
                            <div style={{
                              width: '36px', height: '36px', borderRadius: '11px', flexShrink: 0,
                              background: agent.bg, color: agent.color,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: '11px', fontWeight: '700', fontFamily: "'Space Grotesk', sans-serif",
                              border: `1px solid ${agent.color}25`,
                            }}>
                              {agent.initials}
                            </div>
                            <div style={{ maxWidth: '78%' }}>
                              <p style={{ fontSize: '11px', fontWeight: '600', marginBottom: '6px' }} >
                                <span style={{ color: agent.color }}>{msg.agentName ?? 'Board Agent'}</span>
                                <span style={{ color: 'var(--text-muted)', fontWeight: '400' }}> · {agent.tone}</span>
                              </p>
                              <div className="chat-bubble-agent">{msg.content}</div>
                              {msg.citations && msg.citations.length > 0 && (
                                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px' }}>
                                  {msg.citations.map((c) => (
                                    <button key={`${c.meetingId}-${c.decisionId}`} onClick={() => void openCitation(c)} style={{
                                      display: 'inline-flex', alignItems: 'center', gap: '5px',
                                      padding: '5px 10px', borderRadius: '8px',
                                      background: 'var(--accent-violet-dim)', border: '1px solid var(--border-accent)',
                                      color: '#818cf8', fontSize: '11px', fontWeight: '600',
                                      cursor: 'pointer', transition: 'all 0.2s ease',
                                      fontFamily: "'Space Grotesk', sans-serif",
                                    }}>
                                      <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>description</span>
                                      {c.label}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {loading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '11px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
                    {[0, 1, 2].map((i) => (
                      <div key={i} style={{
                        width: '4px', height: '4px', borderRadius: '50%', background: '#818cf8',
                        animation: `pulse-glow 1.2s ease-in-out ${i * 0.2}s infinite`,
                      }} />
                    ))}
                  </div>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Board agents are reasoning…</p>
              </motion.div>
            )}
          </div>

          {/* ── Input area ── */}
          <div style={{
            padding: '16px 20px',
            borderTop: '1px solid var(--border-subtle)',
            background: 'rgba(3,5,10,0.8)',
            backdropFilter: 'blur(20px)',
            flexShrink: 0,
          }}>
            {/* Quick prompts */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
              {QUICK_PROMPTS.map((p) => (
                <button key={p} onClick={() => void sendMessage(p)} style={{
                  padding: '5px 11px', borderRadius: '8px',
                  background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                  color: 'var(--text-muted)', fontSize: '11px', fontWeight: '500',
                  cursor: 'pointer', transition: 'all 0.2s ease',
                }}
                  onMouseEnter={e => { (e.target as HTMLButtonElement).style.borderColor = 'var(--border-accent)'; (e.target as HTMLButtonElement).style.color = 'var(--text-accent)'; }}
                  onMouseLeave={e => { (e.target as HTMLButtonElement).style.borderColor = 'var(--border-subtle)'; (e.target as HTMLButtonElement).style.color = 'var(--text-muted)'; }}>
                  {p}
                </button>
              ))}
            </div>

            {/* Text input */}
            <div style={{
              display: 'flex', gap: '10px', alignItems: 'flex-end',
              padding: '12px 14px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-default)',
              borderRadius: '16px',
              transition: 'border-color 0.2s ease',
            }}>
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void sendMessage();
                  }
                }}
                placeholder="Type a founder message. Try: Let's charge Rs. 2999/month."
                rows={1}
                className="input-field"
                style={{ resize: 'none', lineHeight: '1.5', paddingTop: '1px' }}
                onInput={(e) => {
                  const el = e.target as HTMLTextAreaElement;
                  el.style.height = 'auto';
                  el.style.height = `${Math.min(el.scrollHeight, 100)}px`;
                }}
              />
              <button
                onClick={() => void sendMessage()}
                disabled={loading || !input.trim()}
                className="btn-primary"
                style={{ padding: '8px 16px', fontSize: '12px', borderRadius: '10px', flexShrink: 0 }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '16px', fontVariationSettings: "'FILL' 1" }}>send</span>
                Send
              </button>
            </div>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '8px' }}>
              Press <kbd style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', padding: '2px 6px', borderRadius: '4px', fontSize: '10px' }}>Enter</kbd> to send · <kbd style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', padding: '2px 6px', borderRadius: '4px', fontSize: '10px' }}>Shift+Enter</kbd> for new line
            </p>
          </div>
        </section>

        {/* ── Right sidebar: Memory stack + Citation panel ── */}
        <aside style={{
          display: 'flex', flexDirection: 'column', gap: '0',
          overflowY: 'auto',
          height: '100%',
        }}>
          {/* Memory stack */}
          <div style={{ padding: '20px', borderBottom: '1px solid var(--border-subtle)' }}>
            <p className="label-accent" style={{ marginBottom: '12px' }}>Memory Stack</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {timelineMeetings.map((m) => (
                <div key={m.id} style={{
                  padding: '12px 14px',
                  background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                  borderRadius: '13px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                      Meeting #{m.meetingNumber}
                    </span>
                    <button
                      onClick={() => void openCitation({ meetingId: m.id, meetingNumber: m.meetingNumber, decisionId: '', label: `Meeting #${m.meetingNumber}` })}
                      style={{ fontSize: '11px', color: '#818cf8', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '600' }}
                    >
                      Open →
                    </button>
                  </div>
                  <p style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '2px' }}>{m.title}</p>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{m.topic}</p>
                </div>
              ))}
              {timelineMeetings.length === 0 && (
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', padding: '16px 0' }}>No meetings loaded yet.</p>
              )}
            </div>
          </div>

          {/* Citation context panel */}
          <div style={{ padding: '20px', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div>
                <p className="label-accent">Citation Context</p>
                <p style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif", marginTop: '4px' }}>
                  {panelOpen ? 'Source Proof' : 'Open a citation'}
                </p>
              </div>
              {panelOpen && (
                <button className="btn-icon" onClick={() => setPanelOpen(false)} style={{ width: '32px', height: '32px', borderRadius: '9px' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>close</span>
                </button>
              )}
            </div>

            {!panelOpen && (
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                Click any citation chip from a conflict banner or board response to inspect the original meeting trail.
              </p>
            )}

            {panelOpen && detailLoading && (
              <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)', fontSize: '13px' }}>
                Loading source data…
              </div>
            )}

            {panelOpen && !detailLoading && selectedMeeting && (
              <AnimatePresence>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ padding: '14px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '14px' }}>
                    <p style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>
                      Meeting #{selectedMeeting.meetingNumber}
                    </p>
                    <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>
                      {selectedMeeting.title}
                    </p>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: selectedMeeting.summary ? '10px' : 0 }}>{selectedMeeting.topic}</p>
                    {selectedMeeting.summary && (
                      <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.6', paddingTop: '8px', borderTop: '1px solid var(--border-subtle)' }}>{selectedMeeting.summary}</p>
                    )}
                  </div>

                  {selectedMeeting.decisions.length > 0 && (
                    <div style={{ padding: '14px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '14px' }}>
                      <p style={{ fontSize: '11px', fontWeight: '600', color: '#818cf8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '10px' }}>
                        Decisions Captured
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {selectedMeeting.decisions.map((d) => (
                          <div key={d.id} style={{ padding: '10px 12px', background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: '10px' }}>
                            <p style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
                              {d.category.replace('_', ' ')}
                            </p>
                            <p style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: d.rationale ? '4px' : 0 }}>{d.decision}</p>
                            {d.rationale && (
                              <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.55' }}>{d.rationale}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}
