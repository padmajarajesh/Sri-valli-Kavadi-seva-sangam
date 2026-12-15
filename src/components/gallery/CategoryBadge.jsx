import { Landmark } from 'lucide-react';
import velIcon from '@/assets/icons/vel-icon.png';
import './CategoryBadge.css';

export const CATEGORY_LABELS = { temple: 'Temple', murugan: 'Lord Murugan' };

/** Gold "Temple" or violet "Lord Murugan" label shown on every photo. */
export default function CategoryBadge({ category, compact = false }) {
  return (
    <span className={`category-badge category-badge--${category}${compact ? ' category-badge--compact' : ''}`}>
      {category === 'murugan' ? (
        <img src={velIcon} alt="" width="14" height="14" />
      ) : (
        <Landmark size={13} strokeWidth={2} aria-hidden="true" />
      )}
      <span className={compact ? 'visually-hidden' : undefined}>{CATEGORY_LABELS[category]}</span>
    </span>
  );
}
