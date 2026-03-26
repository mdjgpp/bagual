import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Plus, Trash2, TrendingUp, TrendingDown } from 'lucide-react';

type TxType = 'income' | 'expense';

interface Transaction {
  id: string;
  type: TxType;
  description: string;
  amount: number;
  category: string;
  date: string;
}

const INCOME_CATS = ['Salário', 'Freelance', 'Investimentos', 'Presente', 'Outro'];
const EXPENSE_CATS = ['Alimentação', 'Transporte', 'Moradia', 'Saúde', 'Lazer', 'Educação', 'Compras', 'Outro'];

function fmt(val: number) {
  return val.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function currentMonthKey() {
  return new Date().toISOString().slice(0, 7); // YYYY-MM
}

export default function Financas() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', []);
  const [txType, setTxType] = useState<TxType>('expense');
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Alimentação');
  const [showAdd, setShowAdd] = useState(false);

  const monthKey = currentMonthKey();
  const monthTxs = transactions.filter(t => t.date.startsWith(monthKey));

  const income = monthTxs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = monthTxs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expenses;

  const cats = txType === 'income' ? INCOME_CATS : EXPENSE_CATS;

  const addTx = () => {
    const val = parseFloat(amount.replace(',', '.'));
    if (!desc.trim() || isNaN(val) || val <= 0) return;
    setTransactions(prev => [...prev, {
      id: Date.now().toString(),
      type: txType,
      description: desc.trim(),
      amount: val,
      category,
      date: new Date().toISOString(),
    }]);
    setDesc('');
    setAmount('');
    setShowAdd(false);
  };

  const deleteTx = (id: string) =>
    setTransactions(prev => prev.filter(t => t.id !== id));

  const recent = [...monthTxs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 20);

  return (
    <div className="page fade-in">
      <h2 className="page__title">Finanças</h2>
      <p className="page__subtitle">
        {new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
      </p>

      <div className="balance-card">
        <div className="balance-card__label">Saldo do mês</div>
        <div className={`balance-card__amount ${balance >= 0 ? 'balance-card__amount--positive' : 'balance-card__amount--negative'}`}>
          R$ {fmt(balance)}
        </div>
        <div className="balance-card__row">
          <div className="balance-card__item">
            <div className="balance-card__item-label">Entradas</div>
            <div className="balance-card__item-value" style={{ color: 'var(--c-success)' }}>
              + R$ {fmt(income)}
            </div>
          </div>
          <div style={{ width: 1, background: 'var(--c-border)', alignSelf: 'stretch' }} />
          <div className="balance-card__item" style={{ textAlign: 'right' }}>
            <div className="balance-card__item-label">Saídas</div>
            <div className="balance-card__item-value" style={{ color: 'var(--c-danger)' }}>
              − R$ {fmt(expenses)}
            </div>
          </div>
        </div>
        {income > 0 && (
          <div className="progress-bar" style={{ marginTop: 14 }}>
            <div className="progress-bar__fill" style={{
              width: `${Math.min((expenses / income) * 100, 100)}%`,
              background: expenses > income
                ? 'linear-gradient(90deg, var(--c-danger), #FF8080)'
                : 'linear-gradient(90deg, #1B4332, #3A7A34)'
            }} />
          </div>
        )}
      </div>

      <div className="section-header">
        <span className="section-title">Transações</span>
        <button className="btn btn--ghost" style={{ fontSize: 12, padding: '5px 12px' }} onClick={() => setShowAdd(s => !s)}>
          <Plus size={13} /> Nova
        </button>
      </div>

      {showAdd && (
        <div className="card fade-in" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <button
              className={`btn${txType === 'income' ? ' btn--primary' : ' btn--ghost'}`}
              style={{ flex: 1, fontSize: 13 }}
              onClick={() => { setTxType('income'); setCategory(INCOME_CATS[0]); }}
            >
              <TrendingUp size={14} /> Entrada
            </button>
            <button
              className={`btn${txType === 'expense' ? ' btn--danger' : ' btn--ghost'}`}
              style={{ flex: 1, fontSize: 13 }}
              onClick={() => { setTxType('expense'); setCategory(EXPENSE_CATS[0]); }}
            >
              <TrendingDown size={14} /> Saída
            </button>
          </div>

          <div className="form-group">
            <label className="form-label">Descrição</label>
            <input className="input input--sm" placeholder="Ex: Almoço, Salário…" value={desc} onChange={e => setDesc(e.target.value)} />
          </div>
          <div className="form-row">
            <div style={{ flex: 1 }}>
              <label className="form-label">Valor (R$)</label>
              <input className="input input--sm" type="text" placeholder="0,00" value={amount} onChange={e => setAmount(e.target.value)} />
            </div>
            <div style={{ flex: 1 }}>
              <label className="form-label">Categoria</label>
              <select className="input input--sm" value={category} onChange={e => setCategory(e.target.value)}>
                {cats.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <button className="btn btn--primary btn--full" style={{ marginTop: 4 }} onClick={addTx} disabled={!desc.trim() || !amount}>
            <Plus size={15} /> Salvar
          </button>
        </div>
      )}

      {recent.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">💰</div>
          <p className="empty-state__text">Nenhuma transação este mês.<br />Comece a registrar seus gastos.</p>
        </div>
      ) : (
        recent.map(t => (
          <div key={t.id} className="tx-item">
            <div className={`tx-item__icon tx-item__icon--${t.type}`}>
              {t.type === 'income' ? '📈' : '📉'}
            </div>
            <div className="tx-item__info">
              <div className="tx-item__desc">{t.description}</div>
              <div className="tx-item__date">
                {t.category} · {new Date(t.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
              </div>
            </div>
            <span className={`tx-item__amount tx-item__amount--${t.type}`}>
              {t.type === 'income' ? '+' : '−'} R$ {fmt(t.amount)}
            </span>
            <button
              className="btn btn--icon btn--danger"
              style={{ padding: 5, marginLeft: 6, flexShrink: 0 }}
              onClick={() => deleteTx(t.id)}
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
