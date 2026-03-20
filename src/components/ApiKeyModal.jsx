import { useState } from 'react';
import { X, Key, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { getApiKey, saveApiKey, clearApiKey } from '../lib/claude';

export default function ApiKeyModal({ onClose }) {
  const [key, setKey] = useState(getApiKey());
  const [show, setShow] = useState(false);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    if (!key.trim()) return;
    saveApiKey(key.trim());
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 1200);
  }

  function handleClear() {
    clearApiKey();
    setKey('');
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9000,
      background: 'rgba(0,0,0,0.7)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      backdropFilter: 'blur(4px)',
    }} onClick={onClose}>
      <div
        className="glass-bright"
        style={{ width: '100%', maxWidth: 480, padding: 32, position: 'relative' }}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: 16, right: 16, background: 'transparent', border: 'none', cursor: 'pointer', color: '#64748b' }}
        >
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <div className="section-icon badge-accent" style={{ width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(99,102,241,0.15)' }}>
            <Key size={20} color="#818cf8" />
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Anthropic API Key</h3>
            <p className="text-muted text-sm">Stored locally — never sent to any server</p>
          </div>
        </div>

        <label className="form-label">Your API Key</label>
        <div style={{ position: 'relative', marginBottom: 16 }}>
          <input
            type={show ? 'text' : 'password'}
            className="input"
            placeholder="sk-ant-api03-..."
            value={key}
            onChange={e => setKey(e.target.value)}
            style={{ paddingRight: 44 }}
          />
          <button
            onClick={() => setShow(!show)}
            style={{
              position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', cursor: 'pointer', color: '#64748b',
            }}
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        <p className="text-dim text-xs" style={{ marginBottom: 24 }}>
          Get your key from <a href="https://console.anthropic.com" target="_blank" rel="noreferrer" style={{ color: '#818cf8' }}>console.anthropic.com</a>.
          The app calls the Claude API directly from your browser — your key never leaves your device.
        </p>

        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleSave} disabled={!key.trim()}>
            {saved ? <><CheckCircle size={15} /> Saved!</> : 'Save Key'}
          </button>
          {getApiKey() && (
            <button className="btn btn-secondary btn-sm" onClick={handleClear}>Clear</button>
          )}
        </div>
      </div>
    </div>
  );
}
