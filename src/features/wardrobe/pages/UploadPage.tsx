import { useRef, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Plus, X, FolderOpen, RotateCcw, Check, AlertCircle, ArrowLeft, Shirt, Footprints, Watch } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useWardrobeUpload } from '../hooks/useWardrobeUpload';
import { WARDROBE_CATEGORIES, type WardrobeCategory, type UploadItem } from '@/types/clothing.types';
import { UPLOAD_CONFIG } from '@/constants/api';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import '../components/wardrobe-upload.css';

/* ═══════════════════════════════════════════════════════════════
   WARDROBE UPLOAD PAGE
   Premium multi-file upload with drag/drop, camera, progress,
   retry, and real-time previews.
   ═══════════════════════════════════════════════════════════════ */

const CATEGORY_META: Record<WardrobeCategory, { label: string; icon: React.ReactNode }> = {
  top: { label: 'Tops', icon: <Shirt size={14} /> },
  bottom: { label: 'Bottoms', icon: <Shirt size={14} /> },
  shoes: { label: 'Shoes', icon: <Footprints size={14} /> },
  accessories: { label: 'Accessories', icon: <Watch size={14} /> },
};

const ACCEPTED_MIME = Object.keys(UPLOAD_CONFIG.ACCEPTED_TYPES).join(',');

/** SVG progress ring for individual file cards. */
function ProgressRing({ percent }: { percent: number }) {
  const r = 14;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;

  return (
    <svg className="wu-card__progress-ring" viewBox="0 0 36 36">
      <circle className="wu-card__progress-track" cx="18" cy="18" r={r} />
      <circle
        className="wu-card__progress-fill"
        cx="18"
        cy="18"
        r={r}
        strokeDasharray={c}
        strokeDashoffset={offset}
      />
    </svg>
  );
}

