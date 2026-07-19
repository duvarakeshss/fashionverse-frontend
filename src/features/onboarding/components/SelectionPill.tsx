import { motion } from 'framer-motion';
import { selectionTap, staggerItemVariants } from '@/animations/variants/onboarding.variants';

interface SelectionPillProps {
  label: string;
  emoji?: string;
  isSelected: boolean;
  isDimmed?: boolean;
  onClick: () => void;
  disabled?: boolean;
}

/**
 * SelectionPill — tappable chip for single/multi-select options.
 * Warm gold border when selected, dimmed when another option is active (single-select).
 */
export function SelectionPill({
  label,
  emoji,
  isSelected,
  isDimmed = false,
  onClick,
  disabled = false,
}: SelectionPillProps) {
  return (
    <motion.button
      type="button"
      variants={staggerItemVariants}
      whileTap={!disabled ? selectionTap : undefined}
      onClick={onClick}
      disabled={disabled}
      className={`selection-pill ${isSelected ? 'selection-pill--selected' : ''} ${isDimmed ? 'selection-pill--dimmed' : ''}`}
      aria-pressed={isSelected}
      aria-label={`${label}${isSelected ? ', selected' : ''}`}
    >
      {emoji && <span className="selection-pill__emoji" aria-hidden="true">{emoji}</span>}
      {label}
    </motion.button>
  );
}
