import { useEffect, useState } from 'react';

export default function MetricCard({ icon: Icon, label, value, sub, color = 'var(--accent)', suffix = '' }) {
  const [displayed, setDisplayed] = useState(0);
  const numVal = parseFloat(value);
  const isNum = !isNaN(numVal);

  useEffect(() => {
    if (!isNum) return;
    let start = 0;
    const duration = 1200;
    const step = numVal / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= numVal) { setDisplayed(numVal); clearInterval(timer); }
      else setDisplayed(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [numVal]);

  return (
    <div className="glass card-hover" style={{ padding: '20px 22px', borderRadius: 14 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        {Icon && (
          <div style={{
            width: 38, height: 38, borderRadius: 10, background: `${color}22`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon size={18} color={color} />
          </div>
        )}
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text)', lineHeight: 1 }}>
        {isNum ? displayed : value}{suffix}
      </div>
      <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-2)', marginTop: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {label}
      </div>
      {sub && <div style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: 4 }}>{sub}</div>}
    </div>
  );
}