/** Individual file card with preview, progress, and status. */
function FileCard({
  item,
  onRemove,
  onRetry,
}: {
  item: UploadItem;
  onRemove: (id: string) => void;
  onRetry: (id: string) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="wu-card"
    >
      <img
        src={item.preview}
        alt={item.file.name}
        className="wu-card__img"
        loading="lazy"
      />

      {/* Remove button */}
      {item.status !== 'uploading' && (
        <button
          className="wu-card__remove"
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.file.name}`}
        >
          <X />
        </button>
      )}

      {/* Upload progress overlay */}
      {item.status === 'uploading' && (
        <div className="wu-card__progress-overlay">
          <ProgressRing percent={item.progress} />
          <span className="wu-card__progress-text">{item.progress}%</span>
        </div>
      )}

      {/* Success badge */}
      {item.status === 'complete' && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="wu-card__badge wu-card__badge--success"
        >
          <Check size={10} /> Added
        </motion.div>
      )}

      {/* Error badge with retry */}
      {item.status === 'error' && (
        <motion.button
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="wu-card__badge wu-card__badge--error"
          onClick={() => onRetry(item.id)}
          aria-label={`Retry upload for ${item.file.name}`}
        >
          <RotateCcw size={10} /> Retry
        </motion.button>
      )}
    </motion.div>
  );
}

export default function UploadPage() {
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const {
    items,
    category,
    setCategory,
    addFiles,
    removeItem,
    retryItem,
    retryAll,
    clearCompleted,
    clearAll,
    stats,
  } = useWardrobeUpload();

  /* ─── File handling ─── */

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return;
      addFiles(Array.from(fileList));
    },
    [addFiles],
  );

  const openFilePicker = useCallback(() => {
    if (fileRef.current) {
      fileRef.current.value = '';
      fileRef.current.click();
    }
  }, []);

  const openCamera = useCallback(() => {
    if (cameraRef.current) {
      cameraRef.current.value = '';
      cameraRef.current.click();
    }
  }, []);

  /* ─── Drag & Drop ─── */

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

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
  }, []);

  /* ─── Derived state ─── */

  const hasItems = items.length > 0;
  const hasErrors = stats.error > 0;
  const allComplete = stats.total > 0 && stats.complete === stats.total;

  /* ─── Check camera support ─── */
  const hasCameraSupport =
    typeof navigator !== 'undefined' &&
    typeof navigator.mediaDevices !== 'undefined' &&
    typeof navigator.mediaDevices.getUserMedia === 'function';

  return (
    <div className="wu-page">
      {/* Hidden file inputs */}
      <input
        ref={fileRef}
        type="file"
        accept={ACCEPTED_MIME}
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
        aria-label="Select images from files"
      />
      {hasCameraSupport && (
        <input
          ref={cameraRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
          aria-label="Take a photo with camera"
        />
      )}

      {/* Header */}
      <header className="wu-page__header">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <button
            onClick={() => navigate(ROUTES.CLOSET)}
            className="mb-4 flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors"
            aria-label="Back to closet"
          >
            <ArrowLeft size={16} /> Back to closet
          </button>
          <h1 className="wu-page__title">Add to your wardrobe</h1>
          <p className="wu-page__subtitle">
            Snap photos of your clothes — lay them flat or shoot them on hangers.
            Your AI stylist learns from every piece.
          </p>
        </motion.div>
      </header>

      {/* Category selector */}
      <motion.div
        className="wu-categories"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.35 }}
      >
        {WARDROBE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`wu-category ${category === cat ? 'wu-category--active' : ''}`}
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
          >
            <span className="wu-category__emoji">{CATEGORY_META[cat].icon}</span>
            {CATEGORY_META[cat].label}
          </button>
        ))}
      </motion.div>

      {/* Upload area */}
      {!hasItems ? (
        /* ─── Empty state: Drop zone ─── */
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          <div
            className={`wu-dropzone ${isDragActive ? 'wu-dropzone--active' : ''}`}
            onClick={openFilePicker}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && openFilePicker()}
            aria-label="Drop images here or click to browse"
          >
            <Camera className="wu-dropzone__icon" />
            <p className="wu-dropzone__title">
              {isDragActive ? 'Drop your photos here' : 'Drag photos here'}
            </p>
            <p className="wu-dropzone__hint">
              JPG, PNG, or WebP — up to 10MB each
            </p>
            <div className="wu-dropzone__actions">
              <button
                className="wu-dropzone__btn"
                onClick={(e) => {
                  e.stopPropagation();
                  openFilePicker();
                }}
              >
                <FolderOpen /> Browse files
              </button>
              {hasCameraSupport && (
                <button
                  className="wu-dropzone__btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    openCamera();
                  }}
                >
                  <Camera /> Take photo
                </button>
              )}
            </div>
          </div>
        </motion.div>
      ) : (
        /* ─── File grid ─── */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {/* Grid header */}
          <div className="wu-grid-header">
            <p className="wu-grid-count">
              <span className="wu-grid-count__number">{stats.total}</span>
              {stats.total === 1 ? ' item' : ' items'}
              {stats.uploading > 0 && ` · ${stats.uploading} uploading`}
              {stats.error > 0 && ` · ${stats.error} failed`}
            </p>
            <div className="wu-grid-actions">
              {stats.complete > 0 && (
                <button className="wu-grid-action" onClick={clearCompleted}>
                  Clear done
                </button>
              )}
              {hasErrors && (
                <button className="wu-grid-action" onClick={retryAll}>
                  Retry all
                </button>
              )}
              {!stats.isUploading && (
                <button className="wu-grid-action wu-grid-action--danger" onClick={clearAll}>
                  Clear all
                </button>
              )}
            </div>
          </div>

          {/* Overall progress bar */}
          {stats.isUploading && (
            <motion.div
              className="wu-progress-bar"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="wu-progress-bar__track">
                <motion.div
                  className="wu-progress-bar__fill"
                  animate={{ width: `${stats.overallProgress}%` }}
                  transition={{ ease: 'easeOut' }}
                />
              </div>
              <div className="wu-progress-bar__label">
                <span>Uploading {stats.uploading + stats.pending} of {stats.total}...</span>
                <span>{stats.overallProgress}%</span>
              </div>
            </motion.div>
          )}

          {/* Image grid */}
          <div
            className="wu-grid"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <FileCard
                  key={item.id}
                  item={item}
                  onRemove={removeItem}
                  onRetry={retryItem}
                />
              ))}
            </AnimatePresence>

            {/* Add more card */}
            <motion.div
              layout
              className="wu-card wu-card--add"
              onClick={openFilePicker}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && openFilePicker()}
              aria-label="Add more items"
            >
              <Plus />
              <span>Add more</span>
            </motion.div>
          </div>

          {/* All complete state */}
          {allComplete && (
            <motion.div
              className="wu-success"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Check className="wu-success__icon" />
              <p className="wu-success__title">All items added</p>
              <p className="wu-success__text">
                Your AI stylist is already learning from these pieces.
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <Button
                  variant="default"
                  size="md"
                  onClick={() => navigate(ROUTES.CLOSET)}
                >
                  View closet
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => {
                    clearAll();
                  }}
                >
                  Add more
                </Button>
              </div>
            </motion.div>
          )}

          {/* Error summary */}
          {hasErrors && !stats.isUploading && !allComplete && (
            <motion.div
              className="mt-5 flex items-center gap-3 rounded-xl bg-error-muted px-4 py-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <AlertCircle size={18} className="text-error shrink-0" />
              <p className="text-sm text-foreground">
                {stats.error} {stats.error === 1 ? 'upload' : 'uploads'} failed.
                <button
                  className="ml-1 font-medium text-accent underline-offset-2 hover:underline"
                  onClick={retryAll}
                >
                  Retry all
                </button>
              </p>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}
