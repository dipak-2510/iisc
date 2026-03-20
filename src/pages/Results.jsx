import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft, User, Briefcase, Brain, TrendingUp, BarChart3, Clock, CheckCircle, AlertTriangle, XCircle, ChevronDown, ChevronUp, Zap } from 'lucide-react';
import SkillChip from '../components/SkillChip';
import PathwayStep from '../components/PathwayStep';
import MetricCard from '../components/MetricCard';
import ReadinessGauge from '../components/ReadinessGauge';

export default function Results() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [reasoningOpen, setReasoningOpen] = useState(false);

  if (!state?.result) {
    return (
      <div className="page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, minHeight: '80vh' }}>
        <h2>No results found</h2>
        <p className="text-muted">Please run an analysis first.</p>
        <button className="btn btn-primary" onClick={() => navigate('/analyze')}>Go to Analyzer</button>
      </div>
    );
  }

  const { result } = state;
  const { candidate, role, gap_analysis, learning_pathway, metrics, reasoning_trace } = result;

  const seniority_colors = { Junior: '#10b981', Mid: '#6366f1', Senior: '#f59e0b', Lead: '#ef4444' };
  const fitColor = candidate?.domain_fit >= 70 ? '#10b981' : candidate?.domain_fit >= 40 ? '#f59e0b' : '#ef4444';

  return (
    <div className="page" style={{ padding: '88px 0 80px', position: 'relative' }}>
      <div className="orb orb-1" style={{ opacity: 0.05 }} />
      <div className="orb orb-2" style={{ opacity: 0.05 }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

        {/* Back */}
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/analyze')} style={{ marginBottom: 28 }}>
          <ArrowLeft size={14} /> New Analysis
        </button>

        {/* ====== HEADER CARDS ====== */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>

          {/* Candidate card */}
          <div className="glass-bright" style={{ padding: '28px 32px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
              <div style={{
                width: 52, height: 52, borderRadius: '50%', flexShrink: 0,
                background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.4rem', fontWeight: 700, color: 'white', boxShadow: '0 0 20px rgba(99,102,241,0.4)',
              }}>
                {(candidate?.name || 'C')[0].toUpperCase()}
              </div>
              <div style={{ flex: 1 }}>
                <h2 style={{ fontWeight: 800, fontSize: '1.25rem' }}>{candidate?.name || 'Candidate'}</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                  {candidate?.seniority && (
                    <span className="badge" style={{ background: `${seniority_colors[candidate.seniority]}20`, color: seniority_colors[candidate.seniority], border: `1px solid ${seniority_colors[candidate.seniority]}40` }}>
                      {candidate.seniority}
                    </span>
                  )}
                  <span className="badge badge-accent" style={{ color: fitColor }}>
                    {candidate?.domain_fit}% Domain Fit
                  </span>
                </div>
              </div>
              <User size={18} color="var(--text-3)" />
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
                Extracted Skills ({candidate?.skills?.length || 0})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 260, overflowY: 'auto' }}>
                {candidate?.skills?.map((s, i) => (
                  <SkillChip key={i} {...s} />
                ))}
              </div>
            </div>
          </div>

          {/* Role card */}
          <div className="glass-bright" style={{ padding: '28px 32px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
              <div style={{
                width: 52, height: 52, borderRadius: '50%', flexShrink: 0,
                background: 'linear-gradient(135deg, #10b981, #06b6d4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 20px rgba(16,185,129,0.4)',
              }}>
                <Briefcase size={22} color="white" />
              </div>
              <div style={{ flex: 1 }}>
                <h2 style={{ fontWeight: 800, fontSize: '1.25rem' }}>{role?.title || 'Target Role'}</h2>
                <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                  {role?.onet_soc_code && <span className="onet-badge">{role.onet_soc_code}</span>}
                  {role?.domain && <span className="badge badge-cyan">{role.domain.toUpperCase()}</span>}
                </div>
              </div>
              <Briefcase size={18} color="var(--text-3)" />
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
                Required Skills ({role?.skills?.length || 0})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 260, overflowY: 'auto' }}>
                {role?.skills?.map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'var(--surface)', borderRadius: 8, border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{s.skill}</span>
                      {s.onet_code && <span className="onet-badge">{s.onet_code}</span>}
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <span className="badge badge-accent">{s.level}</span>
                      <span className={`badge ${s.priority === 'must_have' ? 'badge-red' : 'badge-amber'}`}>{s.priority === 'must_have' ? 'Must' : 'Nice'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ====== REASONING TRACE ====== */}
        {reasoning_trace?.length > 0 && (
          <div className="glass" style={{ marginBottom: 28, borderRadius: 14, overflow: 'hidden' }}>
            <button
              className="accordion-btn"
              onClick={() => setReasoningOpen(!reasoningOpen)}
              style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text)', fontFamily: 'inherit', fontWeight: 700 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Brain size={18} color="#a855f7" />
                AI Reasoning Trace — How AdaptPath made these decisions
              </div>
              {reasoningOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {reasoningOpen && (
              <div style={{ padding: '0 24px 24px', borderTop: '1px solid var(--border)' }}>
                {reasoning_trace.map((step, i) => (
                  <div key={i} style={{ padding: '14px 0', borderBottom: i < reasoning_trace.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#a855f7', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                      Step {i + 1}
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-2)', lineHeight: 1.65 }}>{step.replace(/^Step \d+[:\s—-]+/i, '')}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ====== GAP ANALYSIS ====== */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(239,68,68,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TrendingUp size={18} color="#ef4444" />
            </div>
            <h2 style={{ fontWeight: 800, fontSize: '1.3rem' }}>Gap Analysis</h2>
          </div>

          {/* Readiness gauge + stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 24, marginBottom: 24 }}>
            <div className="glass" style={{ borderRadius: 14, padding: 24, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <ReadinessGauge score={gap_analysis?.readiness_score || 0} size={156} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
              <MetricCard icon={CheckCircle} label="Matched" value={gap_analysis?.matched_skills?.length || 0} sub="Skills already met" color="#10b981" />
              <MetricCard icon={AlertTriangle} label="Partial" value={gap_analysis?.partial_skills?.length || 0} sub="Needs upskilling" color="#f59e0b" />
              <MetricCard icon={XCircle} label="Gaps" value={gap_analysis?.gap_skills?.length || 0} sub="Skills missing" color="#ef4444" />
              <MetricCard icon={Clock} label="Total Hours" value={gap_analysis?.total_hours || 0} sub="Estimated learning" color="#6366f1" suffix="h" />
              <MetricCard icon={BarChart3} label="Optimized" value={gap_analysis?.optimized_weeks || 0} sub="Weeks (vs standard)" color="#a855f7" suffix="w" />
              <MetricCard icon={Zap} label="Time Save" value={gap_analysis?.time_savings_pct || 0} sub="Vs standard onboarding" color="#06b6d4" suffix="%" />
            </div>
          </div>

          {/* 3-column skill grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {/* Matched */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <CheckCircle size={16} color="#10b981" />
                <span style={{ fontWeight: 700, color: '#10b981', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Matched ({gap_analysis?.matched_skills?.length || 0})
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {gap_analysis?.matched_skills?.map((s, i) => (
                  <div key={i} style={{ padding: '8px 12px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10b981', boxShadow: '0 0 6px #10b981', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{typeof s === 'string' ? s : s.skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Partial */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <AlertTriangle size={16} color="#f59e0b" />
                <span style={{ fontWeight: 700, color: '#f59e0b', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Partial ({gap_analysis?.partial_skills?.length || 0})
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {gap_analysis?.partial_skills?.map((s, i) => (
                  <SkillChip key={i} {...s} status="partial" skill={s.skill} />
                ))}
              </div>
            </div>

            {/* Gaps */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <XCircle size={16} color="#ef4444" />
                <span style={{ fontWeight: 700, color: '#ef4444', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Missing ({gap_analysis?.gap_skills?.length || 0})
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {gap_analysis?.gap_skills?.map((s, i) => (
                  <SkillChip key={i} {...s} status="absent" skill={s.skill} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ====== LEARNING PATHWAY ====== */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={18} color="#818cf8" />
            </div>
            <div>
              <h2 style={{ fontWeight: 800, fontSize: '1.3rem' }}>Learning Pathway</h2>
              <p className="text-muted text-sm">{learning_pathway?.length || 0} modules · O*NET grounded · DAG ordered</p>
            </div>
          </div>

          <div style={{ padding: '0 0 0 0' }}>
            {learning_pathway?.map((step, i) => (
              <PathwayStep key={i} data={step} isLast={i === learning_pathway.length - 1} />
            ))}
          </div>
        </div>

        {/* ====== METRICS ====== */}
        {metrics && (
          <div className="glass-bright" style={{ padding: '28px 32px', borderRadius: 16, background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(168,85,247,0.08))' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <BarChart3 size={18} color="#818cf8" />
              <h3 style={{ fontWeight: 700 }}>Pathway Quality Metrics</h3>
              <span className="onet-badge" style={{ marginLeft: 'auto' }}>{metrics.grounding_source || 'O*NET 28.3'}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              <MetricCard icon={Zap} label="Efficiency Score" value={metrics.pathway_efficiency_score} suffix="/100" color="#6366f1" />
              <MetricCard icon={TrendingUp} label="Redundancy Cut" value={metrics.redundancy_eliminated_pct} suffix="%" color="#10b981" sub="Skills already known" />
              <MetricCard icon={Clock} label="ROI in Days" value={metrics.estimated_roi_days} sub="Until productivity gain" color="#f59e0b" />
              <MetricCard icon={BarChart3} label="AI Confidence" value={Math.round((metrics.confidence || 0.9) * 100)} suffix="%" color="#a855f7" sub="Assessment confidence" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
