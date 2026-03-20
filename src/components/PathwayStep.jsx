import { useState } from 'react';
import { ChevronDown, ChevronUp, Link2, Clock, Zap, Star } from 'lucide-react';

const PRIORITY_CONFIG = {
  Critical: { bg: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', color: '#ef4444', dimBg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.3)' },
  High: { bg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', color: '#f59e0b', dimBg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.3)' },
  Medium: { bg: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', color: '#818cf8', dimBg: 'rgba(99,102,241,0.12)', border: 'rgba(99,102,241,0.3)' },
};

const DIFFICULTY_BADGES = {
  Beginner: 'badge-green',
  Intermediate: 'badge-amber',
  Advanced: 'badge-red',
  Expert: 'badge-purple',
};

const TYPE_BADGES = {
  Technical: 'badge-accent',
  Behavioral: 'badge-cyan',
  Compliance: 'badge-amber',
  Leadership: 'badge-purple',
};

export default function PathwayStep({ data, isLast }) {
  const [open, setOpen] = useState(false);
  const cfg = PRIORITY_CONFIG[data.priority] || PRIORITY_CONFIG.Medium;
  const xpPct = Math.min(100, (data.xp / 500) * 100);

  return (
    <div style={{ display: 'flex', gap: 0 }}>
      {/* Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginRight: 20, flexShrink: 0 }}>
        <div style={{
          width: 44, height: 44, borderRadius: '50%',
          background: cfg.dimBg, border: `2px solid ${cfg.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: '0.9rem', color: cfg.color,
          boxShadow: `0 0 16px ${cfg.color}44`,
          flexShrink: 0,
        }}>
          {data.step}
        </div>
        {!isLast && <div style={{ width: 2, flex: 1, minHeight: 24, background: 'var(--border)', marginTop: 8 }} />}
      </div>

      {/* Card */}
      <div className="glass card-hover" style={{
        flex: 1, marginBottom: isLast ? 0 : 20, borderRadius: 14,
        border: `1px solid ${open ? cfg.border : 'var(--border)'}`,
        overflow: 'hidden',
        background: open ? `${cfg.dimBg.replace('0.12', '0.08')}` : undefined,
      }}>
        {/* Priority banner */}
        <div style={{ height: 4, background: cfg.bg }} />

        {/* Header */}
        <div style={{ padding: '16px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 10 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span className={`badge badge-${data.priority === 'Critical' ? 'red' : data.priority === 'High' ? 'amber' : 'accent'}`}>
                  {data.priority}
                </span>
                {data.difficulty && <span className={`badge ${DIFFICULTY_BADGES[data.difficulty] || 'badge-accent'}`}>{data.difficulty}</span>}
                {data.learning_type && <span className={`badge ${TYPE_BADGES[data.learning_type] || 'badge-accent'}`}>{data.learning_type}</span>}
                {data.onet_code && <span className="onet-badge">{data.onet_code}</span>}
              </div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.3, marginBottom: 4 }}>{data.title}</h4>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-2)' }}>Skill: <strong>{data.skill}</strong></div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-2)', fontSize: '0.85rem' }}>
                <Clock size={13} /> {data.hours}h
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#f59e0b', fontSize: '0.8rem', fontWeight: 700 }}>
                <Star size={12} fill="#f59e0b" /> {data.xp} XP
              </div>
            </div>
          </div>

          {/* XP bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>XP Reward</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${xpPct}%`, background: 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%)' }} />
            </div>
          </div>
        </div>

        {/* Expand button */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            background: 'transparent', border: 'none', borderTop: '1px solid var(--border)',
            padding: '10px', cursor: 'pointer', color: 'var(--text-3)', fontSize: '0.8rem', fontWeight: 600,
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => e.target.style.color = 'var(--accent-light)'}
          onMouseLeave={e => e.target.style.color = 'var(--text-3)'}
        >
          {open ? <><ChevronUp size={14} /> Hide details</> : <><ChevronDown size={14} /> Show details</>}
        </button>

        {/* Expanded content */}
        {open && (
          <div style={{ padding: '0 20px 20px', borderTop: `1px solid ${cfg.border}` }}>
            {/* Prerequisites */}
            {data.prerequisites?.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                  Prerequisites
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {data.prerequisites.map(p => (
                    <span key={p} className="badge badge-accent">{p}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Reasoning */}
            {data.reasoning && (
              <div style={{ marginTop: 16 }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                  AI Reasoning
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-2)', lineHeight: 1.6, borderLeft: `3px solid ${cfg.color}`, paddingLeft: 12 }}>
                  {data.reasoning}
                </p>
              </div>
            )}

            {/* Resources */}
            {data.resources?.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                  Resources
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {data.resources.map((r, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.875rem', color: 'var(--text)' }}>
                      <Link2 size={13} color="var(--accent-light)" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* O*NET skill name */}
            {data.onet_skill_name && (
              <div style={{ marginTop: 16, padding: '8px 12px', background: 'rgba(6,182,212,0.08)', borderRadius: 8, border: '1px solid rgba(6,182,212,0.2)' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--cyan)', fontWeight: 600 }}>O*NET Skill: {data.onet_skill_name}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
