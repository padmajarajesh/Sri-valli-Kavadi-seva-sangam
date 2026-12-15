import { ImageIcon } from 'lucide-react';
import './ImagePlaceholder.css';

/**
 * Clearly marked stand-in for a photo the Sangam has not supplied yet.
 * Replace with a real <img> once the image is available.
 */
export default function ImagePlaceholder({ label, icon: Icon = ImageIcon, ratio = '4 / 3', className = '' }) {
  return (
    <div
      className={`image-placeholder ${className}`}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={`${label}: photo to be added`}
    >
      <Icon className="image-placeholder__icon" size={34} strokeWidth={1.4} aria-hidden="true" />
      <span className="image-placeholder__label">{label}</span>
      <span className="image-placeholder__note">Photo to be added</span>
    </div>
  );
}
