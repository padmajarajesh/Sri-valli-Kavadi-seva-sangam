import { TA } from '../../data/tamilCalendarText.js';

/**
 * Loading / not-connected / error message for one calendar section.
 * Renders nothing once the data is ready.
 */
export default function CalendarStatus({ resource, notConnectedText = TA.notConnected }) {
  if (resource.status === 'loading') {
    return (
      <p className="cal-status cal-status--loading" role="status">
        <span className="cal-status__spinner" aria-hidden="true" />
        {TA.loading}
      </p>
    );
  }
  if (resource.status === 'unconfigured') {
    return (
      <p className="cal-status cal-status--notice" role="status">
        {notConnectedText}
      </p>
    );
  }
  if (resource.status === 'error') {
    return (
      <div className="cal-status cal-status--error" role="alert">
        <p>{TA.error}</p>
        <button type="button" className="cal-btn cal-btn--small" onClick={resource.retry}>
          {TA.retry}
        </button>
      </div>
    );
  }
  return null;
}

/** "தகவல் மூலம்: …" line under a section, when the source names itself. */
export function SourceNote({ source }) {
  if (!source?.name && !source?.attribution) return null;
  return (
    <p className="cal-source">
      {TA.sourceLabel}: {[source.name, source.attribution].filter(Boolean).join(' · ')}
    </p>
  );
}
