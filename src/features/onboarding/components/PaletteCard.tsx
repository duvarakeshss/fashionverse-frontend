import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { selectionTap, staggerItemVariants } from '@/animations/variants/onboarding.variants';
import type { PaletteOption } from '../types/onboarding.types';

interface PaletteCardProps {
  palette: PaletteOption;
  isSelected: boolean;
  onClick: () => void;
}

/**
 * PaletteCard — color mood card with 3-swatch bar.
 * Desaturated when unselected, vivid when selected.
 */
export function PaletteCard({ palette, isSelected, onClick }: PaletteCardProps) {
  return (
    <motion.button
      type="button"
      variants={staggerItemVariants}
      whileTap={selectionTap}
      onClick={onClick}
      className={`palette-card ${isSelected ? 'palette-card--selected' : ''}`}
      aria-pressed={isSelected}
      aria-label={`${palette.name} palette${isSelected ? ', selected' : ''}`}
    >
      <div className="palette-card__swatches">
        {palette.colors.map((color, i) => (
          <div
            key={i}
            className="palette-card__swatch"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      <div className="palette-card__label">
        <span>{palette.name}</span>
        {isSelected && <Check className="palette-card__check" />}
      </div>
    </motion.button>
  );
}
