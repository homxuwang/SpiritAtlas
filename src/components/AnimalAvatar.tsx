import { useMemo } from 'react';
import { getAnimalDataUri } from '../assets/animals';

interface AnimalAvatarProps {
  illustrationId: string;
  alt: string;
  size?: number;
  floating?: boolean;
}

export function AnimalAvatar({
  illustrationId,
  alt,
  size = 160,
  floating = false,
}: AnimalAvatarProps) {
  const src = useMemo(() => getAnimalDataUri(illustrationId), [illustrationId]);

  return (
    <div
      className={`animal-avatar${floating ? ' floating' : ''}`}
      style={{ width: size, height: size }}
    >
      <img src={src} alt={alt} width={size} height={size} draggable={false} />
    </div>
  );
}
