import { useRef, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Plus, X } from 'lucide-react';
import { thumbnailEntryVariants } from '@/animations/variants/onboarding.variants';
import type { WardrobeUploadItem } from '../types/onboarding.types';

interface UploadZoneProps {
  items: WardrobeUploadItem[];
  onFilesSelected: (files: File[]) => void;
  onRemove: (id: string) => void;
}

const ENCOURAGEMENT = [
  { threshold: 5, text: "That's a great start. Your AI is already forming opinions." },
  { threshold: 10, text: "Now we're talking. Your stylist is seeing patterns." },
  { threshold: 15, text: 'Impressive. This is going to be a very smart wardrobe.' },
];

/**
 * UploadZone — dashed-border empty state transforming into a photo grid.
 * Camera icon (not cloud — personal, not corporate).
 */
export function UploadZone({ items, onFilesSelected, onRemove }: UploadZoneProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const handleClick = useCallback(() => fileRef.current?.click(), []);

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return;
      const files = Array.from(fileList).filter((f) =>
        ['image/jpeg', 'image/png', 'image/webp'].includes(f.type),
      );
      if (files.length > 0) onFilesSelected(files);
    },
    [onFilesSelected],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragActive(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(true);
  }, []);

  const handleDragLeave = useCallback(() => setIsDragActive(false), []);

  const encouragement = ENCOURAGEMENT.filter((e) => items.length >= e.threshold).pop();

  const isEmpty = items.length === 0;

  return (
    <div>
      <input
        ref={fileRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
        aria-label="Add clothing items from your camera or photo library"
      />

      {isEmpty ? (
        /* ─── Empty state ─── */
        <div
          className={`upload-zone ${isDragActive ? 'upload-zone--active' : ''}`}
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleClick()}
          aria-label="Tap to add your first clothing piece"
        >
          <Camera className="upload-zone__icon" />
          <p className="upload-zone__title">Tap to add your first piece</p>
          <p className="upload-zone__hint">
            Photos of individual items work best — lay them flat or snap them on hangers.
          </p>
        </div>
      ) : (
        /* ─── Photo grid ─── */
        <div>
          <p className="upload-counter">
            <span className="upload-counter__number">{items.length}</span>
            {items.length === 1 ? ' piece' : ' pieces'} added
            <span style={{ opacity: 0.5 }}> — each piece is learning material for your AI.</span>
          </p>

          <div className="upload-grid">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  variants={thumbnailEntryVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.8 }}
                  layout
                  className="upload-grid__item"
                >
                  <img
                    src={item.previewUrl}
                    alt={`Wardrobe item ${item.id}`}
                    className="upload-grid__img"
                  />
                  {item.status === 'uploading' && <div className="upload-grid__shimmer" />}
                  <button
                    className="upload-grid__remove"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove item ${item.id}`}
                  >
                    <X size={12} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Add more button */}
            <button
              className="upload-grid__add"
              onClick={handleClick}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              aria-label="Add more clothing items"
            >
              <Plus size={18} />
              <span>Add more</span>
            </button>
          </div>

          {/* Encouragement */}
          <AnimatePresence mode="wait">
            {encouragement && (
              <motion.p
                key={encouragement.threshold}
                className="upload-encouragement"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
              >
                {encouragement.text}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
