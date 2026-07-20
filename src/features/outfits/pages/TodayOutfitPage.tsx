import { memo } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Sun,
  Snowflake,
  Leaf,
  CloudRain,
  Calendar,
  CircleDashed,
  AlertCircle,
  Shirt,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { useDailyOutfit } from '@/features/dashboard/hooks/useDashboard';
import type { DailyOutfitResponse, OutfitItemDetail } from '@/features/dashboard/types/dashboard.types';
import { Button } from '@/components/ui/Button';
import { API_CONFIG } from '@/constants/api';
import { ROUTES } from '@/constants/routes';
import '../components/outfits.css';

/* ═══════════════════════════════════════════════════════════════
   TODAY'S OUTFIT PAGE
   Displays the daily outfit recommendation from the backend.
   Reuses the useDailyOutfit hook from the dashboard module.
   ═══════════════════════════════════════════════════════════════ */

const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
} as const;

const FADE_UP = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
} as const;

const CATEGORY_LABELS: Record<string, string> = {
  top: 'Top',
  bottom: 'Bottom',
  shoes: 'Shoes',
  accessories: 'Accessories',
};

/** Build the full image URL from a backend-relative path. */
function imageUrl(path: string): string {
  const base = API_CONFIG.BASE_URL.replace('/api/v1', '');
  if (path.startsWith('http')) return path;
  // Backend mounts static files at /uploads/ but stores paths without it
  const normalized = path.startsWith('/uploads/') || path.startsWith('uploads/')
    ? path
    : `uploads/${path}`;
  return `${base}/${normalized.replace(/^\//, '')}`;
}

/** Season icon mapped from backend season string. */
function SeasonIcon({ season, size = 14 }: { season: string; size?: number }) {
  const s = season.toLowerCase();
  if (s === 'summer') return <Sun size={size} />;
  if (s === 'winter') return <Snowflake size={size} />;
  if (s === 'spring') return <Leaf size={size} />;
  return <CloudRain size={size} />;
}

/* ─────────────────────────────────────────────
   SKELETON
   ───────────────────────────────────────────── */

function OutfitSkeleton() {
  return (
    <div className="outfit-page">
      <div>
        <div className="outfit-skeleton outfit-skeleton--title" />
        <div className="outfit-skeleton outfit-skeleton--meta" />
      </div>
      <div className="outfit-grid">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="outfit-skeleton outfit-skeleton--piece"
            style={{ aspectRatio: i <= 2 ? '3/4' : '1/1' }}
          />
        ))}
      </div>
      <div className="outfit-skeleton outfit-skeleton--info" />
    </div>
  );
}

/* ─────────────────────────────────────────────
   OUTFIT PIECE CARD
   ───────────────────────────────────────────── */

const OutfitPiece = memo(function OutfitPiece({
  category,
  item,
  variant = 'primary',
}: {
  category: string;
  item: OutfitItemDetail | null;
  variant?: 'primary' | 'secondary';
}) {
  if (!item) {
    return (
      <motion.div
        className={`outfit-piece outfit-piece--missing outfit-piece--${variant}`}
        variants={FADE_UP}
      >
        <CircleDashed />
        <span>{CATEGORY_LABELS[category] ?? category}</span>
        <small>Not in wardrobe yet</small>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`outfit-piece outfit-piece--${variant}`}
      variants={FADE_UP}
    >
      <img
        src={item.image_url || imageUrl(item.image_path)}
        alt={CATEGORY_LABELS[category] ?? category}
        className="outfit-piece__img"
        loading="lazy"
      />
      <div className="outfit-piece__label">
        <span className="outfit-piece__category">
          {CATEGORY_LABELS[category] ?? category}
        </span>
        {item.brand && (
          <span className="outfit-piece__brand">{item.brand}</span>
        )}
      </div>
    </motion.div>
  );
});

/* ─────────────────────────────────────────────
   OUTFIT CONTENT
   ───────────────────────────────────────────── */

