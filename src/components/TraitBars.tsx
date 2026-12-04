import type { NormalizedDimensionScore } from '../engine/types';

interface TraitBarsProps {
  scores: NormalizedDimensionScore[];
  accentColor: string;
}

export function TraitBars({ scores, accentColor }: TraitBarsProps) {
  return (
    <div className="trait-grid">
      {scores.map((item) => (
        <div key={item.dimension.id} className="trait-item">
          <div className="trait-item-header">
            <span className="trait-name">{item.dimension.name}</span>
            <span className="trait-dominant" style={{ color: accentColor }}>
              {item.dominantLabel}
            </span>
          </div>
          <div className="trait-track">
            <div
              className="trait-fill"
              style={{
                width: `${item.percent}%`,
                backgroundColor: accentColor,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
