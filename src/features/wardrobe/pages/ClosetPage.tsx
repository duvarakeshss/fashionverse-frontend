import { useState, memo } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Shirt,
  Footprints,
  Watch,
  AlertCircle,
  LayoutGrid,
} from 'lucide-react';
import { useClosetItems } from '../hooks/useClosetItems';
import { Button, MotionButton } from '@/components/ui/Button';
import { API_CONFIG } from '@/constants/api';
import { ROUTES } from '@/constants/routes';
import type { WardrobeItem, WardrobeCategory } from '@/types/clothing.types';
import '../components/closet.css';

/* ═══════════════════════════════════════════════════════════════
   CLOSET PAGE
   Central wardrobe management — displays uploaded items.
   ═══════════════════════════════════════════════════════════════ */

const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } },
} as const;

const FADE_UP = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const } },
} as const;

type FilterKey = WardrobeCategory | 'all';

interface CategoryPill {
  key: FilterKey;
  label: string;
  icon: React.ReactNode;
}

const CATEGORY_PILLS: CategoryPill[] = [
  { key: 'all', label: 'All', icon: <LayoutGrid size={14} /> },
  { key: 'top', label: 'Tops', icon: <Shirt size={14} /> },
  { key: 'bottom', label: 'Bottoms', icon: <Shirt size={14} /> },
  { key: 'shoes', label: 'Shoes', icon: <Footprints size={14} /> },
  { key: 'accessories', label: 'Accessories', icon: <Watch size={14} /> },
];

/** Resolve the best available image src for a wardrobe item.
 * Prefers `image_url` (full public URL set by backend) with fallback
 * to reconstructing from `image_path` for items cached before this change. */
function resolveImageSrc(item: WardrobeItem): string {
  if (item.image_url) return item.image_url;
  // Legacy fallback: reconstruct from relative path
  const base = API_CONFIG.BASE_URL.replace('/api/v1', '');
  const path = item.image_path;
  if (path.startsWith('http')) return path;
  const normalized =
    path.startsWith('/uploads/') || path.startsWith('uploads/')
      ? path
      : `uploads/${path}`;
  return `${base}/${normalized.replace(/^\//, '')}`;
}

/** Format date to short readable string. */
function formatDate(dateStr: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
    }).format(new Date(dateStr));
  } catch {
    return '';
  }
}

/* ─────────────────────────────────────────────
   SKELETON
   ───────────────────────────────────────────── */

