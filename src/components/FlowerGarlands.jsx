import garlandLeft from '../assets/images/garland/garland-left.png';
import garlandRight from '../assets/images/garland/garland-right.png';
import './FlowerGarlands.css';

/**
 * Two hanging rose, jasmine and lotus garlands that swing gently at the left and
 * right edges, hanging from the very top of the wrapped area (the header).
 *
 * While enabled it sets the CSS variable --garland-gutter on the wrapper:
 * the space each side that content should keep clear of the garlands.
 * Components opt in with e.g. padding-inline: max(var(--container-pad), var(--garland-gutter, 0px)).
 *
 *   <FlowerGarlands enabled={isHome}>
 *     <Header />
 *     ...page...
 *   </FlowerGarlands>
 */
export default function FlowerGarlands({ children, enabled = true }) {
  return (
    <div className={`garlands${enabled ? ' garlands--on' : ''}`}>
      {enabled && (
        <div className="garlands__layer" aria-hidden="true">
          <div className="garlands__garland garlands__garland--left">
            <img src={garlandLeft} alt="" width="155" height="900" decoding="async" draggable="false" />
          </div>
          <div className="garlands__garland garlands__garland--right">
            <img src={garlandRight} alt="" width="146" height="900" decoding="async" draggable="false" />
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
