import React from 'react';
import {
  BarChart3,
  Box,
  Compass,
  DraftingCompass,
  GitCompareArrows,
  ListOrdered,
  Sigma,
  Triangle,
} from 'lucide-react';

interface UnitIconProps {
  name: string;
  className?: string;
}

export const UnitIcon: React.FC<UnitIconProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'GitCompareArrows':
      return <GitCompareArrows className={className} />;
    case 'ListOrdered':
      return <ListOrdered className={className} />;
    case 'Sigma':
      return <Sigma className={className} />;
    case 'Triangle':
      return <Triangle className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    case 'DraftingCompass':
      return <DraftingCompass className={className} />;
    case 'Box':
      return <Box className={className} />;
    case 'BarChart3':
      return <BarChart3 className={className} />;
    default:
      return <Sigma className={className} />;
  }
};
