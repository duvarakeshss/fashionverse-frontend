import { useMemo, memo } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import {
  LogOut,
  Plus,
  Shirt,
  Sparkles,
  ShoppingBag,
  UserCircle,
  AlertCircle,
  Clock,
  Sun,
  Snowflake,
  Leaf,
  CloudRain,
  CircleDashed,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '@/contexts/auth.context';
import { Button } from '@/components/ui/Button';
import { useUserProfile, useDailyOutfit } from '../hooks/useDashboard';
import { ROUTES } from '@/constants/routes';
import { API_CONFIG } from '@/constants/api';
import type { DailyOutfitResponse, OutfitItemDetail } from '../types/dashboard.types';
import '../components/dashboard.css';

/* ═══════════════════════════════════════════════════════════════
   DASHBOARD PAGE
   Premium luxury dashboard with live backend data.
   ═══════════════════════════════════════════════════════════════ */

const STAGGER_CHILDREN = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const FADE_UP = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const } },
} as const;

/** Format today's date as a readable string. */
function formatDate(): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date());
}

/** Get season icon component. */
function SeasonIcon({ season }: { season: string }) {
  const s = season.toLowerCase();
  if (s === 'summer') return <Sun size={14} />;
  if (s === 'winter') return <Snowflake size={14} />;
  if (s === 'spring') return <Leaf size={14} />;
  return <CloudRain size={14} />;
}

/** Build the full image URL from a backend path. */
function imageUrl(path: string): string {
  const base = API_CONFIG.BASE_URL.replace('/api/v1', '');
  // Backend stores paths like 'wardrobe/3/top/...' but serves at /uploads/
  if (path.startsWith('http')) return path;
  const normalized = path.startsWith('/uploads/') || path.startsWith('uploads/')
    ? path
    : `uploads/${path}`;
  return `${base}/${normalized.replace(/^\//, '')}`;
}

/* ─────────────────────────────────────────────
   SKELETON LOADERS
   ───────────────────────────────────────────── */

function WelcomeSkeleton() {
  return (
    <div className="dash-welcome">
      <div className="dash-welcome__left">
        <div className="dash-skeleton dash-skeleton--avatar" />
        <div>
          <div className="dash-skeleton dash-skeleton--title mb-2" />
          <div className="dash-skeleton dash-skeleton--text" />
        </div>
      </div>
    </div>
  );
}

function OutfitSkeleton() {
  return <div className="dash-skeleton dash-skeleton--outfit" />;
}

function ActionsSkeleton() {
  return (
    <div className="dash-actions">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="dash-skeleton dash-skeleton--action" />
      ))}
    </div>
  );
}

