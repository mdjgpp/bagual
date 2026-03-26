import { useState } from 'react';
import { useLocalStorage, getTodayKey } from '../hooks/useLocalStorage';
import { Plus, Trash2, CheckCheck } from 'lucide-react';

type Priority = 'alta' | 'media' | 'baixa';

interface Task {
  id: string;
  text: string;
  done: boolean;
  priority: Priority;
  createdAt: string;
}

const PRIORITY_BADGE: Record<Priority, string> = {
  alta: 'badge--red',
  media: 'badge--yellow',
  baixa: 'badge--cyan',
};

const PRIORITY_LABEL: Record<Priority, string> = {
  alta: 'Alta',
  media: 'Média',
  baixa: 'Baixa',
};

export default function Agenda() {
  const todayKey = getTodayKey();
  const [tasks, setTasks] = useLocalStorage<Task[]>(`agenda_${todayKey}`, []);
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState<Priority>('media');

  const addTask = () => {
    const text = input.trim();
    if (!text) return;
    setTasks(prev => [...prev, {
      id: Date.now().toString(),
      text,
      done: false,
      priority,
      createdAt: new Date().toISOString(),
    }]);
    setInput('');
  };

  const toggleTask = (id: string) =>
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const deleteTask = (id: string) =>
    setTasks(prev => prev.filter(t => t.id !== id));

  const pending = tasks.filter(t => !t.done);
  const done = tasks.filter(t => t.done);
  const progress = tasks.length ? Math.round((done.length / tasks.length) * 100) : 0;

  return (
    <div className="page fade-in">
      <h2 className="page__title">Agenda</h2>
      <p className="page__subtitle">
        {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
      </p>

      {tasks.length > 0 && (
        <div className="card card--glow" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--c-text2)' }}>
              {done.length}/{tasks.length} concluídas
            </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--c-cyan)' }}>{progress}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar__fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <div className="card">
        <div className="card__label"><span className="card__label-dot" />Nova tarefa</div>
        <div className="form-row" style={{ marginBottom: 8 }}>
          <input
            className="input input--sm"
            placeholder="Adicionar tarefa…"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') addTask(); }}
            style={{ flex: 1 }}
          />
          <select
            className="input input--sm"
            value={priority}
            onChange={e => setPriority(e.target.value as Priority)}
            style={{ width: 100, flex: 'none' }}
          >
            <option value="alta">Alta</option>
            <option value="media">Média</option>
            <option value="baixa">Baixa</option>
          </select>
        </div>
        <button className="btn btn--primary btn--full" onClick={addTask} disabled={!input.trim()}>
          <Plus size={16} /> Adicionar
        </button>
      </div>

      {pending.length > 0 && (
        <>
          <div className="section-header">
            <span className="section-title">Pendentes</span>
            <span className="badge badge--cyan">{pending.length}</span>
          </div>
          {pending.map(task => (
            <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
          ))}
        </>
      )}

      {done.length > 0 && (
        <>
          <div className="divider" />
          <div className="section-header">
            <span className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckCheck size={14} /> Concluídas
            </span>
            <span className="badge badge--green">{done.length}</span>
          </div>
          {done.map(task => (
            <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
          ))}
        </>
      )}

      {tasks.length === 0 && (
        <div className="empty-state">
          <div className="empty-state__icon">📋</div>
          <p className="empty-state__text">Nenhuma tarefa por hoje.<br />Adicione o que precisa fazer.</p>
        </div>
      )}

      <div style={{ height: 16 }} />
    </div>
  );
}

function TaskItem({ task, onToggle, onDelete }: {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className={`task-item${task.done ? ' done' : ''}`}>
      <button className="task-item__check" onClick={() => onToggle(task.id)}>
        {task.done ? '✓' : ''}
      </button>
      <span className="task-item__text">{task.text}</span>
      <div className="task-item__actions">
        <span className={`badge ${PRIORITY_BADGE[task.priority]}`}>
          {PRIORITY_LABEL[task.priority]}
        </span>
        <button
          className="btn btn--icon btn--danger"
          onClick={() => onDelete(task.id)}
          style={{ padding: '5px' }}
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}
