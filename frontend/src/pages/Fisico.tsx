import { useState } from 'react';
import { useLocalStorage, getTodayKey } from '../hooks/useLocalStorage';
import { Plus, Trash2, Droplets, Moon } from 'lucide-react';

interface Activity {
  id: string;
  type: string;
  duration: number;
  notes: string;
  date: string;
}

const ACTIVITY_TYPES = [
  'Corrida', 'Musculação', 'Ciclismo', 'Natação', 'Yoga', 'Caminhada',
  'HIIT', 'Alongamento', 'Futebol', 'Outro',
];

const WATER_GOAL = 8;
const SLEEP_IDEAL = 8;

export default function Fisico() {
  const todayKey = getTodayKey();
  const [activities, setActivities] = useLocalStorage<Activity[]>('activities', []);
  const [water, setWater] = useLocalStorage<Record<string, number>>('water', {});
  const [sleep, setSleep] = useLocalStorage<Record<string, number>>('sleep', {});

  const [actType, setActType] = useState('Corrida');
  const [actDuration, setActDuration] = useState('');
  const [actNotes, setActNotes] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [sleepInput, setSleepInput] = useState('');

  const todayActivities = activities.filter(a => a.date.startsWith(todayKey));
  const todayWater = water[todayKey] ?? 0;
  const todaySleep = sleep[todayKey] ?? 0;

  const addActivity = () => {
    if (!actDuration) return;
    setActivities(prev => [...prev, {
      id: Date.now().toString(),
      type: actType,
      duration: Number(actDuration),
      notes: actNotes,
      date: new Date().toISOString(),
    }]);
    setActDuration('');
    setActNotes('');
    setShowAdd(false);
  };

  const deleteActivity = (id: string) =>
    setActivities(prev => prev.filter(a => a.id !== id));

  const toggleWater = (cup: number) => {
    const current = water[todayKey] ?? 0;
    setWater(prev => ({ ...prev, [todayKey]: cup <= current ? cup - 1 : cup }));
  };

  const saveSleep = () => {
    if (!sleepInput) return;
    setSleep(prev => ({ ...prev, [todayKey]: Number(sleepInput) }));
    setSleepInput('');
  };

  const totalMins = todayActivities.reduce((sum, a) => sum + a.duration, 0);

  return (
    <div className="page fade-in">
      <h2 className="page__title">Físico</h2>
      <p className="page__subtitle">Corpo em movimento, mente ativa</p>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-card__value stat-card__value--cyan">{totalMins}m</div>
          <div className="stat-card__label">Ativo hoje</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__value" style={{ color: '#5B8FA8' }}>{todayWater}/{WATER_GOAL}</div>
          <div className="stat-card__label">Copos água</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__value" style={{ color: todaySleep >= SLEEP_IDEAL ? 'var(--c-success)' : todaySleep > 0 ? 'var(--c-warning)' : 'var(--c-text3)' }}>
            {todaySleep > 0 ? `${todaySleep}h` : '--'}
          </div>
          <div className="stat-card__label">Sono</div>
        </div>
      </div>

      {/* Water */}
      <div className="card">
        <div className="card__label">
          <Droplets size={14} style={{ color: '#5B8FA8' }} />
          Hidratação — {todayWater}/{WATER_GOAL} copos
        </div>
        <div className="water-cups">
          {Array.from({ length: WATER_GOAL }, (_, i) => (
            <button
              key={i}
              className={`water-cup${i < todayWater ? ' filled' : ''}`}
              onClick={() => toggleWater(i + 1)}
              title={`${i + 1} copo(s)`}
            >
              {i < todayWater ? '💧' : ''}
            </button>
          ))}
        </div>
        <div className="progress-bar" style={{ marginTop: 12 }}>
          <div className="progress-bar__fill" style={{ width: `${Math.min((todayWater / WATER_GOAL) * 100, 100)}%`, background: 'linear-gradient(90deg, #3A7090, #5B8FA8)' }} />
        </div>
      </div>

      {/* Sleep */}
      <div className="card">
        <div className="card__label"><Moon size={14} style={{ color: 'var(--c-purple)' }} /> Sono de ontem</div>
        <div className="form-row">
          <input
            className="input input--sm"
            type="number"
            min="1" max="24" step="0.5"
            placeholder={todaySleep > 0 ? `${todaySleep}h registrado` : 'Horas dormidas'}
            value={sleepInput}
            onChange={e => setSleepInput(e.target.value)}
            style={{ flex: 1 }}
          />
          <button className="btn btn--primary" style={{ fontSize: 13 }} onClick={saveSleep} disabled={!sleepInput}>
            Salvar
          </button>
        </div>
        {todaySleep > 0 && (
          <div style={{ marginTop: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: 'var(--c-text2)' }}>Meta: {SLEEP_IDEAL}h</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: todaySleep >= SLEEP_IDEAL ? 'var(--c-success)' : 'var(--c-warning)' }}>
                {todaySleep >= SLEEP_IDEAL ? 'Ótimo!' : 'Abaixo do ideal'}
              </span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar__fill" style={{
                width: `${Math.min((todaySleep / SLEEP_IDEAL) * 100, 100)}%`,
                background: todaySleep >= SLEEP_IDEAL
                  ? 'linear-gradient(90deg, #1B4332, #3A7A34)'
                  : 'linear-gradient(90deg, var(--c-warning), #FFD060)'
              }} />
            </div>
          </div>
        )}
      </div>

      {/* Activities */}
      <div className="section-header">
        <span className="section-title">Atividades físicas</span>
        <button className="btn btn--ghost" style={{ fontSize: 12, padding: '5px 12px' }} onClick={() => setShowAdd(s => !s)}>
          <Plus size={13} /> Adicionar
        </button>
      </div>

      {showAdd && (
        <div className="card fade-in" style={{ marginBottom: 12 }}>
          <div className="form-group">
            <label className="form-label">Tipo</label>
            <select className="input input--sm" value={actType} onChange={e => setActType(e.target.value)}>
              {ACTIVITY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Duração (minutos)</label>
            <input
              className="input input--sm"
              type="number" min="1"
              placeholder="Ex: 45"
              value={actDuration}
              onChange={e => setActDuration(e.target.value)}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 12 }}>
            <label className="form-label">Observações (opcional)</label>
            <input
              className="input input--sm"
              placeholder="Ex: 5km, série A…"
              value={actNotes}
              onChange={e => setActNotes(e.target.value)}
            />
          </div>
          <button className="btn btn--primary btn--full" onClick={addActivity} disabled={!actDuration}>
            <Plus size={15} /> Salvar atividade
          </button>
        </div>
      )}

      {todayActivities.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">🏃</div>
          <p className="empty-state__text">Nenhuma atividade hoje.<br />Registre seu treino.</p>
        </div>
      ) : (
        todayActivities.slice().reverse().map(a => (
          <div key={a.id} className="session-item">
            <div className="session-item__icon" style={{ background: 'rgba(139,92,246,0.12)', color: 'var(--c-purple)' }}>
              💪
            </div>
            <div className="session-item__info">
              <div className="session-item__subject">{a.type}</div>
              {a.notes && <div className="session-item__meta">{a.notes}</div>}
            </div>
            <span className="session-item__time" style={{ color: 'var(--c-purple)' }}>{a.duration}m</span>
            <button
              className="btn btn--icon btn--danger"
              style={{ padding: 5, marginLeft: 4 }}
              onClick={() => deleteActivity(a.id)}
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))
      )}
      <div style={{ height: 16 }} />
    </div>
  );
}
