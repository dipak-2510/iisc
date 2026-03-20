import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, FileText, Briefcase, Settings2, Cpu, AlertCircle, CheckCircle2 } from 'lucide-react';
import { analyzeCandidate, getApiKey } from '../lib/claude';
import ApiKeyModal from '../components/ApiKeyModal';

const DOMAINS = ['data', 'tech', 'ops', 'sales', 'hr', 'finance', 'health'];
const LEVELS = ['junior', 'mid', 'senior', 'lead'];

const DEMO = {
  resume: `John Smith
Senior Software Engineer | 4 Years Experience

Skills: Python (Advanced, 4yr), Django REST Framework, PostgreSQL (Intermediate, 3yr), basic SQL queries, REST APIs, Docker (basic, 1yr), AWS EC2/S3 (basic, 1yr), Git, Redis, Celery

Experience:
- Backend Engineer at TechCorp (2020-2024): Built Python/Django microservices, REST APIs serving 50k req/day
- Freelance Developer (2019-2020): Various Python/web projects

Education: B.Tech Computer Science, 2019`,

  jd: `Senior Data Engineer — DataFlow Inc.

We're hiring a Senior Data Engineer to own our core data platform.

Required Skills (Must-Have):
- Apache Spark: Advanced — core pipeline author
- Apache Kafka: Advanced — real-time streaming 
- Apache Airflow: Advanced — DAG authoring and orchestration
- Python: Expert — primary language
- SQL: Advanced — complex analytical queries, window functions
- AWS or GCP: Advanced — EMR, Glue, BigQuery, Dataproc
- Kubernetes: Intermediate — job orchestration

Nice to Have:
- DBT (Intermediate)
- Delta Lake / Iceberg
- DataBricks`,
};

const STEPS = [
  { icon: FileText, label: 'Resume' },
  { icon: Briefcase, label: 'Job Description' },
  { icon: Settings2, label: 'Configure' },
  { icon: Cpu, label: 'Analyzing...' },
];

