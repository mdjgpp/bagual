
interface HeaderProps {
  streak: number;
}

export default function Header({ streak }: HeaderProps) {
  const now = new Date();
  const dateStr = now.toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });

  return (
    <header className="header">
      <div className="header__logo">
        <div className="header__dot" />
        <span className="header__title">
          B<span>.</span>A<span>.</span>G<span>.</span>U<span>.</span>A<span>.</span>L
        </span>
      </div>
      <div className="header__right">
        <span className="header__date">{dateStr}</span>
        {streak > 0 && (
          <div className="header__streak">
            🔥 {streak}
          </div>
        )}
      </div>
    </header>
  );
}
