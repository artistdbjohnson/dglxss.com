/**
 * Printed-ledger motif for ClipIndex. Labels are real; values are
 * dotted leaders only — no figures. Hidden from assistive tech;
 * the card copy already states what the index tracks.
 */

const PLATFORMS = ["TikTok", "Instagram", "YouTube Shorts", "X"] as const;

export function ClipindexThumb({
  heads,
}: {
  heads: [string, string, string, string];
}) {
  const [platform, rate, budget, dry] = heads;

  return (
    <div className="clipindex-thumb" aria-hidden="true">
      <div className="clipindex-ledger">
        <div className="clipindex-ledger-mast">
          <span>ClipIndex</span>
          <span>daily</span>
        </div>
        <div className="clipindex-ledger-table">
          <div className="clipindex-ledger-head">
            <span className="clipindex-ledger-tick" />
            <span>{platform}</span>
            <span>{rate}</span>
            <span>{budget}</span>
            <span>{dry}</span>
          </div>
          {PLATFORMS.map((name) => (
            <div key={name} className="clipindex-ledger-row">
              <span className="clipindex-ledger-tick" />
              <span className="clipindex-ledger-platform">{name}</span>
              <span className="clipindex-ledger-leader" />
              <span className="clipindex-ledger-leader" />
              <span className="clipindex-ledger-leader" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
