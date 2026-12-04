import type { Rarity } from '../engine/types';

interface RarityBadgeProps {
  rarity: Rarity;
}

export function RarityBadge({ rarity }: RarityBadgeProps) {
  return <span className={`rarity-badge rarity-${rarity}`}>{rarity}</span>;
}
