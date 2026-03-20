import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Zap, Settings, ChevronDown } from 'lucide-react';
import ApiKeyModal from './ApiKeyModal';

const MODES = [
  { label: 'Analyzer', path: '/analyze' },
  { label: 'Batch', path: '/batch' },
  { label: 'Quick Gap', path: '/quick' },
  { label: 'Coach', path: '/coach' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [showModal, setShowModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: 'rgba(6, 8, 18, 0.88)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(99,102,241,0.15)',
        height: '68px',
        display: 'flex', alignItems: 'center', padding: '0 24px',
      }}>
        <div style={{ maxWidth: 1200, width: '100%', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 20px rgba(99,102,241,0.5)',
            }}>
              <Zap size={18} color="white" fill="white" />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em', color: 'white' }}>
                AdaptPath
              </div>
              <div style={{ fontSize: '0.65rem', color: '#64748b', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: -2 }}>
                AI Onboarding Engine
              </div>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="flex gap-2" style={{ display: 'flex', gap: 4 }}>
            {MODES.map(m => (
              <Link
                key={m.path}
                to={m.path}
                style={{
                  padding: '6px 16px', borderRadius: 8,
                  textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600,
                  transition: 'all 0.2s',
                  background: pathname === m.path ? 'rgba(99,102,241,0.2)' : 'transparent',
                  color: pathname === m.path ? '#818cf8' : '#94a3b8',
                  border: pathname === m.path ? '1px solid rgba(99,102,241,0.4)' : '1px solid transparent',
                }}
              >
                {m.label}
              </Link>
            ))}
          </div>

          {/* Right */}
          <button
            onClick={() => setShowModal(true)}
            className="btn btn-ghost btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <Settings size={14} />
            API Key
          </button>
        </div>
      </nav>

      {showModal && <ApiKeyModal onClose={() => setShowModal(false)} />}
    </>
  );
}
