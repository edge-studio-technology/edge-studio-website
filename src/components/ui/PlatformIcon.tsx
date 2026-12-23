import { CircuitBoard, Laptop, Monitor, type LucideIcon } from 'lucide-react';
import type { PlatformId } from '../../constants/landing';

const icons: Record<PlatformId, LucideIcon> = {
  pi: CircuitBoard,
  mac: Laptop,
  windows: Monitor,
};

export function PlatformIcon({
  platform,
  size = 24,
  className,
}: {
  platform: PlatformId;
  size?: number;
  className?: string;
}) {
  const Icon = icons[platform];
  return (
    <Icon
      size={size}
      strokeWidth={1.5}
      aria-hidden="true"
      className={className}
    />
  );
}
