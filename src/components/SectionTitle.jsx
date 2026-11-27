import './SectionTitle.css';

export default function SectionTitle({ 
  title, 
  subtitle, 
  alignment = 'center',
  className = '',
  showDivider = true 
}) {
  const alignmentClass = `text-${alignment}`;

  return (
    <div className={`section-title ${alignmentClass} ${className}`} role="heading" aria-level="2">
      <h2>{title}</h2>
      {showDivider && <span className="section-divider" aria-hidden="true" />}
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}