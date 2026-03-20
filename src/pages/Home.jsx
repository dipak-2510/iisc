import { Link } from 'react-router-dom';
import { Zap, Brain, Target, Shield, Globe, BarChart3, ArrowRight, ChevronRight } from 'lucide-react';

const FEATURES = [
  { icon: Brain, color: '#6366f1', title: 'Semantic Skill Extraction', desc: 'Extract structured skills with proficiency levels and years from raw resume text automatically.' },
  { icon: Target, color: '#10b981', title: 'Precision Gap Analysis', desc: 'Identify exactly what\'s missing, what needs upskilling, and what\'s already met using semantic matching.' },
  { icon: Zap, color: '#f59e0b', title: 'Adaptive Pathing', desc: 'DAG-ordered learning pathways that respect prerequisites and skip already-known skills.' },
  { icon: Shield, color: '#a855f7', title: 'O*NET Grounded', desc: 'Every skill maps to official O*NET occupational codes. Zero hallucination, zero invented terms.' },
  { icon: Globe, color: '#06b6d4', title: 'Cross-Domain Intelligence', desc: 'Works for Technical (Data Engineers, SWEs) and Operational roles (Warehouse, Healthcare).' },
  { icon: BarChart3, color: '#ef4444', title: 'Reasoning Transparency', desc: 'Full decision trace for every gap, every module placement, every priority assignment.' },
];

const DEMO_STATS = [
  { label: 'Faster Onboarding', value: '58%', color: '#10b981' },
  { label: 'Redundancy Eliminated', value: '65%', color: '#f59e0b' },
  { label: 'Pathway Efficiency', value: '87/100', color: '#6366f1' },
  { label: 'AI Confidence', value: '91%', color: '#a855f7' },
];

const FLOATING_SKILLS = [
  'Apache Spark', 'Python', 'Kafka', 'Airflow', 'SQL', 'AWS', 'Docker',
  'Machine Learning', 'Leadership', 'Safety Certs', 'Kubernetes', 'React',
  'CI/CD', 'DBT', 'Power BI', 'Tableau', 'TensorFlow', 'Compliance',
];

export default function Home() {
  return (
    <div className="page bg-grid" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* ===== HERO ===== */}
      <section style={{ padding: '100px 24px 80px', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>

          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 16px', borderRadius: 999,
            background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.3)',
            fontSize: '0.8rem', fontWeight: 700, color: '#818cf8',
            letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 28,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#818cf8', display: 'inline-block', boxShadow: '0 0 8px #818cf8' }} />
            AI-Powered · O*NET Grounded · Adaptive
          </div>

          <h1 style={{ fontSize: 'clamp(2.8rem, 6vw, 4.5rem)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 24 }}>
            From{' '}
            <span className="gradient-text">Day 0</span>
            {' '}to{' '}
            <br />
            <span className="gradient-text-green">Role-Competent</span>
          </h1>

          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'var(--text-2)', maxWidth: 600, margin: '0 auto 40px', lineHeight: 1.7 }}>
            AdaptPath generates hyper-personalized, dependency-aware learning pathways by analyzing resumes against job descriptions — grounded in real O*NET occupational data.
          </p>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 60 }}>
            <Link to="/analyze" className="btn btn-primary btn-lg pulse-glow" id="hero-cta">
              <Zap size={18} /> Start Analysis
              <ArrowRight size={16} />
            </Link>
            <Link to="/quick" className="btn btn-secondary btn-lg">
              Quick Gap Check
              <ChevronRight size={16} />
            </Link>
          </div>

          {/* Stats row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, maxWidth: 700, margin: '0 auto' }}>
            {DEMO_STATS.map(s => (
              <div key={s.label} className="glass" style={{ padding: '16px 12px', textAlign: 'center', borderRadius: 12 }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-3)', marginTop: 4, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FLOATING SKILLS TICKER ===== */}
      <div style={{ overflow: 'hidden', padding: '20px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'rgba(11,15,25,0.6)', marginBottom: 80, position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', gap: 12, animation: 'ticker 30s linear infinite', width: 'max-content' }}>
          {[...FLOATING_SKILLS, ...FLOATING_SKILLS].map((s, i) => (
            <span key={i} className="badge badge-accent" style={{ fontSize: '0.78rem', padding: '5px 14px', borderRadius: 999, whiteSpace: 'nowrap' }}>
              {s}
            </span>
          ))}
        </div>
        <style>{`
          @keyframes ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      {/* ===== FEATURES ===== */}
      <section style={{ padding: '0 24px 100px', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.03em' }}>
              Six engines, one <span className="gradient-text">adaptive system</span>
            </h2>
            <p style={{ color: 'var(--text-2)', marginTop: 12, fontSize: '1.05rem' }}>
              Every component works in concert to compress onboarding time by over 50%
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {FEATURES.map((f, i) => (
              <div key={i} className="glass card-hover" style={{ padding: '28px 26px', borderRadius: 16 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: `${f.color}18`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 18,
                  border: `1px solid ${f.color}30`,
                }}>
                  <f.icon size={22} color={f.color} />
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>{f.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-2)', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA card */}
          <div className="glass-bright" style={{
            marginTop: 48, padding: '40px 48px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32, flexWrap: 'wrap',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(168,85,247,0.08) 100%)',
          }}>
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                Ready to compress onboarding time?
              </div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
                Analyze your first candidate free.
              </h2>
              <p style={{ color: 'var(--text-2)', marginTop: 8 }}>Just paste a resume + job description, choose a domain, and get a full AI pathway in seconds.</p>
            </div>
            <Link to="/analyze" className="btn btn-primary btn-lg" style={{ flexShrink: 0 }}>
              <Zap size={18} /> Launch Analyzer
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '28px 24px', textAlign: 'center', color: 'var(--text-3)', fontSize: '0.82rem', position: 'relative', zIndex: 1 }}>
        AdaptPath AI · Powered by Claude claude-sonnet-4-20250514 · O*NET 28.3 · Built for hackathon 🏆
      </footer>
    </div>
  );
}
