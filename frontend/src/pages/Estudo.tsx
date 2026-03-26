import { useState, useEffect, useRef } from 'react';
import { useLocalStorage, getTodayKey } from '../hooks/useLocalStorage';
import { Play, Pause, RotateCcw, Plus, BookOpen, Trash2 } from 'lucide-react';

interface Session {
  id: string;
  subject: string;
  minutes: number;
  date: string;
}

const POMODORO = 25 * 60;
const SHORT_BREAK = 5 * 60;

export default function Estudo() {
  const todayKey = getTodayKey();
  const [sessions, setSessions] = useLocalStorage<Session[]>('study_sessions', []);

  const [subject, setSubject] = useState('');
  const [timerMode, setTimerMode] = useState<'pomodoro' | 'break'>('pomodoro');
  const [seconds, setSeconds] = useState(POMODORO);
  const [running, setRunning] = useState(false);
  const [showAddLog, setShowAddLog] = useState(false);
  const [logSubject, setLogSubject] = useState('');
  const [logMinutes, setLogMinutes] = useState('');

  const intervalRef = useRef<number | null>(null);
  const startSecondsRef = useRef(POMODORO);

  useEffect(() => {
    if (running) {
      intervalRef.current = window.setInterval(() => {
        setSeconds(s => {
          if (s <= 1) {
            clearInterval(intervalRef.current!);
            setRunning(false);
            // Auto-save session when timer ends
            if (subject.trim() && timerMode === 'pomodoro') {
              setSessions(prev => [...prev, {
                id: Date.now().toString(),
                subject: subject.trim(),
                minutes: Math.round(startSecondsRef.current / 60),
                date: new Date().toISOString(),
              }]);
            }
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running]);

  const setMode = (mode: 'pomodoro' | 'break') => {
    setTimerMode(mode);
    const secs = mode === 'pomodoro' ? POMODORO : SHORT_BREAK;
    setSeconds(secs);
    startSecondsRef.current = secs;
    setRunning(false);
  };

  const toggle = () => setRunning(r => !r);

  const reset = () => {
    setRunning(false);
    const secs = timerMode === 'pomodoro' ? POMODORO : SHORT_BREAK;
    setSeconds(secs);
    startSecondsRef.current = secs;
  };

  const addSession = () => {
    if (!logSubject.trim() || !logMinutes) return;
    setSessions(prev => [...prev, {
      id: Date.now().toString(),
      subject: logSubject.trim(),
      minutes: Number(logMinutes),
      date: new Date().toISOString(),
    }]);
    setLogSubject('');
    setLogMinutes('');
    setShowAddLog(false);
  };

  const deleteSession = (id: string) =>
    setSessions(prev => prev.filter(s => s.id !== id));

  const todaySessions = sessions.filter(s => s.date.startsWith(todayKey));
  const totalToday = todaySessions.reduce((sum, s) => sum + s.minutes, 0);
  const totalAll = sessions.reduce((sum, s) => sum + s.minutes, 0);

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');
  const totalSecs = timerMode === 'pomodoro' ? POMODORO : SHORT_BREAK;
  const progress = ((totalSecs - seconds) / totalSecs) * 100;

  return (
    <div className="page fade-in">
      <h2 className="page__title">Estudo</h2>
      <p className="page__subtitle">Aprendizado contínuo e foco profundo</p>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-card__value stat-card__value--cyan">{totalToday}m</div>
          <div className="stat-card__label">Hoje</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__value">{todaySessions.length}</div>
          <div className="stat-card__label">Sessões</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__value stat-card__value--green">{Math.round(totalAll / 60)}h</div>
          <div className="stat-card__label">Total</div>
        </div>
      </div>

      <div className="card card--glow">
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <button
            className={`btn${timerMode === 'pomodoro' ? ' btn--primary' : ' btn--ghost'}`}
            style={{ flex: 1, fontSize: 13 }}
            onClick={() => setMode('pomodoro')}
          >
            Pomodoro
          </button>
          <button
            className={`btn${timerMode === 'break' ? ' btn--primary' : ' btn--ghost'}`}
            style={{ flex: 1, fontSize: 13 }}
            onClick={() => setMode('break')}
          >
            Pausa
          </button>
        </div>

        <div className="timer-display">
          <div className="timer-time">
            <span>{mm}</span>:{ss}
          </div>
          <div className="timer-label">
            {timerMode === 'pomodoro' ? 'Foco total' : 'Descansando'}
          </div>
          <div className="progress-bar" style={{ marginTop: 16 }}>
            <div className="progress-bar__fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {timerMode === 'pomodoro' && (
          <div style={{ marginTop: 12 }}>
            <input
              className="input input--sm"
              placeholder="O que você está estudando?"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              style={{ marginBottom: 12 }}
            />
          </div>
        )}

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn--primary" style={{ flex: 1 }} onClick={toggle}>
            {running ? <><Pause size={16} /> Pausar</> : <><Play size={16} /> {seconds < totalSecs ? 'Continuar' : 'Iniciar'}</>}
          </button>
          <button className="btn btn--ghost btn--icon" onClick={reset} title="Reiniciar">
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      <div className="section-header" style={{ marginTop: 8 }}>
        <span className="section-title">Sessões de hoje</span>
        <button className="btn btn--ghost" style={{ fontSize: 12, padding: '5px 12px' }} onClick={() => setShowAddLog(s => !s)}>
          <Plus size={13} /> Manual
        </button>
      </div>

      {showAddLog && (
        <div className="card fade-in" style={{ marginBottom: 12 }}>
          <div className="form-row">
            <input
              className="input input--sm"
              placeholder="Matéria"
              value={logSubject}
              onChange={e => setLogSubject(e.target.value)}
              style={{ flex: 1 }}
            />
            <input
              className="input input--sm"
              placeholder="Min"
              type="number"
              min="1"
              value={logMinutes}
              onChange={e => setLogMinutes(e.target.value)}
              style={{ width: 72, flex: 'none' }}
            />
          </div>
          <button className="btn btn--primary btn--full" onClick={addSession} disabled={!logSubject.trim() || !logMinutes}>
            <Plus size={15} /> Salvar sessão
          </button>
        </div>
      )}

      {todaySessions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">📚</div>
          <p className="empty-state__text">Nenhuma sessão hoje.<br />Use o timer ou adicione manualmente.</p>
        </div>
      ) : (
        todaySessions.slice().reverse().map(s => (
          <div key={s.id} className="session-item">
            <div className="session-item__icon">
              <BookOpen size={15} />
            </div>
            <div className="session-item__info">
              <div className="session-item__subject">{s.subject}</div>
              <div className="session-item__meta">
                {new Date(s.date).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
            <span className="session-item__time">{s.minutes}m</span>
            <button
              className="btn btn--icon btn--danger"
              style={{ padding: 5, marginLeft: 4 }}
              onClick={() => deleteSession(s.id)}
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
