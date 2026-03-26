
interface OrbProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  onClick?: () => void;
}

export default function Orb({ size = 'md', label, onClick }: OrbProps) {
  const sizeMap = { sm: 64, md: 130, lg: 170 };
  const px = sizeMap[size];

  return (
    <div className="orb-container" style={{ paddingTop: size === 'sm' ? 8 : 36, paddingBottom: size === 'sm' ? 8 : 28 }}>
      {size !== 'sm' && (
        <>
          <div className="orb-ring" />
          <div className="orb-ring" />
          <div className="orb-ring" />
        </>
      )}
      <div
        className="orb"
        style={{ width: px, height: px, marginTop: size === 'sm' ? 0 : 100 }}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
      >
        <div className="orb__halo" />
        <div className="orb__core" />
        <div className="orb__shine" />
      </div>
      {label && <p className="orb-label">{label}</p>}
    </div>
  );
}
