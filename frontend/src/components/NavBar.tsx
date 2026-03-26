import React from 'react';
import {
  Activity,
  CalendarDays,
  BookOpen,
  Dumbbell,
  Wallet,
  MessageCircle,
} from 'lucide-react';

export type TabId = 'checkin' | 'agenda' | 'estudo' | 'fisico' | 'financas' | 'chat';

const TABS: { id: TabId; label: string; Icon: React.ElementType }[] = [
  { id: 'checkin',  label: 'Check-in',  Icon: Activity },
  { id: 'agenda',   label: 'Agenda',    Icon: CalendarDays },
  { id: 'estudo',   label: 'Estudo',    Icon: BookOpen },
  { id: 'fisico',   label: 'Físico',    Icon: Dumbbell },
  { id: 'financas', label: 'Finanças',  Icon: Wallet },
  { id: 'chat',     label: 'Chat',      Icon: MessageCircle },
];

interface NavBarProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

export default function NavBar({ active, onChange }: NavBarProps) {
  return (
    <nav className="navbar">
      {TABS.map(({ id, label, Icon }) => (
        <button
          key={id}
          className={`navbar__item${active === id ? ' active' : ''}`}
          onClick={() => onChange(id)}
          aria-label={label}
        >
          <span className="navbar__icon">
            <Icon size={18} strokeWidth={active === id ? 2.2 : 1.8} />
          </span>
          <span className="navbar__label">{label}</span>
        </button>
      ))}
    </nav>
  );
}
