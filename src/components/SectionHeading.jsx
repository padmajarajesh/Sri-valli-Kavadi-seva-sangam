import './SectionHeading.css';

/** Kicker + title + gold divider used at the top of every section. */
export default function SectionHeading({ kicker, title, id, align = 'center', as: Tag = 'h2', light = false }) {
  return (
    <div className={`section-heading section-heading--${align}${light ? ' section-heading--light' : ''}`}>
      {kicker && <p className="section-heading__kicker">{kicker}</p>}
      <Tag id={id} className="section-heading__title">
        {title}
      </Tag>
      <span className="section-heading__divider" aria-hidden="true">
        <span />
        <i />
        <span />
      </span>
    </div>
  );
}
