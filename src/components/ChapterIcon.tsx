import {
  CloudLightning,
  Compass,
  Droplets,
  Factory,
  Gem,
  Layers,
  Mountain,
  PawPrint,
  TrainFront,
  Trees,
  Wheat,
  Zap,
} from 'lucide-react';
import type { Chapter } from '../types';

interface ChapterIconProps {
  name: Chapter['iconName'];
  className?: string;
}

export function ChapterIcon({ name, className = 'h-5 w-5' }: ChapterIconProps) {
  switch (name) {
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'mountain':
      return <Mountain className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'trees':
      return <Trees className={className} aria-hidden="true" />;
    case 'paw':
      return <PawPrint className={className} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={className} aria-hidden="true" />;
    case 'gem':
      return <Gem className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'wheat':
      return <Wheat className={className} aria-hidden="true" />;
    case 'factory':
      return <Factory className={className} aria-hidden="true" />;
    case 'train':
      return <TrainFront className={className} aria-hidden="true" />;
    case 'cloud-lightning':
      return <CloudLightning className={className} aria-hidden="true" />;
  }
}
