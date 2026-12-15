import { useEffect, useRef, useState } from 'react';
import './Reveal.css';

/**
 * Fades and lifts its content into view the first time it scrolls on screen.
 * Content is shown immediately when the browser lacks IntersectionObserver
 * or the visitor prefers reduced motion (handled in Reveal.css).
 */
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (visible || !ref.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <Tag ref={ref} className={`reveal${visible ? ' is-visible' : ''} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