function WardrobeSkeleton() {
  return (
    <div className="dash-wardrobe-grid">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="dash-skeleton dash-skeleton--stat" />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   ERROR COMPONENT
   ───────────────────────────────────────────── */

function ErrorBanner({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="dash-error" role="alert">
      <AlertCircle />
      <span className="dash-error__text">{message}</span>
      <button className="dash-error__retry" onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────
   WELCOME SECTION
   ───────────────────────────────────────────── */

const WelcomeSection = memo(function WelcomeSection({
  user,
  onLogout,
}: {
  user: { name: string; profile_image: string | null };
  onLogout: () => void;
}) {
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }, []);

  return (
    <motion.div className="dash-welcome" variants={FADE_UP}>
      <div className="dash-welcome__left">
        {user.profile_image ? (
          <img
            src={imageUrl(user.profile_image)}
            alt=""
            className="dash-welcome__avatar"
          />
        ) : (
          <div className="dash-welcome__avatar dash-welcome__avatar--placeholder">
            <UserCircle size={28} />
          </div>
        )}
        <div className="dash-welcome__text">
          <h1>{greeting}, {user.name.split(' ')[0]}</h1>
          <p className="dash-welcome__date">{formatDate()}</p>
        </div>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={onLogout}
        className="dash-welcome__logout gap-2 text-muted"
        aria-label="Log out"
      >
        <LogOut size={16} />
        <span className="hidden sm:inline">Log out</span>
      </Button>
    </motion.div>
  );
});

/* ─────────────────────────────────────────────
   TODAY'S OUTFIT CARD
   ───────────────────────────────────────────── */

const CATEGORY_LABELS: Record<string, string> = {
  top: 'Top',
  bottom: 'Bottom',
  shoes: 'Shoes',
  accessories: 'Accessories',
};

const OutfitCard = memo(function OutfitCard({
  outfit,
  onClick,
}: {
  outfit: DailyOutfitResponse;
  onClick: () => void;
}) {
  const pieces: { key: string; item: OutfitItemDetail | null }[] = [
    { key: 'top', item: outfit.top },
    { key: 'bottom', item: outfit.bottom },
    { key: 'shoes', item: outfit.shoes },
    { key: 'accessories', item: outfit.accessories },
  ];

  const hasAnyPiece = pieces.some((p) => p.item !== null);

  if (!hasAnyPiece) {
    return (
      <motion.div
        className="dash-outfit dash-outfit--empty"
        variants={FADE_UP}
        onClick={onClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onClick()}
        aria-label="Upload items to get your first outfit recommendation"
      >
        <Shirt />
        <p>Upload a few wardrobe items to get your first outfit recommendation.</p>
      </motion.div>
    );
  }

  return (
    <motion.div variants={FADE_UP}>
      <div
        className="dash-outfit"
        onClick={onClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onClick()}
        aria-label="View today's outfit recommendation"
      >
        {pieces.map(({ key, item }) => (
          <div key={key} className="dash-outfit__item">
            {item ? (
              <>
                <img
                  src={imageUrl(item.image_path)}
                  alt={CATEGORY_LABELS[key]}
                  className="dash-outfit__img"
                  loading="lazy"
                />
                <span className="dash-outfit__label">{CATEGORY_LABELS[key]}</span>
              </>
            ) : (
              <div className="dash-outfit__empty-slot">
                <CircleDashed />
                <span>{CATEGORY_LABELS[key]}</span>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="dash-outfit__season">
        <SeasonIcon season={outfit.season} />
        <span>{outfit.season} — {outfit.date}</span>
      </div>
    </motion.div>
  );
});

/* ─────────────────────────────────────────────
   WARDROBE SUMMARY
   ───────────────────────────────────────────── */

const WardrobeSummarySection = memo(function WardrobeSummarySection({
  outfit,
}: {
  outfit: DailyOutfitResponse;
}) {
  const categories = ['top', 'bottom', 'shoes', 'accessories'] as const;

  return (
    <motion.div className="dash-wardrobe-grid" variants={FADE_UP}>
      {categories.map((cat) => {
        const piece = outfit[cat];
        const filled = piece !== null;

        return (
          <div key={cat} className="dash-wardrobe-stat">
            <div
              className={`dash-wardrobe-stat__icon ${
                filled ? 'dash-wardrobe-stat__icon--filled' : 'dash-wardrobe-stat__icon--empty'
              }`}
            >
              {filled ? <CheckCircle2 /> : <CircleDashed />}
            </div>
            <span className="dash-wardrobe-stat__label">{CATEGORY_LABELS[cat]}</span>
            <span className="dash-wardrobe-stat__status">
              {filled ? 'Ready' : 'Needed'}
            </span>
          </div>
        );
      })}
    </motion.div>
  );
});

/* ─────────────────────────────────────────────
   QUICK ACTIONS
   ───────────────────────────────────────────── */

interface QuickAction {
  label: string;
  icon: React.ReactNode;
  to: string;
}

const QUICK_ACTIONS: QuickAction[] = [
  { label: 'Upload', icon: <Plus />, to: ROUTES.CLOSET_UPLOAD },
  { label: "Today's Outfit", icon: <Sparkles />, to: ROUTES.OUTFITS_TODAY },
  { label: 'Wardrobe', icon: <Shirt />, to: ROUTES.CLOSET },
  { label: 'Shopping', icon: <ShoppingBag />, to: ROUTES.SHOPPING },
  { label: 'Style Profile', icon: <UserCircle />, to: ROUTES.PROFILE },
];

const QuickActionsSection = memo(function QuickActionsSection() {
  return (
    <motion.div className="dash-actions" variants={FADE_UP}>
      {QUICK_ACTIONS.map((action) => (
        <Link key={action.to} to={action.to} className="dash-action">
          <div className="dash-action__icon">{action.icon}</div>
          <span className="dash-action__label">{action.label}</span>
        </Link>
      ))}
    </motion.div>
  );
});

/* ─────────────────────────────────────────────
   ACTIVITY FEED
   ───────────────────────────────────────────── */

const ActivitySection = memo(function ActivitySection() {
  return (
    <motion.div className="dash-activity-empty" variants={FADE_UP}>
      <Clock />
      <p>Your style activity will appear here as you use FashionVerse.</p>
    </motion.div>
  );
});

/* ─────────────────────────────────────────────
   MAIN DASHBOARD PAGE
   ───────────────────────────────────────────── */

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user: authUser, logout } = useAuth();

  const profileQuery = useUserProfile();
  const outfitQuery = useDailyOutfit();

  // Use fetched profile if available, fall back to auth context user
  const user = profileQuery.data ?? authUser;

  return (
    <motion.div
      className="dash"
      variants={STAGGER_CHILDREN}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Welcome */}
      {profileQuery.isLoading ? (
        <WelcomeSkeleton />
      ) : profileQuery.isError ? (
        <ErrorBanner
          message="Couldn't load your profile."
          onRetry={() => profileQuery.refetch()}
        />
      ) : user ? (
        <WelcomeSection
          user={{ name: user.name, profile_image: user.profile_image }}
          onLogout={logout}
        />
      ) : null}

      {/* 2. Today's Outfit */}
      <div className="dash-section">
        <div className="dash-section__header">
          <span className="dash-section__title">Today's look</span>
          <button
            className="dash-section__link"
            onClick={() => navigate(ROUTES.OUTFITS_TODAY)}
          >
            View details
          </button>
        </div>
        {outfitQuery.isLoading ? (
          <OutfitSkeleton />
        ) : outfitQuery.isError ? (
          <ErrorBanner
            message="Couldn't load your outfit recommendation."
            onRetry={() => outfitQuery.refetch()}
          />
        ) : outfitQuery.data ? (
          <OutfitCard
            outfit={outfitQuery.data}
            onClick={() => navigate(ROUTES.OUTFITS_TODAY)}
          />
        ) : null}
      </div>

      {/* 3. Wardrobe Summary */}
      <div className="dash-section">
        <div className="dash-section__header">
          <span className="dash-section__title">Wardrobe</span>
          <button
            className="dash-section__link"
            onClick={() => navigate(ROUTES.CLOSET)}
          >
            View all
          </button>
        </div>
        {outfitQuery.isLoading ? (
          <WardrobeSkeleton />
        ) : outfitQuery.data ? (
          <WardrobeSummarySection outfit={outfitQuery.data} />
        ) : (
          <motion.div className="dash-activity-empty" variants={FADE_UP}>
            <Shirt />
            <p>Upload your first items to build your wardrobe.</p>
          </motion.div>
        )}
      </div>

      {/* 4. Quick Actions */}
      <div className="dash-section">
        <div className="dash-section__header">
          <span className="dash-section__title">Quick actions</span>
        </div>
        {profileQuery.isLoading ? <ActionsSkeleton /> : <QuickActionsSection />}
      </div>

      {/* 5. Recent Activity */}
      <div className="dash-section">
        <div className="dash-section__header">
          <span className="dash-section__title">Activity</span>
        </div>
        <ActivitySection />
      </div>
    </motion.div>
  );
}
