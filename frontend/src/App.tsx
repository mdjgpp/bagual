import React, { useState } from 'react';
import Header from './components/Header';
import NavBar, { TabId } from './components/NavBar';
import { useLocalStorage, getTodayKey } from './hooks/useLocalStorage';

import CheckIn from './pages/CheckIn';
import Agenda from './pages/Agenda';
import Estudo from './pages/Estudo';
import Fisico from './pages/Fisico';
import Financas from './pages/Financas';
import Chat from './pages/Chat';

function useStreak(): number {
  const [streak] = useLocalStorage<number>('streak', 0);
  const [lastDay] = useLocalStorage<string>('streak_day', '');
  const today = getTodayKey();
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

  if (lastDay === today) return streak;
  if (lastDay === yesterday) return streak;
  return 0;
}

const PAGE_MAP: Record<TabId, React.ReactNode> = {
  checkin: <CheckIn />,
  agenda: <Agenda />,
  estudo: <Estudo />,
  fisico: <Fisico />,
  financas: <Financas />,
  chat: <Chat />,
};

export default function App() {
  const [tab, setTab] = useState<TabId>('checkin');
  const streak = useStreak();

  return (
    <div className="shell">
      <div className="shell__header">
        <Header streak={streak} />
      </div>

      <div className="shell__body" key={tab}>
        {PAGE_MAP[tab]}
      </div>

      <div className="shell__nav">
        <NavBar active={tab} onChange={setTab} />
      </div>
    </div>
  );
}
