import { useState } from 'react';
import FigTree from '../components/FigTree';
import { useLocalStorage, getTodayKey } from '../hooks/useLocalStorage';
import { CheckCircle2, RefreshCcw } from 'lucide-react';

interface CheckInData {
  mood: number;
  energy: number;
  intention: string;
  gratitude: [string, string, string];
  date: string;
}

const MOODS = [
  { emoji: '😞', label: 'Péssimo' },
  { emoji: '😕', label: 'Ruim' },
  { emoji: '😐', label: 'Ok' },
  { emoji: '🙂', label: 'Bom' },
  { emoji: '😄', label: 'Ótimo' },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
}

export default function CheckIn() {
  const todayKey = getTodayKey();
  const [saved, setSaved] = useLocalStorage<CheckInData | null>(`checkin_${todayKey}`, null);

  const [mood, setMood] = useState(2);
  const [energy, setEnergy] = useState(5);
  const [intention, setIntention] = useState('');
  const [gratitude, setGratitude] = useState<[string, string, string]>(['', '', '']);

  const handleSubmit = () => {
    if (!intention.trim()) return;
    setSaved({ mood, energy, intention, gratitude, date: todayKey });
  };

  const handleReset = () => setSaved(null);

  if (saved) {
    return (
      <div className="page fade-in">
        <FigTree size={300} label="Sistema ativo" />
        <div className="checkin-done">
          <div className="checkin-done__icon">✓</div>
          <h2 className="checkin-done__title">Check-in feito!</h2>
          <p className="checkin-done__subtitle">
            Você já registrou seu estado hoje.<br />Siga em frente com intenção.
          </p>
          <div className="checkin-summary">
            <div className="checkin-summary__row">
              <span className="checkin-summary__key">Humor</span>
              <span className="checkin-summary__val">
                {MOODS[saved.mood].emoji} {MOODS[saved.mood].label}
              </span>
            </div>
            <div className="checkin-summary__row">
              <span className="checkin-summary__key">Energia</span>
              <span className="checkin-summary__val" style={{ color: 'var(--c-cyan)' }}>
                {saved.energy}/10
              </span>
            </div>
            <div className="checkin-summary__row">
              <span className="checkin-summary__key">Intenção</span>
              <span className="checkin-summary__val" style={{ maxWidth: '60%', textAlign: 'right' }}>
                {saved.intention}
              </span>
            </div>
            {saved.gratitude.filter(Boolean).length > 0 && (
              <div style={{ paddingTop: 4 }}>
                <span className="checkin-summary__key" style={{ display: 'block', marginBottom: 8 }}>
                  Gratidão
                </span>
                {saved.gratitude.filter(Boolean).map((g, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 4 }}>
                    <span style={{ color: 'var(--c-cyan)', fontSize: 12, fontWeight: 700, marginTop: 1 }}>{i + 1}.</span>
                    <span className="checkin-summary__val" style={{ fontSize: 12, textAlign: 'left' }}>{g}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button className="btn btn--ghost" onClick={handleReset} style={{ gap: 6, fontSize: 13 }}>
            <RefreshCcw size={14} /> Refazer check-in
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page fade-in">
      <FigTree size={300} label="Calibrando" />

      <div style={{ padding: '0 4px' }}>
        <h2 className="page__title">{getGreeting()}</h2>
        <p className="page__subtitle">Como você está chegando hoje?</p>

        <div className="card card--glow">
          <div className="card__label"><span className="card__label-dot" />Humor</div>
          <div className="mood-grid">
            {MOODS.map((m, i) => (
              <button
                key={i}
                className={`mood-btn${mood === i ? ' active' : ''}`}
                onClick={() => setMood(i)}
              >
                <span className="mood-btn__emoji">{m.emoji}</span>
                <span className="mood-btn__label">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="slider-wrap">
            <div className="slider-header">
              <span className="slider-header__label">Energia</span>
              <span className="slider-header__value">{energy}/10</span>
            </div>
            <input
              type="range"
              min={1} max={10} step={1}
              value={energy}
              onChange={e => setEnergy(Number(e.target.value))}
              style={{
                background: `linear-gradient(90deg, var(--c-cyan) ${(energy - 1) / 9 * 100}%, var(--c-card2) ${(energy - 1) / 9 * 100}%)`
              }}
            />
          </div>
        </div>

        <div className="card">
          <div className="card__label"><span className="card__label-dot" />Intenção do dia</div>
          <input
            className="input"
            placeholder="O que guiará seus passos hoje?"
            value={intention}
            onChange={e => setIntention(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur(); }}
          />
        </div>

        <div className="card">
          <div className="card__label"><span className="card__label-dot" />Gratidão</div>
          {([0, 1, 2] as const).map(i => (
            <div key={i} className="gratitude-item">
              <div className="gratitude-num">{i + 1}</div>
              <input
                className="input input--sm"
                placeholder={`Sou grato por…`}
                value={gratitude[i]}
                onChange={e => {
                  const next = [...gratitude] as [string, string, string];
                  next[i] = e.target.value;
                  setGratitude(next);
                }}
              />
            </div>
          ))}
        </div>

        <button
          className="btn btn--primary btn--full"
          onClick={handleSubmit}
          disabled={!intention.trim()}
          style={{ marginBottom: 24, marginTop: 4 }}
        >
          <CheckCircle2 size={17} />
          Registrar check-in
        </button>
      </div>
    </div>
  );
}
