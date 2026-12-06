/**
 * Decorative, static ClipIndex motif. No figures, axes, or labels
 * that could be read as data. Hidden from assistive tech.
 */
export function ClipindexThumb() {
  return (
    <div className="clipindex-thumb" aria-hidden="true">
      <div className="clipindex-thumb-sidebar">
        <span className="clipindex-thumb-row" />
        <span className="clipindex-thumb-row is-short" />
        <span className="clipindex-thumb-row is-mid" />
        <span className="clipindex-thumb-row is-short" />
      </div>
      <div className="clipindex-thumb-main">
        <div className="clipindex-thumb-tides">
          <span className="clipindex-thumb-bar is-a" />
          <span className="clipindex-thumb-bar is-b" />
          <span className="clipindex-thumb-bar is-c" />
        </div>
        <div className="clipindex-thumb-dots">
          {Array.from({ length: 4 }, (_, col) => (
            <span key={col} className="clipindex-thumb-col">
              {Array.from({ length: 3 + ((col * 2) % 3) }, (_, row) => (
                <i key={row} />
              ))}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
