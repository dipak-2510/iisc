export default function SkillChip({ skill, level, years, status, onet_code, meets_requirement, current, required, hours_to_close, priority, semantic_distance }) {
  const statusConfig = {
    present: { bg: 'var(--green-dim)', border: 'rgba(16,185,129,0.35)', color: 'var(--green)', dot: '#10b981' },
    partial: { bg: 'var(--amber-dim)', border: 'rgba(245,158,11,0.35)', color: 'var(--amber)', dot: '#f59e0b' },
    absent: { bg: 'var(--red-dim)', border: 'rgba(239,68,68,0.35)', color: 'var(--red)', dot: '#ef4444' },
  };
  const cfg = statusConfig[status] || statusConfig.absent;

  return (
    <div style={{
      padding: '12px 14px',
      borderRadius: 10,
      background: cfg.bg,
      border: `1px solid ${cfg.border}`,
      display: 'flex', flexDirection: 'column', gap: 6,
      transition: 'all 0.2s',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: cfg.dot, flexShrink: 0, boxShadow: `0 0 6px ${cfg.dot}` }} />
          <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--text)' }}>{skill}</span>
        </div>
        <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.color, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          {level || current || '—'}
        </span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
        {onet_code && (
          <span className="onet-badge">{onet_code}</span>
        )}
        {years !== undefined && (
          <span className="badge badge-accent">{years}y experience</span>
        )}
        {required && current !== undefined && (
          <span style={{ fontSize: '0.72rem', color: 'var(--text-3)' }}>
            {current || 'None'} → <strong style={{ color: cfg.color }}>{required}</strong>
          </span>
        )}
        {hours_to_close !== undefined && (
          <span className="badge badge-amber">{hours_to_close}h to close</span>
        )}
        {priority && (
          <span className={`badge badge-${priority === 'Critical' ? 'red' : priority === 'High' ? 'amber' : 'accent'}`}>
            {priority}
          </span>
        )}
      </div>
    </div>
  );
}