const OutfitContent = memo(function OutfitContent({
  outfit,
}: {
  outfit: DailyOutfitResponse;
}) {
  const navigate = useNavigate();

  const hasMissing = outfit.missing_categories.length > 0;
  const hasAnyPiece = outfit.top || outfit.bottom || outfit.shoes || outfit.accessories;

  return (
    <>
      {/* Outfit Grid */}
      <motion.div className="outfit-grid" variants={STAGGER} initial="hidden" animate="visible">
        <OutfitPiece category="top" item={outfit.top} variant="primary" />
        <OutfitPiece category="bottom" item={outfit.bottom} variant="primary" />
        <OutfitPiece category="shoes" item={outfit.shoes} variant="secondary" />
        <OutfitPiece category="accessories" item={outfit.accessories} variant="secondary" />
      </motion.div>

      {/* Missing categories banner */}
      {hasMissing && (
        <motion.div
          className="outfit-missing-banner"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.35 }}
        >
          <Plus />
          <span className="outfit-missing-banner__text">
            Add {outfit.missing_categories.map((c) => CATEGORY_LABELS[c] ?? c).join(', ').toLowerCase()} to complete your look.
          </span>
          <button
            className="outfit-missing-banner__link"
            onClick={() => navigate(ROUTES.CLOSET_UPLOAD)}
          >
            Upload
          </button>
        </motion.div>
      )}

      {/* Info card */}
      <motion.div
        className="outfit-info"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.4 }}
      >
        <div className="outfit-info__row">
          <div className="outfit-info__icon">
            <SeasonIcon season={outfit.season} size={16} />
          </div>
          <div>
            <p className="outfit-info__label">Season</p>
            <p className="outfit-info__value">{outfit.season}</p>
          </div>
        </div>
        <div className="outfit-info__row">
          <div className="outfit-info__icon">
            <Calendar size={16} />
          </div>
          <div>
            <p className="outfit-info__label">Date</p>
            <p className="outfit-info__value">
              {new Intl.DateTimeFormat('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              }).format(new Date(outfit.date))}
            </p>
          </div>
        </div>
        {hasAnyPiece && (
          <div className="outfit-info__row">
            <div className="outfit-info__icon">
              <Shirt size={16} />
            </div>
            <div>
              <p className="outfit-info__label">Pieces</p>
              <p className="outfit-info__value">
                {[outfit.top, outfit.bottom, outfit.shoes, outfit.accessories].filter(Boolean).length} of 4 categories filled
              </p>
            </div>
          </div>
        )}
      </motion.div>

      {/* Notes from any piece */}
      {[outfit.top, outfit.bottom, outfit.shoes, outfit.accessories]
        .filter((p): p is OutfitItemDetail => p !== null && p.notes !== null && p.notes.trim() !== '')
        .length > 0 && (
        <motion.div
          className="outfit-info"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.35 }}
        >
          {[outfit.top, outfit.bottom, outfit.shoes, outfit.accessories]
            .filter((p): p is OutfitItemDetail => p !== null && p.notes !== null && p.notes.trim() !== '')
            .map((piece) => (
              <div key={piece.id} className="outfit-info__row">
                <div className="outfit-info__icon">
                  <Shirt size={16} />
                </div>
                <div>
                  <p className="outfit-info__label">{CATEGORY_LABELS[piece.category] ?? piece.category} note</p>
                  <p className="outfit-info__value">{piece.notes}</p>
                </div>
              </div>
            ))}
        </motion.div>
      )}
    </>
  );
});

/* ─────────────────────────────────────────────
   PAGE
   ───────────────────────────────────────────── */

export default function TodayOutfitPage() {
  const navigate = useNavigate();
  const { data: outfit, isLoading, isError, error, refetch } = useDailyOutfit();

  // Loading
  if (isLoading) {
    return <OutfitSkeleton />;
  }

  // Error
  if (isError) {
    const message =
      error instanceof Error ? error.message : 'Something went wrong loading your outfit.';

    return (
      <div className="outfit-page">
        <Header />
        <motion.div
          className="outfit-error"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          role="alert"
        >
          <AlertCircle />
          <p className="outfit-error__title">Couldn't load your outfit</p>
          <p className="outfit-error__text">{message}</p>
          <Button variant="outline" size="sm" onClick={() => refetch()} className="mt-2 gap-2">
            <RefreshCw size={14} />
            Try again
          </Button>
        </motion.div>
      </div>
    );
  }

  // Empty — outfit returned but no pieces at all
  const hasAnyPiece = outfit && (outfit.top || outfit.bottom || outfit.shoes || outfit.accessories);

  if (!outfit || !hasAnyPiece) {
    return (
      <div className="outfit-page">
        <Header />
        <motion.div
          className="outfit-empty"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Shirt />
          <p className="outfit-empty__title">No outfit yet</p>
          <p className="outfit-empty__text">
            Upload items to your wardrobe and your AI stylist will create your first look.
          </p>
          <Button
            variant="default"
            size="sm"
            onClick={() => navigate(ROUTES.CLOSET_UPLOAD)}
            className="mt-2"
          >
            Upload items
          </Button>
        </motion.div>
      </div>
    );
  }

  // Success
  return (
    <div className="outfit-page">
      <Header season={outfit.season} date={outfit.date} />
      <OutfitContent outfit={outfit} />
    </div>
  );
}

/* ─────────────────────────────────────────────
   HEADER (shared across states)
   ───────────────────────────────────────────── */

function Header({ season, date }: { season?: string; date?: string }) {
  const navigate = useNavigate();

  return (
    <motion.div
      className="outfit-header"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <button
        className="outfit-header__back"
        onClick={() => navigate(ROUTES.DASHBOARD)}
        aria-label="Back to dashboard"
      >
        <ArrowLeft size={16} /> Dashboard
      </button>
      <h1 className="outfit-header__title">Today's Look</h1>
      {season && date && (
        <div className="outfit-header__meta">
          <SeasonIcon season={season} />
          <span>{season}</span>
          <span className="outfit-header__dot" />
          <span>
            {new Intl.DateTimeFormat('en-US', {
              month: 'short',
              day: 'numeric',
            }).format(new Date(date))}
          </span>
        </div>
      )}
    </motion.div>
  );
}