function ClosetSkeleton() {
  return (
    <div className="closet">
      <div className="closet-skeleton closet-skeleton--stats" />
      <div className="closet-grid">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="closet-skeleton closet-skeleton--card" />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ITEM CARD
   ───────────────────────────────────────────── */

const ItemCard = memo(function ItemCard({ item }: { item: WardrobeItem }) {
  const categoryLabels: Record<string, string> = {
    top: 'Top',
    bottom: 'Bottom',
    shoes: 'Shoes',
    accessories: 'Accessory',
  };

  return (
    <motion.div className="closet-card" variants={FADE_UP} layout>
      <div className="closet-card__image-wrap">
        <img
          src={resolveImageSrc(item)}
          alt={categoryLabels[item.category] ?? item.category}
          className="closet-card__img"
          loading="lazy"
        />
      </div>
      <div className="closet-card__info">
        <span className="closet-card__category">
          {categoryLabels[item.category] ?? item.category}
        </span>
        {item.brand && <span className="closet-card__brand">{item.brand}</span>}
        {item.created_at && (
          <span className="closet-card__date">{formatDate(item.created_at)}</span>
        )}
      </div>
    </motion.div>
  );
});

/* ─────────────────────────────────────────────
   STATS BAR
   ───────────────────────────────────────────── */

const StatsBar = memo(function StatsBar({
  counts,
}: {
  counts: Record<string, number>;
}) {
  const categories = [
    { key: 'top', label: 'Tops' },
    { key: 'bottom', label: 'Bottoms' },
    { key: 'shoes', label: 'Shoes' },
    { key: 'accessories', label: 'Accessories' },
  ];

  return (
    <motion.div className="closet-stats" variants={FADE_UP}>
      <div className="closet-stat">
        <span className="closet-stat__number">{counts.all ?? 0}</span>
        <span className="closet-stat__label">Total</span>
      </div>
      {categories.map((cat) => (
        <div key={cat.key} className="closet-stat">
          <span className="closet-stat__number">{counts[cat.key] ?? 0}</span>
          <span className="closet-stat__label">{cat.label}</span>
        </div>
      ))}
    </motion.div>
  );
});

/* ─────────────────────────────────────────────
   MAIN PAGE
   ───────────────────────────────────────────── */

export default function ClosetPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterKey>('all');
  const { items, allItems, categoryCounts, isLoading, isError, error, refetch } =
    useClosetItems(filter);

  // Loading
  if (isLoading && allItems.length === 0) {
    return <ClosetSkeleton />;
  }

  return (
    <motion.div
      className="closet"
      variants={STAGGER}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div className="closet-header" variants={FADE_UP}>
        <div className="closet-header__left">
          <h1>My Wardrobe</h1>
          <p className="closet-header__subtitle">
            {allItems.length === 0
              ? 'Start building your collection'
              : `${allItems.length} ${allItems.length === 1 ? 'piece' : 'pieces'} in your closet`}
          </p>
        </div>
        <MotionButton
          variant="default"
          size="sm"
          onClick={() => navigate(ROUTES.CLOSET_UPLOAD)}
          className="gap-2"
          aria-label="Add clothes to wardrobe"
        >
          <Plus size={16} />
          Add Clothes
        </MotionButton>
      </motion.div>

      {/* Error banner */}
      {isError && (
        <div className="closet-error" role="alert">
          <AlertCircle />
          <span className="closet-error__text">
            {error instanceof Error
              ? error.message
              : 'Couldn\u2019t sync your wardrobe.'}
          </span>
          <button className="closet-error__retry" onClick={() => refetch()}>
            Retry
          </button>
        </div>
      )}

      {/* Stats bar */}
      {allItems.length > 0 && <StatsBar counts={categoryCounts} />}

      {/* Category filter */}
      {allItems.length > 0 && (
        <motion.div className="closet-filters" variants={FADE_UP}>
          {CATEGORY_PILLS.map((pill) => (
            <button
              key={pill.key}
              className={`closet-pill ${filter === pill.key ? 'closet-pill--active' : ''}`}
              onClick={() => setFilter(pill.key)}
              aria-pressed={filter === pill.key}
            >
              {pill.icon}
              {pill.label}
              {(categoryCounts[pill.key] ?? 0) > 0 && (
                <span className="closet-pill__count">
                  {categoryCounts[pill.key]}
                </span>
              )}
            </button>
          ))}
        </motion.div>
      )}

      {/* Content */}
      {allItems.length === 0 ? (
        /* Empty state */
        <motion.div className="closet-empty" variants={FADE_UP}>
          <Shirt />
          <p className="closet-empty__title">Your wardrobe is empty</p>
          <p className="closet-empty__text">
            Upload photos of your clothes and your AI stylist will organize and style them for you.
          </p>
          <Button
            variant="default"
            size="md"
            onClick={() => navigate(ROUTES.CLOSET_UPLOAD)}
            className="mt-2 gap-2"
          >
            <Plus size={16} />
            Add Your First Piece
          </Button>
        </motion.div>
      ) : items.length === 0 ? (
        /* Filtered empty */
        <motion.div className="closet-empty" variants={FADE_UP}>
          <Shirt />
          <p className="closet-empty__title">No items in this category</p>
          <p className="closet-empty__text">
            Upload some {filter !== 'all' ? filter + 's' : 'items'} to see them here.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setFilter('all')}
            className="mt-2"
          >
            Show all
          </Button>
        </motion.div>
      ) : (
        /* Item grid */
        <motion.div className="closet-grid" variants={STAGGER}>
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </motion.div>
  );
}
