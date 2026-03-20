import { useState } from 'react';
import { Zap, AlertCircle, Clock, Target, AlertTriangle, ThumbsUp, ThumbsDown, RotateCcw } from 'lucide-react';
import { quickGapCheck, getApiKey } from '../lib/claude';
import ApiKeyModal from '../components/ApiKeyModal';

export default function QuickGap() {
  const [resume, setResume] = useState('');
  const [jd, setJd] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showKey, setShowKey] = useState(false);

  async function run() {
    setError('');
    if (!getApiKey()) { setShowKey(true); return; }
    setLoading(true);
    try {
      const res = await quickGapCheck({ resume, jd });
      setResult(res);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  const hireColor = {
    'Strong Yes': '#10b981',
    'Yes': '#06b6d4',
    'Conditional': '#f59e0b',
    'No': '#ef4444',
  };

  return (
    <div className="page" style={{ padding: '88px 24px 80px' }}>
      <div className="orb orb-3" style={{ opacity: 0.06 }} />
      <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 999, background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)', fontSize: '0.75rem', fontWeight: 700, color: '#f59e0b', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 20 }}>
            <Clock size={12} /> 30-Second Assessment
          </div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 10 }}>
            <span className="gradient-text">Quick</span> Gap Check
          </h1>
          <p className="text-muted">Hiring manager view — 3 critical gaps, readiness score, and hire recommendation. Fast.</p>
        </div>

        {!result ? (
          <div className="glass-bright" style={{ padding: '32px 36px' }}>
            {error && (
              <div style={{ marginBottom: 20, padding: '12px 16px', background: 'var(--red-dim)', border: '1px solid rgba(239,68,68,0.4)', borderRadius: 10, display: 'flex', gap: 8, color: 'var(--red)', fontSize: '0.875rem' }}>
                <AlertCircle size={16} style={{ flexShrink: 0 }} /> {error}
              </div>
            )}
            <div style={{ marginBottom: 20 }}>
              <label className="form-label">Resume</label>
              <textarea id="quick-resume" className="textarea" placeholder="Paste candidate resume..." value={resume} onChange={e => setResume(e.target.value)} style={{ minHeight: 180 }} />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label className="form-label">Job Description</label>
              <textarea id="quick-jd" className="textarea" placeholder="Paste job description..." value={jd} onChange={e => setJd(e.target.value)} style={{ minHeight: 180 }} />
            </div>
            <button className="btn btn-primary btn-lg" id="quick-run" onClick={run} disabled={loading || !resume.trim() || !jd.trim()} style={{ width: '100%', justifyContent: 'center' }}>
              {loading ? <><div className="spinner spinner-sm" /> Analyzing...</> : <><Zap size={17} /> Get 30-Second Assessment</>}
            </button>
          </div>
        ) : (
          <div>
            {/* Main score + hire card */}
            <div className="glass-bright" style={{
              padding: '36px', marginBottom: 20,
              background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(168,85,247,0.06))',
              borderRadius: 18,
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
                {/* Readiness */}
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Readiness Score</div>
                  <div style={{ fontSize: '4rem', fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 1, color: result.readiness_score >= 70 ? '#10b981' : result.readiness_score >= 40 ? '#f59e0b' : '#ef4444' }}>
                    {result.readiness_score}%
                  </div>
                </div>
                {/* Hours */}
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Hours to Ramp</div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6 }}>
                    <span style={{ fontSize: '4rem', fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 1, color: 'var(--text)' }}>{result.estimated_hours}</span>
                    <span style={{ fontSize: '1.2rem', color: 'var(--text-2)', marginBottom: 8, fontWeight: 600 }}>hrs</span>
                  </div>
                </div>
              </div>

              {/* Assessment sentence */}
              <div style={{ padding: '16px 20px', background: 'rgba(99,102,241,0.08)', borderRadius: 10, border: '1px solid rgba(99,102,241,0.2)', marginBottom: 20 }}>
                <p style={{ fontSize: '1.05rem', color: 'var(--text)', lineHeight: 1.65, fontStyle: 'italic' }}>
                  "{result.one_sentence_assessment}"
                </p>
              </div>

              {/* Hire recommendation */}
              {result.hire_recommendation && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{
                    padding: '10px 20px', borderRadius: 10,
                    background: `${hireColor[result.hire_recommendation] || '#6366f1'}18`,
                    border: `2px solid ${hireColor[result.hire_recommendation] || '#6366f1'}50`,
                    fontWeight: 800, fontSize: '1.1rem',
                    color: hireColor[result.hire_recommendation] || '#6366f1',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    {result.hire_recommendation === 'No' ? <ThumbsDown size={18} /> : <ThumbsUp size={18} />}
                    {result.hire_recommendation}
                  </div>
                  {result.hire_reasoning && (
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-2)', flex: 1 }}>{result.hire_reasoning}</p>
                  )}
                </div>
              )}
            </div>

            {/* Top 3 Critical Gaps */}
            <div className="glass" style={{ padding: '24px 28px', borderRadius: 14, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <Target size={17} color="#ef4444" />
                <h3 style={{ fontWeight: 700 }}>Top 3 Critical Gaps</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {result.top_3_critical_gaps?.map((g, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 16px', background: 'var(--surface)', borderRadius: 10, border: '1px solid var(--border)' }}>
                    <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444', fontWeight: 800, fontSize: '0.875rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{i + 1}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 2 }}>{g.skill}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-2)' }}>{g.current || 'None'} → <strong style={{ color: '#ef4444' }}>{g.required}</strong></div>
                    </div>
                    <span className={`badge badge-${g.priority === 'Critical' ? 'red' : 'amber'}`}>{g.priority}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setResult(null)}>
                <RotateCcw size={14} /> New Check
              </button>
            </div>
          </div>
        )}
      </div>
      {showKey && <ApiKeyModal onClose={() => setShowKey(false)} />}
    </div>
  );
}