export default function Analyzer() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [resume, setResume] = useState('');
  const [jd, setJd] = useState('');
  const [domain, setDomain] = useState('data');
  const [level, setLevel] = useState('senior');
  const [catalog, setCatalog] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showKeyModal, setShowKeyModal] = useState(false);

  async function runAnalysis() {
    setError('');
    if (!getApiKey()) { setShowKeyModal(true); return; }
    setStep(3);
    setLoading(true);
    try {
      const result = await analyzeCandidate({ resume, jd, domain, level, courseCatalog: catalog });
      navigate('/results', { state: { result, inputs: { resume, jd, domain, level } } });
    } catch (e) {
      setError(e.message || 'Analysis failed. Check your API key and try again.');
      setStep(2);
    } finally {
      setLoading(false);
    }
  }

  function loadDemo() {
    setResume(DEMO.resume);
    setJd(DEMO.jd);
    setDomain('data');
    setLevel('senior');
  }

  return (
    <div className="page" style={{ padding: '100px 24px 60px', minHeight: '100vh', position: 'relative' }}>
      <div className="orb orb-1" style={{ opacity: 0.07 }} />

      <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.03em' }}>
            <span className="gradient-text">Adaptive</span> Onboarding Analyzer
          </h1>
          <p style={{ color: 'var(--text-2)', marginTop: 10 }}>
            Paste a resume + job description to get a personalized O*NET-grounded learning pathway
          </p>
          {step < 3 && (
            <button onClick={loadDemo} className="btn btn-ghost btn-sm" style={{ marginTop: 14, color: 'var(--accent-light)', border: '1px solid rgba(99,102,241,0.3)' }}>
              ⚡ Load demo inputs (Python dev → Senior Data Engineer)
            </button>
          )}
        </div>

        {/* Step indicator */}
        <div className="step-indicator" style={{ display: 'flex', alignItems: 'center', marginBottom: 40 }}>
          {STEPS.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 'none' }}>
              <div style={{
                width: 38, height: 38, borderRadius: '50%', flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.8rem', fontWeight: 700,
                background: i < step ? 'linear-gradient(135deg, #10b981, #06b6d4)' : i === step ? 'linear-gradient(135deg, #6366f1, #a855f7)' : 'var(--surface-2)',
                color: i <= step ? 'white' : 'var(--text-3)',
                border: i === step ? 'none' : '2px solid var(--border)',
                boxShadow: i === step ? '0 0 20px rgba(99,102,241,0.5)' : 'none',
                transition: 'all 0.4s',
              }}>
                {i < step ? <CheckCircle2 size={18} /> : <s.icon size={16} />}
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ flex: 1, height: 2, background: i < step ? 'linear-gradient(90deg, #10b981, #06b6d4)' : 'var(--border)', transition: 'all 0.5s', margin: '0 6px' }} />
              )}
            </div>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div style={{ marginBottom: 24, padding: '14px 18px', background: 'var(--red-dim)', border: '1px solid rgba(239,68,68,0.4)', borderRadius: 10, display: 'flex', gap: 10, alignItems: 'flex-start', color: 'var(--red)', fontSize: '0.9rem' }}>
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{error}</span>
          </div>
        )}

        {/* Step 0 — Resume */}
        {step === 0 && (
          <div className="glass-bright" style={{ padding: '32px 36px' }}>
            <div className="section-header" style={{ marginBottom: 24 }}>
              <div className="section-icon" style={{ background: 'rgba(99,102,241,0.15)', borderRadius: 10, padding: 10 }}>
                <FileText size={18} color="#818cf8" />
              </div>
              <div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Candidate Resume</h2>
                <p className="text-muted text-sm">Paste the full resume text below</p>
              </div>
            </div>
            <label className="form-label">Resume Text</label>
            <textarea
              className="textarea"
              id="resume-input"
              placeholder="Paste resume here... Include skills, experience, education, years of experience for each skill..."
              value={resume}
              onChange={e => setResume(e.target.value)}
              style={{ minHeight: 280 }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
              <button
                className="btn btn-primary"
                id="next-to-jd"
                disabled={!resume.trim()}
                onClick={() => setStep(1)}
              >
                Next: Job Description <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Step 1 — JD */}
        {step === 1 && (
          <div className="glass-bright" style={{ padding: '32px 36px' }}>
            <div className="section-header" style={{ marginBottom: 24 }}>
              <div className="section-icon" style={{ background: 'rgba(16,185,129,0.15)', borderRadius: 10, padding: 10 }}>
                <Briefcase size={18} color="#10b981" />
              </div>
              <div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Job Description</h2>
                <p className="text-muted text-sm">Paste the full JD, including required skills and levels</p>
              </div>
            </div>
            <label className="form-label">Job Description</label>
            <textarea
              className="textarea"
              id="jd-input"
              placeholder="Paste job description here... Include required skills with levels (e.g. Apache Spark - Advanced), must-haves vs nice-to-haves..."
              value={jd}
              onChange={e => setJd(e.target.value)}
              style={{ minHeight: 280 }}
            />
            <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between', marginTop: 20 }}>
              <button className="btn btn-secondary" onClick={() => setStep(0)}><ArrowLeft size={15} /> Back</button>
              <button className="btn btn-primary" id="next-to-config" disabled={!jd.trim()} onClick={() => setStep(2)}>
                Next: Configure <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Step 2 — Config */}
        {step === 2 && (
          <div className="glass-bright" style={{ padding: '32px 36px' }}>
            <div className="section-header" style={{ marginBottom: 24 }}>
              <div className="section-icon" style={{ background: 'rgba(168,85,247,0.15)', borderRadius: 10, padding: 10 }}>
                <Settings2 size={18} color="#a855f7" />
              </div>
              <div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Configuration</h2>
                <p className="text-muted text-sm">Set target domain and level</p>
              </div>
            </div>

            <div style={{ marginBottom: 28 }}>
              <label className="form-label">Target Domain</label>
              <div className="pill-group">
                {DOMAINS.map(d => (
                  <button key={d} id={`domain-${d}`} className={`pill ${domain === d ? 'active' : ''}`} onClick={() => setDomain(d)}>
                    {d.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 28 }}>
              <label className="form-label">Target Level</label>
              <div className="pill-group">
                {LEVELS.map(l => (
                  <button key={l} id={`level-${l}`} className={`pill ${level === l ? 'active' : ''}`} onClick={() => setLevel(l)}>
                    {l.charAt(0).toUpperCase() + l.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 28 }}>
              <label className="form-label">Course Catalog <span className="text-dim">(optional)</span></label>
              <textarea
                className="textarea"
                id="catalog-input"
                placeholder="Paste a list of available courses, or leave blank to use standard industry resources (Coursera, O'Reilly, official docs, etc.)"
                value={catalog}
                onChange={e => setCatalog(e.target.value)}
                style={{ minHeight: 110 }}
              />
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between', marginTop: 20 }}>
              <button className="btn btn-secondary" onClick={() => setStep(1)}><ArrowLeft size={15} /> Back</button>
              <button className="btn btn-primary btn-lg" id="run-analysis" onClick={runAnalysis}>
                <Cpu size={17} /> Run AI Analysis
              </button>
            </div>
          </div>
        )}

        {/* Step 3 — Loading */}
        {step === 3 && loading && (
          <div className="glass-bright" style={{ padding: 60, textAlign: 'center' }}>
            <div style={{ position: 'relative', width: 80, height: 80, margin: '0 auto 32px' }}>
              <div className="spinner" style={{ width: 80, height: 80, borderWidth: 4, position: 'absolute', top: 0, left: 0 }} />
              <div style={{
                position: 'absolute', inset: 12, borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.15))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Cpu size={22} color="#818cf8" />
              </div>
            </div>
            <h2 style={{ fontWeight: 700, fontSize: '1.4rem', marginBottom: 12 }}>Analyzing with Claude AI</h2>
            <p style={{ color: 'var(--text-2)', lineHeight: 1.7, maxWidth: 440, margin: '0 auto' }}>
              Extracting skills → Running semantic gap analysis → Building O*NET-grounded learning pathway...
            </p>
            <div style={{ marginTop: 32, display: 'flex', gap: 8, flexDirection: 'column', maxWidth: 360, margin: '32px auto 0' }}>
              {['Parsing resume & JD', 'Semantic skill matching', 'O*NET taxonomy lookup', 'Building DAG pathway', 'Calculating metrics'].map((t, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-3)', fontSize: '0.875rem' }}>
                  <div className="spinner spinner-sm" />
                  {t}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showKeyModal && <ApiKeyModal onClose={() => setShowKeyModal(false)} />}
    </div>
  );
}
