import { useState } from 'react';
import { Users, Plus, Trash2, AlertCircle, Zap, Trophy, AlertTriangle, BarChart3, Star } from 'lucide-react';
import { analyzeBatch, getApiKey } from '../lib/claude';
import ApiKeyModal from '../components/ApiKeyModal';

const DOMAINS = ['data', 'tech', 'ops', 'sales', 'hr', 'finance', 'health'];
const LEVELS = ['junior', 'mid', 'senior', 'lead'];

export default function BatchMode() {
  const [resumes, setResumes] = useState([
    { name: '', text: '' }, { name: '', text: '' }
  ]);
  const [jd, setJd] = useState('');
  const [domain, setDomain] = useState('data');
  const [level, setLevel] = useState('mid');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [showKey, setShowKey] = useState(false);

  function addCandidate() {
    setResumes(r => [...r, { name: '', text: '' }]);
  }
  function removeCandidate(i) {
    setResumes(r => r.filter((_, idx) => idx !== i));
  }
  function updateResume(i, field, val) {
    setResumes(r => r.map((x, idx) => idx === i ? { ...x, [field]: val } : x));
  }

  async function runBatch() {
    setError('');
    if (!getApiKey()) { setShowKey(true); return; }
    if (resumes.filter(r => r.text.trim()).length < 2) {
      setError('Please provide at least 2 candidate resumes.'); return;
    }
    setLoading(true);
    try {
      const res = await analyzeBatch({ resumes, jd, domain, level });
      setResult(res);
    } catch (e) {
      setError(e.message || 'Analysis failed.');
    } finally {
      setLoading(false);
    }
  }

  const top3Ids = result?.top_3_candidates || [];

  return (
    <div className="page" style={{ padding: '88px 24px 80px' }}>
      <div className="orb orb-1" style={{ opacity: 0.06 }} />
      <div style={{ maxWidth: 1000, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 10 }}>
            <span className="gradient-text">Team Batch</span> Analysis
          </h1>
          <p className="text-muted">Analyze multiple candidates against the same JD simultaneously — see team skills matrix and shared gaps</p>
        </div>

        {error && (
          <div style={{ marginBottom: 20, padding: '14px 18px', background: 'var(--red-dim)', border: '1px solid rgba(239,68,68,0.4)', borderRadius: 10, display: 'flex', gap: 10, color: 'var(--red)', fontSize: '0.9rem' }}>
            <AlertCircle size={18} style={{ flexShrink: 0 }} /> {error}
          </div>
        )}

        {!result && (
          <>
            {/* JD */}
            <div className="glass" style={{ padding: 28, borderRadius: 14, marginBottom: 24 }}>
              <label className="form-label">Job Description (shared for all candidates)</label>
              <textarea className="textarea" placeholder="Paste the single job description all candidates are being evaluated against..." value={jd} onChange={e => setJd(e.target.value)} style={{ minHeight: 140 }} />
              <div style={{ display: 'flex', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
                <div style={{ flex: 1 }}>
                  <label className="form-label" style={{ marginBottom: 8 }}>Domain</label>
                  <div className="pill-group">
                    {DOMAINS.map(d => <button key={d} className={`pill ${domain === d ? 'active' : ''}`} onClick={() => setDomain(d)}>{d.toUpperCase()}</button>)}
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <label className="form-label" style={{ marginBottom: 8 }}>Level</label>
                  <div className="pill-group">
                    {LEVELS.map(l => <button key={l} className={`pill ${level === l ? 'active' : ''}`} onClick={() => setLevel(l)}>{l.charAt(0).toUpperCase() + l.slice(1)}</button>)}
                  </div>
                </div>
              </div>
            </div>

            {/* Candidates */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <h3 style={{ fontWeight: 700 }}><Users size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />Candidates ({resumes.length})</h3>
                {resumes.length < 10 && <button className="btn btn-secondary btn-sm" onClick={addCandidate}><Plus size={14} /> Add Candidate</button>}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {resumes.map((r, i) => (
                  <div key={i} className="glass" style={{ padding: '20px 24px', borderRadius: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.8rem', color: 'white' }}>{i + 1}</div>
                        <input className="input" style={{ maxWidth: 200, padding: '6px 12px' }} placeholder="Name (optional)" value={r.name} onChange={e => updateResume(i, 'name', e.target.value)} />
                      </div>
                      {resumes.length > 2 && <button onClick={() => removeCandidate(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}><Trash2 size={16} /></button>}
                    </div>
                    <textarea className="textarea" placeholder={`Paste resume text for candidate ${i + 1}...`} value={r.text} onChange={e => updateResume(i, 'text', e.target.value)} style={{ minHeight: 120 }} />
                  </div>
                ))}
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <button className="btn btn-primary btn-lg" onClick={runBatch} disabled={loading || !jd.trim()}>
                {loading ? <><div className="spinner spinner-sm" /> Analyzing {resumes.length} candidates...</> : <><Zap size={17} /> Run Batch Analysis</>}
              </button>
            </div>
          </>
        )}

        {/* ====== RESULTS ====== */}
        {result && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
              <h2 style={{ fontWeight: 800, fontSize: '1.5rem' }}>Batch Results — {result.candidates?.length} Candidates</h2>
              <button className="btn btn-secondary btn-sm" onClick={() => setResult(null)}>New Batch</button>
            </div>

            {/* Top 3 */}
            {top3Ids.length > 0 && (
              <div className="glass" style={{ padding: 24, borderRadius: 14, marginBottom: 24, background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <Trophy size={18} color="#f59e0b" />
                  <h3 style={{ fontWeight: 700, color: '#f59e0b' }}>Top 3 Most Ready Candidates</h3>
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  {top3Ids.map((id, rank) => {
                    const c = result.candidates?.find(x => x.id === id);
                    if (!c) return null;
                    return (
                      <div key={id} style={{ padding: '12px 18px', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontWeight: 800, color: '#f59e0b', fontSize: '1.1rem' }}>#{rank + 1}</span>
                        <div>
                          <div style={{ fontWeight: 700 }}>{c.name || `Candidate ${id}`}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-2)' }}>{c.readiness_score}% ready · {c.total_hours}h to close</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Candidates grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16, marginBottom: 28 }}>
              {result.candidates?.map((c, i) => (
                <div key={i} className="glass card-hover" style={{ padding: '20px', borderRadius: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'white', fontSize: '0.9rem' }}>
                      {c.id || i + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{c.name || `Candidate ${c.id || i + 1}`}</div>
                      <div style={{ display: 'flex', gap: 5, marginTop: 3 }}>
                        <span className="badge badge-accent">{c.seniority}</span>
                        {top3Ids.includes(c.id) && <span style={{ color: '#f59e0b' }}><Star size={13} fill="#f59e0b" /></span>}
                      </div>
                    </div>
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Readiness</span>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: c.readiness_score >= 70 ? '#10b981' : c.readiness_score >= 40 ? '#f59e0b' : '#ef4444' }}>{c.readiness_score}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${c.readiness_score}%`, background: c.readiness_score >= 70 ? 'var(--green)' : c.readiness_score >= 40 ? 'var(--amber)' : 'var(--red)' }} />
                    </div>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-2)', marginBottom: 8 }}>{c.total_hours}h to close · {c.optimized_weeks}w optimized</div>
                  {c.top_gaps?.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                      {c.top_gaps.slice(0, 3).map((g, j) => <span key={j} className="badge badge-red" style={{ fontSize: '0.68rem' }}>{g}</span>)}
                    </div>
                  )}
                  <p style={{ marginTop: 10, fontSize: '0.78rem', color: 'var(--text-3)', lineHeight: 1.5 }}>{c.pathway_summary}</p>
                </div>
              ))}
            </div>

            {/* Shared gaps */}
            {result.shared_gaps?.length > 0 && (
              <div className="glass" style={{ padding: 24, borderRadius: 14, marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <AlertTriangle size={17} color="#f59e0b" />
                  <h3 style={{ fontWeight: 700 }}>Team-Wide Skill Gaps</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {result.shared_gaps.map((g, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--surface)', borderRadius: 8, border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span className={`badge badge-${g.priority === 'Critical' ? 'red' : g.priority === 'High' ? 'amber' : 'accent'}`}>{g.priority}</span>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{g.skill}</span>
                      </div>
                      <div style={{ display: 'flex', gap: 8, fontSize: '0.82rem', color: 'var(--text-2)' }}>
                        <span>{g.affected_candidates} candidates</span>
                        <span className="badge badge-amber">{g.hours_to_close}h</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Cohort modules */}
            {result.recommended_cohort_modules?.length > 0 && (
              <div className="glass" style={{ padding: 24, borderRadius: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <BarChart3 size={17} color="#818cf8" />
                  <h3 style={{ fontWeight: 700 }}>Recommended Cohort Training Modules</h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
                  {result.recommended_cohort_modules.map((m, i) => (
                    <div key={i} style={{ padding: '14px', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 10 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 6 }}>{m.title}</div>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <span className={`badge badge-${m.priority === 'Critical' ? 'red' : 'amber'}`}>{m.priority}</span>
                        <span className="badge badge-accent">{m.hours}h</span>
                        <span className="badge badge-cyan">{m.candidates_benefiting} benefit</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      {showKey && <ApiKeyModal onClose={() => setShowKey(false)} />}
    </div>
  );
}
