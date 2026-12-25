function SectionHeading({ index, label, title, titleId, subtitle }) {
  return (
    <header className="section-heading reveal">
      <p className="eyebrow">
        {index} <span aria-hidden="true">/</span> {label}
      </p>
      <h2 id={titleId} className="section-title">
        {title}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  );
}

export default SectionHeading;
