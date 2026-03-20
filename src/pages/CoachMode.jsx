import { useState } from 'react';
import { Zap, Bot, AlertCircle, RotateCcw, Lightbulb, Heart } from 'lucide-react';
import { askCoach, getApiKey } from '../lib/claude';
import ApiKeyModal from '../components/ApiKeyModal';

export default function CoachMode() {
  const [module, setModule] = useState('');
  const [skill, setSkill] = useState('');
  const [question, setQuestion] = useState('');
  const [currentLevel, setCurrentLevel] = useState('Beginner');
  const [requiredLevel, setRequiredLevel] = useState('Advanced');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showKey, setShowKey] = useState(false);

  async function ask() {
    setError('');
    if (!getApiKey()) { setShowKey(true); return; }
    setLoading(true);
    try {
      const res = await askCoach({ module, skill, question, currentLevel, requiredLevel });
      setResult(res);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page" style={{ padding: '88px 24px 80px' }}>
      <div className="orb orb-2" style={{ opacity: 0.08 }} />
      <div style={{ maxWidth: 720, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ width: 64, height: 64, borderRadius: 20, background: 'linear-gradient(135deg, #a855f7, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 0 30px rgba(168,85,247,0.4)' }}>
            <Bot size={28} color="white" />
          </div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 10 }}>
            <span className="gradient-text">Coach</span> Mode
          </h1>
          <p className="text-muted">Ask about any module in your pathway. Get a practical, personalized answer in 2-3 sentences.</p>
        </div>

        <div className="glass-bright" style={{ padding: '32px 36px' }}>
          {error && (
            <div style={{ marginBottom: 20, padding: '12px 16px', background: 'var(--red-dim)', border: '1px solid rgba(239,68,68,0.4)', borderRadius: 10, display: 'flex', gap: 8, color: 'var(--red)', fontSize: '0.875rem' }}>
              <AlertCircle size={16} style={{ flexShrink: 0 }} /> {error}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            <div>
              <label className="form-label">Module Title</label>
              <input id="coach-module" className="input" placeholder="e.g. Apache Spark Fundamentals" value={module} onChange={e => setModule(e.target.value)} />
            </div>
            <div>
              <label className="form-label">Skill Name</label>
              <input id="coach-skill" className="input" placeholder="e.g. Apache Spark" value={skill} onChange={e => setSkill(e.target.value)} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            <div>
              <label className="form-label">Your Current Level</label>
              <select className="input" value={currentLevel} onChange={e => setCurrentLevel(e.target.value)} style={{ cursor: 'pointer' }}>
                {['None', 'Beginner', 'Intermediate', 'Advanced', 'Expert'].map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">Required Level</label>
              <select className="input" value={requiredLevel} onChange={e => setRequiredLevel(e.target.value)} style={{ cursor: 'pointer' }}>
                {['Beginner', 'Intermediate', 'Advanced', 'Expert'].map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <label className="form-label">Your Question</label>
            <textarea id="coach-question" className="textarea" placeholder="e.g. Why is this module so important for my role? What should I focus on first?" value={question} onChange={e => setQuestion(e.target.value)} style={{ minHeight: 100 }} />
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: result ? 'space-between' : 'flex-end' }}>
            {result && <button className="btn btn-ghost" onClick={() => { setResult(null); setModule(''); setQuestion(''); }}><RotateCcw size={14} /> Ask Again</button>}
            <button className="btn btn-primary" id="coach-ask" onClick={ask} disabled={loading || !module.trim() || !question.trim()}>
              {loading ? <><div className="spinner spinner-sm" /> Thinking...</> : <><Bot size={15} /> Ask Coach</>}
            </button>
          </div>
        </div>

        {/* Result */}
        {result && (
          <div style={{ marginTop: 24 }}>
            <div className="glass" style={{ padding: '24px 28px', borderRadius: 14, marginBottom: 16, borderLeft: '4px solid #a855f7' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Bot size={16} color="#a855f7" />
                <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#a855f7', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Coach Response</span>
              </div>
              <p style={{ fontSize: '1rem', color: 'var(--text)', lineHeight: 1.75 }}>{result.response}</p>
            </div>

            {result.tip && (
              <div className="glass" style={{ padding: '18px 24px', borderRadius: 12, marginBottom: 12, borderLeft: '4px solid #f59e0b' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <Lightbulb size={16} color="#f59e0b" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.8rem', color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Pro Tip</div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-2)', lineHeight: 1.65 }}>{result.tip}</p>
                  </div>
                </div>
              </div>
            )}

            {result.encouragement && (
              <div className="glass" style={{ padding: '18px 24px', borderRadius: 12, borderLeft: '4px solid #10b981' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <Heart size={16} color="#10b981" style={{ flexShrink: 0, marginTop: 3 }} />
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-2)', lineHeight: 1.65 }}>{result.encouragement}</p>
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
