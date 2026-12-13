import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from 'framer-motion';
import {
  EPISODES,
  PLAYLIST_ID,
  PLAYLIST_URL,
  SEASONS,
  SHOW_URL,
} from '../data/episodes.js';
import { EASE, PAGES } from '../site.js';

const BODY = {
  fontSize: 13.5,
  lineHeight: '17px',
  letterSpacing: '0.01em',
  fontWeight: 500,
};

function GlassCard({ style, children, className = '', interactive = true }) {
  const [hovered, setHovered] = useState(false);
  const radius = style?.borderRadius ?? 20;
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const shimmer = useMotionTemplate`radial-gradient(240px circle at ${mx}% ${my}%, rgba(96,165,250,0.32), rgba(96,165,250,0.08) 46%, rgba(96,165,250,0) 70%)`;

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set(((event.clientX - rect.left) / rect.width) * 100);
    my.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <motion.div
      className={`glass group pointer-events-auto absolute ${interactive ? 'card-glow cursor-pointer' : ''} ${className}`}
      style={style}
      onPointerMove={interactive ? handlePointerMove : undefined}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={interactive ? { y: -6 } : undefined}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
    >
      {interactive && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: shimmer, borderRadius: radius }}
          initial={false}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      )}
      {children}
    </motion.div>
  );
}

function Kicker({ x, y, children }) {
  return (
    <p
      className="absolute text-[#0B2038]"
      style={{
        left: x,
        top: y,
        fontSize: 12,
        lineHeight: '16px',
        fontWeight: 700,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
      }}
    >
      {children}
    </p>
  );
}

const HOME_ARCHIVE = [
  {
    src: '/assets/2.jpeg',
    title: 'SLIME DIARIES',
    meta: 'SEASON 1 · 24 EPISODES',
  },
  {
    src: '/assets/3.jpeg',
    title: 'DEMON LORD AWAKENING',
    meta: 'SEASON 2 · 24 EPISODES',
  },
  {
    src: '/assets/4.jpeg',
    title: 'TEMPEST FOUNDATION',
    meta: 'SEASON 3 · 24 EPISODES',
  },
];

function ArchiveThumb({ item, index, onOpen }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => onOpen?.(item)}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      aria-label={`Open preview: ${item.title}`}
      className="pointer-events-auto group absolute cursor-pointer overflow-hidden p-0"
      style={{
        left: index * 138,
        top: 0,
        width: 124,
        height: 124,
        borderStyle: 'solid',
        borderWidth: 1.5,
        borderColor: '#475569',
      }}
      initial={false}
      animate={{
        borderColor: hovered ? '#3B82F6' : '#475569',
        boxShadow: hovered
          ? '0 14px 28px rgba(30,64,175,0.30), 0 0 24px rgba(59,130,246,0.35)'
          : '0 0 0 rgba(0,0,0,0)',
      }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      transition={{
        y: { type: 'spring', stiffness: 320, damping: 22 },
        scale: { type: 'spring', stiffness: 320, damping: 22 },
        borderColor: { duration: 0.25 },
        boxShadow: { duration: 0.3 },
      }}
    >
      <motion.img
        src={item.src}
        alt={item.title}
        draggable={false}
        className="absolute select-none"
        style={{
          left: 2,
          top: 2,
          width: 120,
          height: 120,
          objectFit: 'cover',
        }}
        initial={false}
        animate={{ scale: hovered ? 1.08 : 1 }}
        transition={{ duration: 0.45, ease: EASE }}
      />
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-[#081C36]/75 via-transparent to-transparent p-2"
        initial={false}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <span className="text-[9px] font-extrabold uppercase leading-[11px] tracking-[0.06em] text-white">
          {item.title}
        </span>
      </motion.span>
    </motion.button>
  );
}

function HomePage({ onOpenImage }) {
  return (
    <>
      <p
        className="absolute text-white"
        style={{ left: 56, top: 205, width: 390, ...BODY }}
      >
        RIMURU TEMPEST IS THE FOUNDER AND CHANCELLOR OF THE JURA TEMPEST
        FEDERATION. ORIGINALLY A HUMAN NAMED SATORU MIKAMI, REINCARNATED INTO
        ANOTHER WORLD AS A POWERFUL SLIME WITH UNIQUE SKILLS &quot;GREAT
        SAGE&quot; AND &quot;PREDATOR&quot;.
        <br />
        <br />
        AFTER EVOLVING INTO A DEMON LORD AND JOINING THE OCTAGRAM, RIMURU
        UNIFIED THE MONSTERS OF THE GREAT JURA FOREST, CREATING A PEACEFUL
        NATION OF MONSTERS AND HUMANS.
      </p>

      <p
        className="absolute text-white"
        style={{ left: 1498, top: 205, width: 366, ...BODY }}
      >
        THAT TIME I GOT REINCARNATED AS A SLIME (TENSEI SHITARA SLIME DATTA
        KEN), COMMONLY KNOWN AS TENSURA, IS A JAPANESE FANTASY LIGHT NOVEL
        SERIES WRITTEN BY FUSE AND ILLUSTRATED BY MITZ VAH.
        <br />
        <br />
        THE JURA TEMPEST FEDERATION IS A MULTI-SPECIES NATION ESTABLISHED IN
        THE JURA FOREST. RECOGNIZED WORLDWIDE FOR ITS RAPID ADVANCEMENT,
        MAGICAL TECH, AND ALLIANCE WITH THE WESTERN NATIONS.
      </p>

      <p
        className="absolute text-[#0B2038]"
        style={{ left: 56, top: 766, width: 390, ...BODY }}
      >
        RIMURU TEMPEST, RULER OF THE JURA TEMPEST FEDERATION, AN EXTREMELY
        POWERFUL DEMON LORD EQUIPPED WITH OVERWHELMING ABILITIES AND STRATEGIC
        WISDOM. ONE OF THE OCTAGRAM DEMON LORDS.
      </p>

      <p
        className="absolute text-[#0B2038]"
        style={{
          left: 1498,
          top: 754,
          width: 366,
          fontSize: 46,
          lineHeight: '56px',
          fontWeight: 800,
          letterSpacing: '0.01em',
        }}
      >
        JURA TEMPEST
      </p>

      <p
        className="absolute text-[#0B2038]"
        style={{ left: 1498, top: 816, width: 366, ...BODY }}
      >
        RIMURU TEMPEST, RULER OF THE JURA TEMPEST FEDERATION AND MEMBER OF THE
        OCTAGRAM. ORIGINALLY REINCARNATED AS A SLIME, RIMURU ROSE TO BECOME AN
        UNRIVALED TRUE DEMON LORD GUIDING THE MONSTER KINGDOM.
      </p>

      <div className="absolute" style={{ left: 56, top: 869 }}>
        {HOME_ARCHIVE.map((item, i) => (
          <ArchiveThumb
            key={item.src}
            item={item}
            index={i}
            onOpen={onOpenImage}
          />
        ))}
      </div>
    </>
  );
}

const ABOUT_CARDS = [
  {
    num: '01',
    title: 'HISTORY',
    body: 'JURA TEMPEST FEDERATION WAS FOUNDED AFTER RIMURU UNITED THE MONSTER TRIBES OF THE GREAT JURA FOREST, TURNING A FRONTIER LAND INTO A SOVEREIGN NATION.',
  },
  {
    num: '02',
    title: 'ALLIANCE',
    body: 'DWARVES, LIZARDMEN, OGRES, DRYADS AND HUMANS COOPERATE THROUGH SHARED LAWS, OPEN TRADE AND A COMMON DEFENSE PACT.',
  },
  {
    num: '03',
    title: 'VISION',
    body: "RIMURU'S VISION IS A PEACEFUL MULTI-SPECIES SOCIETY WHERE EVERY RACE CAN LIVE, LEARN AND PROSPER TOGETHER.",
  },
];

function AboutPage() {
  return (
    <>
      <Kicker x={56} y={188}>
        ABOUT THE FEDERATION
      </Kicker>
      {ABOUT_CARDS.map((card, i) => (
        <GlassCard
          key={card.num}
          style={{
            left: 56,
            top: 220 + i * 230,
            width: 420,
            height: 200,
            borderRadius: 20,
          }}
        >
          <div
            className="absolute bg-[#3B82F6]"
            style={{ left: 24, top: 22, width: 44, height: 4, borderRadius: 2 }}
          />
          <span
            className="absolute text-right text-[#DBEAFE]"
            style={{
              right: 24,
              top: 12,
              fontSize: 58,
              lineHeight: '78px',
              fontWeight: 800,
              letterSpacing: '-0.02em',
            }}
          >
            {card.num}
          </span>
          <h2
            className="absolute text-[#0B2038]"
            style={{
              left: 24,
              top: 36,
              fontSize: 22,
              lineHeight: '30px',
              fontWeight: 800,
              letterSpacing: '0.02em',
            }}
          >
            {card.title}
          </h2>
          <p
            className="absolute text-[#1E293B]"
            style={{ left: 24, top: 82, width: 372, ...BODY, lineHeight: '18px' }}
          >
            {card.body}
          </p>
        </GlassCard>
      ))}
    </>
  );
}

const PROFILE_CARDS = [
  {
    num: '01',
    title: 'IDENTITY',
    lines: [
      'SATORU MIKAMI / RIMURU TEMPEST',
      'REINCARNATED INTO THE JURA FOREST AS A NAMELESS SLIME, EVOLVING INTO THE ULTIMATE SLIME AFTER BEING NAMED BY VELDORA.',
    ],
  },
  {
    num: '02',
    title: 'AUTHORITY',
    lines: [
      'TRUE DEMON LORD',
      'AWAKENED THROUGH THE HARVEST FESTIVAL, RIMURU STANDS AS THE EIGHTH MEMBER OF THE OCTAGRAM AND RULER OF THE JURA TEMPEST FEDERATION.',
    ],
  },
  {
    num: '03',
    title: 'ULTIMATE SKILLS',
    lines: [
      'WISDOM KING RAPHAEL / CIEL',
      'GLUTTONOUS KING BEELZEBUTH',
      'STORM KING VELDORA',
    ],
  },
];

function ProfilePage() {
  return (
    <>
      <Kicker x={940} y={188}>
        CHARACTER DOSSIER
      </Kicker>
      {PROFILE_CARDS.map((card, i) => (
        <GlassCard
          key={card.num}
          style={{
            left: 940,
            top: 220 + i * 230,
            width: 900,
            height: 208,
            borderRadius: 20,
          }}
        >
          <div
            className="absolute bg-[#3B82F6]"
            style={{ left: 24, top: 22, width: 44, height: 4, borderRadius: 2 }}
          />
          <span
            className="absolute text-right text-[#DBEAFE]"
            style={{
              right: 24,
              top: 14,
              fontSize: 58,
              lineHeight: '78px',
              fontWeight: 800,
              letterSpacing: '-0.02em',
            }}
          >
            {card.num}
          </span>
          <h2
            className="absolute text-[#0B2038]"
            style={{
              left: 24,
              top: 40,
              fontSize: 22,
              lineHeight: '30px',
              fontWeight: 800,
              letterSpacing: '0.02em',
            }}
          >
            {card.title}
          </h2>
          <p
            className="absolute text-[#1E293B]"
            style={{
              left: 24,
              top: 84,
              width: 840,
              ...BODY,
              lineHeight: '18px',
            }}
          >
            {card.lines.map((line, index) => (
              <span key={line}>
                {index > 0 && <br />}
                {index === 0 ? line : line}
              </span>
            ))}
          </p>
        </GlassCard>
      ))}
    </>
  );
}

const pad = (value) => String(value).padStart(2, '0');
const episodeLabel = (value) =>
  Number.isInteger(Number(value)) ? pad(Number(value)) : String(value);

const EPISODE_FALLBACK = '/assets/2.jpeg';

function YoutubeThumb({
  src,
  alt = '',
  fallback = EPISODE_FALLBACK,
  className = '',
  style,
}) {
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      loading="lazy"
      className={className}
      style={style}
      onError={(event) => {
        if (event.currentTarget.dataset.fallback === '1') return;
        event.currentTarget.dataset.fallback = '1';
        event.currentTarget.src = fallback;
      }}
    />
  );
}

function SeasonGridCard({ season, index, onOpen }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      layoutId={`live-season-${season.number}`}
      onClick={() => onOpen(season)}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      aria-label={`Open Season ${season.number}: ${season.title}`}
      className="glass pointer-events-auto absolute cursor-pointer overflow-hidden p-0 text-left"
      style={{
        left: 68 + index * 452,
        top: 300,
        width: 428,
        height: 420,
        borderRadius: 22,
      }}
      initial={false}
      animate={{
        borderColor: hovered ? '#2563EB' : '#60A5FA',
        boxShadow: hovered
          ? '0 30px 60px rgba(30,64,175,0.30), 0 0 42px rgba(59,130,246,0.32)'
          : '0 16px 36px rgba(30,58,138,0.18)',
      }}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.986 }}
      transition={{
        y: { type: 'spring', stiffness: 300, damping: 24 },
        scale: { type: 'spring', stiffness: 300, damping: 24 },
        borderColor: { duration: 0.25 },
        boxShadow: { duration: 0.3 },
      }}
    >
      <span
        className="absolute overflow-hidden"
        style={{ left: 8, top: 8, width: 412, height: 240, borderRadius: 16 }}
      >
        <motion.span
          className="absolute inset-0 block"
          initial={false}
          animate={{ scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <YoutubeThumb
            src={season.cover}
            fallback={season.coverFallback}
            className="h-full w-full select-none object-cover"
          />
        </motion.span>
        <span
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,28,54,0.04) 0%, rgba(8,28,54,0.12) 55%, rgba(8,28,54,0.58) 100%)',
          }}
        />
        <span
          className="absolute"
          style={{
            left: 14,
            top: 14,
            padding: '5px 11px',
            borderRadius: 999,
            background: 'rgba(8,28,54,0.72)',
            border: '1px solid rgba(255,255,255,0.38)',
            color: '#DBEAFE',
            fontSize: 9.5,
            fontWeight: 800,
            letterSpacing: '0.12em',
          }}
        >
          SEASON {season.number}
        </span>
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <motion.span
            className="flex items-center justify-center rounded-full"
            style={{
              width: 58,
              height: 58,
              background: 'rgba(255,255,255,0.92)',
              boxShadow: '0 12px 28px rgba(2,12,28,0.28)',
            }}
            initial={false}
            animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.82 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <span
              aria-hidden="true"
              style={{
                display: 'block',
                width: 0,
                height: 0,
                marginLeft: 4,
                borderTop: '10px solid transparent',
                borderBottom: '10px solid transparent',
                borderLeft: '16px solid #0B2038',
              }}
            />
          </motion.span>
        </span>
        <span
          className="absolute text-white"
          style={{
            left: 16,
            bottom: 13,
            fontSize: 9.5,
            fontWeight: 700,
            letterSpacing: '0.14em',
          }}
        >
          {season.tagline}
        </span>
      </span>

      <span
        className="absolute block text-[#0B2038]"
        style={{
          left: 22,
          top: 264,
          width: 384,
          fontSize: 24,
          lineHeight: '30px',
          fontWeight: 800,
          letterSpacing: '0.005em',
        }}
      >
        {season.title}
      </span>
      <motion.span
        className="absolute bg-[#3B82F6]"
        style={{ left: 22, top: 310, height: 3, borderRadius: 2 }}
        initial={false}
        animate={{ width: hovered ? 76 : 46 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />
      <span
        className="absolute flex items-center justify-between"
        style={{ left: 22, top: 330, width: 384 }}
      >
        <span
          className="text-[#475569]"
          style={{
            fontSize: 10.5,
            lineHeight: '15px',
            fontWeight: 700,
            letterSpacing: '0.06em',
          }}
        >
          {season.count} EPISODES · TAKARIR INDONESIA
        </span>
        <motion.span
          className="text-[#2563EB]"
          style={{
            fontSize: 10,
            lineHeight: '15px',
            fontWeight: 800,
            letterSpacing: '0.08em',
          }}
          initial={false}
          animate={{ x: hovered ? 4 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        >
          WATCH →
        </motion.span>
      </span>
      <span
        className="absolute text-[#64748B]"
        style={{
          left: 22,
          top: 358,
          width: 384,
          fontSize: 11,
          lineHeight: '16px',
          fontWeight: 500,
          letterSpacing: '0.02em',
        }}
      >
        {season.episodes[0]
          ? `STARTING EP ${episodeLabel(season.episodes[0].episode)} · OFFICIAL YOUTUBE PLAYLIST`
          : 'OFFICIAL YOUTUBE PLAYLIST'}
      </span>
    </motion.button>
  );
}

function SeasonMiniCard({ season, index, onOpen }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(season)}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      aria-label={`Switch to Season ${season.number}: ${season.title}`}
      className="glass pointer-events-auto absolute cursor-pointer overflow-hidden p-0 text-left"
      style={{
        left: 56 + index * 609,
        top: 930,
        width: 589,
        height: 76,
        borderRadius: 16,
      }}
      initial={false}
      animate={{
        borderColor: hovered ? '#2563EB' : '#60A5FA',
        boxShadow: hovered
          ? '0 18px 36px rgba(30,64,175,0.24), 0 0 24px rgba(59,130,246,0.24)'
          : '0 12px 28px rgba(30,58,138,0.14)',
      }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{
        y: { type: 'spring', stiffness: 320, damping: 24 },
        scale: { type: 'spring', stiffness: 320, damping: 24 },
        borderColor: { duration: 0.25 },
        boxShadow: { duration: 0.3 },
      }}
    >
      <span
        className="absolute overflow-hidden"
        style={{ left: 8, top: 8, width: 104, height: 60, borderRadius: 10 }}
      >
        <YoutubeThumb
          src={season.cover}
          fallback={season.coverFallback}
          className="h-full w-full object-cover"
        />
        <span
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(120deg, rgba(8,28,54,0.06) 0%, rgba(8,28,54,0.42) 100%)',
          }}
        />
        <span
          className="absolute text-white"
          style={{
            left: 7,
            bottom: 5,
            fontSize: 7.5,
            fontWeight: 800,
            letterSpacing: '0.1em',
          }}
        >
          S{season.number}
        </span>
      </span>
      <span className="absolute" style={{ left: 126, top: 11 }}>
        <span
          className="block text-[#2563EB]"
          style={{
            fontSize: 8.5,
            lineHeight: '11px',
            fontWeight: 800,
            letterSpacing: '0.14em',
          }}
        >
          SEASON {season.number}
        </span>
        <span
          className="block text-[#0B2038]"
          style={{
            marginTop: 2,
            fontSize: 15,
            lineHeight: '20px',
            fontWeight: 800,
            letterSpacing: '0.01em',
            whiteSpace: 'nowrap',
          }}
        >
          {season.title}
        </span>
        <span
          className="block text-[#475569]"
          style={{
            marginTop: 1,
            fontSize: 9,
            lineHeight: '12px',
            fontWeight: 700,
            letterSpacing: '0.05em',
          }}
        >
          {season.count} EPISODES · {season.tagline}
        </span>
      </span>
      <motion.span
        className="absolute text-[#2563EB]"
        style={{ right: 20, top: 22, fontSize: 18, lineHeight: '28px' }}
        initial={false}
        animate={{ x: hovered ? 4 : 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      >
        →
      </motion.span>
    </motion.button>
  );
}

function EpisodeRow({ episode, isActive, onPlay, rowRef }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      ref={rowRef}
      type="button"
      onClick={() => onPlay(episode)}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      aria-current={isActive ? 'true' : undefined}
      className="relative flex w-full cursor-pointer items-center border-0 p-0 text-left"
      style={{
        height: 72,
        padding: '7px 10px',
        gap: 10,
        borderRadius: 12,
        background: isActive
          ? 'rgba(59,130,246,0.13)'
          : hovered
            ? 'rgba(255,255,255,0.72)'
            : 'transparent',
        boxShadow: isActive
          ? 'inset 0 0 0 1px rgba(59,130,246,0.45)'
          : 'none',
      }}
      whileHover={{ x: 2 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
    >
      <span
        style={{
          width: 30,
          flexShrink: 0,
          color: isActive ? '#2563EB' : '#64748B',
          fontSize: 10,
          fontWeight: 800,
          letterSpacing: '0.02em',
          textAlign: 'center',
        }}
      >
        {episodeLabel(episode.episode)}
      </span>
      <span
        className="relative overflow-hidden"
        style={{
          width: 88,
          height: 50,
          flexShrink: 0,
          borderRadius: 8,
          background: '#DBEAFE',
        }}
      >
        <YoutubeThumb
          src={episode.thumbnail}
          className="h-full w-full object-cover"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[12px] font-extrabold leading-[16px] text-[#0B2038]">
          Episode {episodeLabel(episode.episode)}
        </span>
        <span className="block truncate text-[10px] font-semibold leading-[15px] text-[#475569]">
          {episode.shortTitle}
        </span>
        <span className="block truncate text-[9px] font-semibold leading-[13px] text-[#64748B]">
          {episode.language} · {episode.duration}
        </span>
      </span>
      {isActive ? (
        <span className="flex shrink-0 items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          <span className="text-[8px] font-extrabold uppercase tracking-[0.08em] text-[#2563EB]">
            Now
          </span>
        </span>
      ) : (
        <span className="shrink-0 text-[9px] font-bold text-[#94A3B8]">
          {episode.duration}
        </span>
      )}
    </motion.button>
  );
}

function EpisodeSidebar({
  season,
  activeEpisode,
  autoNext,
  nextEpisode,
  onPlay,
}) {
  const activeRowRef = useRef(null);

  useEffect(() => {
    activeRowRef.current?.scrollIntoView({ block: 'nearest' });
  }, [activeEpisode?.playlistIndex, season.number]);

  return (
    <div
      className="glass pointer-events-auto absolute overflow-hidden"
      style={{
        left: 1240,
        top: 248,
        width: 624,
        height: 652,
        borderRadius: 22,
        background: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }}
    >
      <div
        className="flex items-start justify-between"
        style={{ padding: '16px 18px 0' }}
      >
        <div>
          <p
            style={{
              fontSize: 9.5,
              lineHeight: '13px',
              fontWeight: 800,
              letterSpacing: '0.16em',
              color: '#2563EB',
            }}
          >
            SEASON {season.number}
          </p>
          <h3
            style={{
              marginTop: 3,
              fontSize: 18,
              lineHeight: '23px',
              fontWeight: 800,
              letterSpacing: '0.01em',
              color: '#0B2038',
            }}
          >
            {season.title}
          </h3>
        </div>
        <div className="flex flex-col items-end" style={{ gap: 5 }}>
          <span
            className="flex items-center gap-1.5"
            style={{
              padding: '5px 9px',
              borderRadius: 999,
              background: autoNext
                ? 'rgba(59,130,246,0.14)'
                : 'rgba(148,163,184,0.16)',
              color: autoNext ? '#1D4ED8' : '#64748B',
              fontSize: 8.5,
              fontWeight: 800,
              letterSpacing: '0.08em',
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: 999,
                background: autoNext ? '#2563EB' : '#94A3B8',
              }}
            />
            AUTO-NEXT {autoNext ? 'ON' : 'OFF'}
          </span>
          <span
            style={{
              fontSize: 9,
              lineHeight: '12px',
              fontWeight: 700,
              color: '#475569',
              letterSpacing: '0.04em',
            }}
          >
            {season.count} EPISODES · TAKARIR ID
          </span>
        </div>
      </div>
      <div
        className="flex items-center justify-between"
        style={{
          margin: '12px 18px 10px',
          paddingTop: 10,
          borderTop: '1px solid rgba(96,165,250,0.35)',
        }}
      >
        <span
          style={{
            fontSize: 9.5,
            fontWeight: 800,
            color: '#2563EB',
            letterSpacing: '0.08em',
          }}
        >
          {autoNext ? 'PLAYLIST SYNC' : 'SINGLE-VIDEO MODE'}
        </span>
        <span
          style={{
            fontSize: 9.5,
            fontWeight: 700,
            color: '#475569',
            letterSpacing: '0.03em',
          }}
        >
          {autoNext
            ? nextEpisode
              ? `UP NEXT · EP ${episodeLabel(nextEpisode.episode)}`
              : 'END OF PLAYLIST'
            : 'AUTO-NEXT OFF'}
        </span>
      </div>
      <div
        className="episode-scroll"
        style={{
          position: 'absolute',
          left: 10,
          right: 10,
          top: 112,
          bottom: 10,
          overflowY: 'auto',
          padding: '0 8px 8px',
        }}
      >
        {season.episodes.map((episode) => (
          <EpisodeRow
            key={episode.playlistIndex}
            episode={episode}
            isActive={episode.playlistIndex === activeEpisode?.playlistIndex}
            onPlay={onPlay}
            rowRef={
              episode.playlistIndex === activeEpisode?.playlistIndex
                ? activeRowRef
                : undefined
            }
          />
        ))}
        <div style={{ height: 6 }} />
      </div>
    </div>
  );
}

function LivePage() {
  const [selectedSeason, setSelectedSeason] = useState(null);
  const [activeEpisode, setActiveEpisode] = useState(null);
  const [autoNext, setAutoNext] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [playHovered, setPlayHovered] = useState(false);

  const season =
    selectedSeason === null
      ? null
      : SEASONS.find((item) => item.number === selectedSeason);
  const currentEpisode = activeEpisode ?? season?.episodes[0] ?? null;

  const nextEpisode = currentEpisode
    ? EPISODES.find(
        (episode) =>
          episode.playlistIndex === currentEpisode.playlistIndex + 1,
      ) ?? null
    : null;

  const openSeason = (target) => {
    setSelectedSeason(target.number);
    setActiveEpisode(target.episodes[0] ?? null);
    setPlaying(false);
  };

  const playEpisode = (episode) => {
    setSelectedSeason(episode.season);
    setActiveEpisode(episode);
    setPlaying(true);
  };

  const closeTheater = () => {
    setPlaying(false);
    setSelectedSeason(null);
    setActiveEpisode(null);
  };

  const playNext = () => {
    if (!nextEpisode) return;
    setSelectedSeason(nextEpisode.season);
    setActiveEpisode(nextEpisode);
    setPlaying(true);
  };

  const embedUrl = currentEpisode
    ? autoNext
      ? `https://www.youtube.com/embed/videoseries?list=${PLAYLIST_ID}&index=${currentEpisode.playlistIndex}&autoplay=1&rel=0`
      : `https://www.youtube.com/embed/${currentEpisode.videoId}?autoplay=1&rel=0`
    : '';

  const otherSeasons = season
    ? SEASONS.filter((item) => item.number !== season.number)
    : [];

  return (
    <AnimatePresence initial={false}>
      {selectedSeason === null ? (
        <motion.div
          key="live-grid"
          className="pointer-events-none absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: EASE }}
        >
          <Kicker x={56} y={200}>
            LIVE ARCHIVE
          </Kicker>
          <p
            className="absolute text-[#0B2038]"
            style={{
              left: 56,
              top: 226,
              width: 780,
              fontSize: 14,
              lineHeight: '20px',
              fontWeight: 600,
              letterSpacing: '0.01em',
            }}
          >
            CHOOSE A SEASON · 99 EPISODES · TAKARIR INDONESIA
          </p>
          <a
            href={PLAYLIST_URL}
            target="_blank"
            rel="noreferrer"
            className="glass pointer-events-auto absolute flex items-center justify-center no-underline"
            style={{
              right: 56,
              top: 204,
              height: 38,
              padding: '0 20px',
              borderRadius: 999,
              color: '#0B2038',
              fontSize: 9.5,
              fontWeight: 800,
              letterSpacing: '0.08em',
            }}
          >
            OPEN YOUTUBE PLAYLIST ↗
          </a>

          {SEASONS.map((item, index) => (
            <SeasonGridCard
              key={item.number}
              season={item}
              index={index}
              onOpen={openSeason}
            />
          ))}

          <div
            className="glass pointer-events-auto absolute flex items-center justify-between"
            style={{
              left: 68,
              top: 756,
              width: 1784,
              height: 104,
              borderRadius: 20,
              padding: '0 26px',
            }}
          >
            <div>
              <p
                style={{
                  fontSize: 10,
                  lineHeight: '14px',
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                  color: '#2563EB',
                }}
              >
                OFFICIAL YOUTUBE PLAYLIST
              </p>
              <p
                style={{
                  marginTop: 5,
                  fontSize: 17,
                  lineHeight: '23px',
                  fontWeight: 800,
                  letterSpacing: '0.01em',
                  color: '#0B2038',
                }}
              >
                MUSE INDONESIA · TENSURA FULL EPISODES
              </p>
              <p
                style={{
                  marginTop: 3,
                  fontSize: 10,
                  lineHeight: '14px',
                  fontWeight: 600,
                  letterSpacing: '0.03em',
                  color: '#475569',
                }}
              >
                SEASON 1 – 4 · 99 VIDEOS · AUTO-NEXT READY · NO SIGN-IN REQUIRED
              </p>
            </div>
            <div className="flex items-center" style={{ gap: 14 }}>
              <div className="text-right">
                <p
                  style={{
                    fontSize: 26,
                    lineHeight: '30px',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    color: '#0B2038',
                  }}
                >
                  99
                </p>
                <p
                  style={{
                    fontSize: 8.5,
                    lineHeight: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    color: '#475569',
                  }}
                >
                  EPISODES
                </p>
              </div>
              <motion.a
                href={PLAYLIST_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center no-underline"
                style={{
                  height: 42,
                  padding: '0 22px',
                  borderRadius: 999,
                  background: '#2563EB',
                  boxShadow: '0 12px 26px rgba(37,99,235,0.35)',
                  color: '#FFFFFF',
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                }}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 340, damping: 22 }}
              >
                WATCH ON YOUTUBE ↗
              </motion.a>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key={`live-theater-${season.number}`}
          className="pointer-events-none absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: EASE }}
        >
          <div
            className="pointer-events-auto absolute flex items-center"
            style={{ left: 56, top: 194, width: 1160, height: 44 }}
          >
            <motion.button
              type="button"
              onClick={closeTheater}
              className="glass flex cursor-pointer items-center justify-center"
              style={{
                width: 196,
                height: 40,
                borderRadius: 999,
                color: '#0B2038',
                fontSize: 9.5,
                fontWeight: 800,
                letterSpacing: '0.07em',
                gap: 8,
              }}
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 340, damping: 22 }}
            >
              <span style={{ fontSize: 14, lineHeight: 1 }}>←</span>
              BACK TO ALL SEASONS
            </motion.button>

            <div style={{ marginLeft: 14, flex: 1, minWidth: 0 }}>
              <p
                className="truncate"
                style={{
                  fontSize: 12.5,
                  lineHeight: '17px',
                  fontWeight: 800,
                  letterSpacing: '0.02em',
                  color: '#0B2038',
                }}
              >
                EPISODE {episodeLabel(currentEpisode.episode)}{' '}
                <span style={{ color: '#2563EB' }}>·</span> {season.title}
              </p>
              <p
                className="truncate"
                style={{
                  fontSize: 9.5,
                  lineHeight: '13px',
                  fontWeight: 600,
                  letterSpacing: '0.03em',
                  color: '#475569',
                }}
              >
                {currentEpisode.shortTitle} · {currentEpisode.language}
              </p>
            </div>

            <div className="flex items-center" style={{ gap: 8 }}>
              <motion.button
                type="button"
                onClick={() => setAutoNext((value) => !value)}
                aria-pressed={autoNext}
                aria-label={`Auto-next ${autoNext ? 'on' : 'off'}`}
                className="flex cursor-pointer items-center justify-center"
                style={{
                  width: 146,
                  height: 40,
                  borderRadius: 999,
                  border: autoNext
                    ? '1px solid #1D4ED8'
                    : '1.5px solid #93C5FD',
                  background: autoNext
                    ? '#2563EB'
                    : 'rgba(255,255,255,0.82)',
                  boxShadow: autoNext
                    ? '0 10px 24px rgba(37,99,235,0.35)'
                    : '0 8px 20px rgba(30,58,138,0.12)',
                  color: autoNext ? '#FFFFFF' : '#334155',
                  fontSize: 9.5,
                  fontWeight: 800,
                  letterSpacing: '0.07em',
                  gap: 7,
                }}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 340, damping: 22 }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 999,
                    background: autoNext ? '#DBEAFE' : '#94A3B8',
                    boxShadow: autoNext
                      ? '0 0 8px rgba(219,234,254,0.9)'
                      : 'none',
                  }}
                />
                AUTO-NEXT {autoNext ? 'ON' : 'OFF'}
              </motion.button>

              <motion.button
                type="button"
                onClick={playNext}
                disabled={!nextEpisode}
                className="glass flex items-center justify-center"
                style={{
                  width: 116,
                  height: 40,
                  borderRadius: 999,
                  color: '#0B2038',
                  fontSize: 9.5,
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  opacity: nextEpisode ? 1 : 0.45,
                  cursor: nextEpisode ? 'pointer' : 'default',
                }}
                whileHover={nextEpisode ? { y: -1 } : undefined}
                whileTap={nextEpisode ? { scale: 0.97 } : undefined}
                transition={{ type: 'spring', stiffness: 340, damping: 22 }}
              >
                NEXT EP ⏭
              </motion.button>

              <a
                href={`${SHOW_URL}?season=${season.number}`}
                target="_blank"
                rel="noreferrer"
                className="glass flex items-center justify-center no-underline"
                style={{
                  width: 166,
                  height: 40,
                  borderRadius: 999,
                  color: '#0B2038',
                  fontSize: 9.5,
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                }}
              >
                OPEN ON YOUTUBE ↗
              </a>
            </div>
          </div>

          <motion.div
            layoutId={`live-season-${season.number}`}
            className="pointer-events-auto absolute overflow-hidden"
            style={{
              left: 56,
              top: 248,
              width: 1160,
              height: 652,
              borderRadius: 26,
              border: '2px solid rgba(255,255,255,0.92)',
              boxShadow: '0 26px 60px rgba(8,28,54,0.26)',
              background: '#081C36',
            }}
            transition={{ type: 'spring', stiffness: 190, damping: 28 }}
          >
            {playing ? (
              <iframe
                key={embedUrl}
                src={embedUrl}
                title={`${season.title} — Episode ${episodeLabel(currentEpisode.episode)}`}
                className="absolute inset-0 h-full w-full"
                style={{ border: 0 }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <motion.div
                key="live-cover"
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <YoutubeThumb
                  src={currentEpisode.thumbnail}
                  fallback={season.coverFallback}
                  className="absolute inset-0 h-full w-full select-none object-cover"
                />
                <span
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(165deg, rgba(8,28,54,0.28) 0%, rgba(8,28,54,0.10) 42%, rgba(8,28,54,0.88) 100%)',
                  }}
                />
                <span
                  className="absolute"
                  style={{
                    left: 26,
                    top: 24,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 12px',
                    borderRadius: 999,
                    background: 'rgba(8,28,54,0.62)',
                    border: '1px solid rgba(255,255,255,0.35)',
                    color: '#DBEAFE',
                    fontSize: 9.5,
                    fontWeight: 800,
                    letterSpacing: '0.13em',
                  }}
                >
                  SEASON {season.number} · EPISODE{' '}
                  {episodeLabel(currentEpisode.episode)}
                </span>

                <motion.button
                  type="button"
                  onClick={() => setPlaying(true)}
                  onHoverStart={() => setPlayHovered(true)}
                  onHoverEnd={() => setPlayHovered(false)}
                  aria-label={`Play Episode ${episodeLabel(currentEpisode.episode)}`}
                  className="pointer-events-auto absolute flex cursor-pointer items-center justify-center rounded-full"
                  style={{
                    left: '50%',
                    top: '50%',
                    width: 118,
                    height: 118,
                    marginLeft: -59,
                    marginTop: -59,
                    border: 0,
                    background: 'rgba(255,255,255,0.92)',
                    boxShadow: '0 18px 42px rgba(2,12,28,0.32)',
                    color: '#0B2038',
                  }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.93 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                >
                  {playHovered && (
                    <span
                      aria-hidden="true"
                      className="play-pulse pointer-events-none absolute inset-0 rounded-full"
                      style={{ border: '2px solid rgba(255,255,255,0.9)' }}
                    />
                  )}
                  <motion.svg
                    aria-hidden="true"
                    width="34"
                    height="48"
                    viewBox="0 0 34 48"
                    animate={{ x: playHovered ? 3 : 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  >
                    <path d="M2 2 L32 24 L2 46 Z" fill="#0B2038" />
                  </motion.svg>
                </motion.button>

                <div
                  className="absolute"
                  style={{ left: 28, bottom: 26, width: 820 }}
                >
                  <p
                    style={{
                      fontSize: 40,
                      lineHeight: '50px',
                      fontWeight: 800,
                      letterSpacing: '0.01em',
                      color: '#FFFFFF',
                    }}
                  >
                    Episode {episodeLabel(currentEpisode.episode)}
                  </p>
                  <p
                    style={{
                      marginTop: 4,
                      fontSize: 11,
                      lineHeight: '16px',
                      fontWeight: 600,
                      letterSpacing: '0.05em',
                      color: '#DBEAFE',
                    }}
                  >
                    {currentEpisode.shortTitle} · {currentEpisode.language} ·{' '}
                    {currentEpisode.duration}
                  </p>
                </div>
                <span
                  className="absolute"
                  style={{
                    right: 26,
                    bottom: 28,
                    fontSize: 9,
                    fontWeight: 800,
                    letterSpacing: '0.13em',
                    color: 'rgba(219,234,254,0.82)',
                  }}
                >
                  CLICK TO PLAY
                </span>
              </motion.div>
            )}
          </motion.div>

          <EpisodeSidebar
            season={season}
            activeEpisode={currentEpisode}
            autoNext={autoNext}
            nextEpisode={nextEpisode}
            onPlay={playEpisode}
          />

          <p
            className="absolute"
            style={{
              left: 56,
              top: 912,
              fontSize: 9,
              lineHeight: '12px',
              fontWeight: 800,
              letterSpacing: '0.16em',
              color: '#2563EB',
            }}
          >
            MORE SEASONS
          </p>
          {otherSeasons.map((item, index) => (
            <SeasonMiniCard
              key={item.number}
              season={item}
              index={index}
              onOpen={openSeason}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const WEBSITE_CARDS = [
  {
    num: '01',
    title: 'LIGHT NOVEL',
    body: 'THE ORIGINAL STORY BY FUSE — POLITICS, WAR AND WORLD-BUILDING ACROSS 20+ VOLUMES.',
    meta: 'READ FROM VOL. 01',
    x: 1000,
    y: 220,
  },
  {
    num: '02',
    title: 'MANGA',
    body: "TAISEI KAWAKAMI'S ADAPTATION WITH EXPANDED BATTLES, DETAIL AND COMEDY.",
    meta: 'ONGOING SERIES',
    x: 1450,
    y: 220,
  },
  {
    num: '03',
    title: 'ANIME ADAPTATION',
    body: "EIGHTBIT STUDIO'S ANIME — THREE SEASONS, FILMS AND COUNTING.",
    meta: 'WATCH NOW',
    x: 1000,
    y: 430,
  },
  {
    num: '04',
    title: 'OFFICIAL LORE',
    body: 'THE TENSURA DATABASE: CHARACTERS, NATIONS, SKILLS AND TIMELINES.',
    meta: 'EXPLORE ARCHIVE',
    x: 1450,
    y: 430,
  },
];

function PortalCard({ card }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href="#website"
      onClick={(event) => event.preventDefault()}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="glass pointer-events-auto absolute block"
      style={{
        left: card.x,
        top: card.y,
        width: 420,
        height: 190,
        borderRadius: 18,
        textDecoration: 'none',
      }}
      initial={false}
      animate={{
        borderColor: hovered ? '#3B82F6' : '#60A5FA',
        boxShadow: hovered
          ? '0 22px 48px rgba(30,64,175,0.26), 0 0 30px rgba(59,130,246,0.28)'
          : '0 16px 36px rgba(30,58,138,0.18)',
      }}
      whileHover={{ y: -6 }}
      transition={{
        y: { type: 'spring', stiffness: 320, damping: 26 },
        borderColor: { duration: 0.25 },
        boxShadow: { duration: 0.3 },
      }}
    >
      <span
        className="absolute text-[#3B82F6]"
        style={{
          left: 24,
          top: 18,
          fontSize: 11,
          lineHeight: '15px',
          fontWeight: 700,
          letterSpacing: '0.06em',
        }}
      >
        {card.num}
      </span>
      <motion.span
        className="absolute text-[#3B82F6]"
        style={{
          right: 18,
          top: 8,
          fontSize: 26,
          lineHeight: '36px',
          fontWeight: 700,
        }}
        initial={false}
        animate={{ x: hovered ? 4 : 0, y: hovered ? -4 : 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      >
        ↗
      </motion.span>
      <span
        className="absolute block text-[#0B2038]"
        style={{
          left: 24,
          top: 42,
          width: 340,
          fontSize: 21,
          lineHeight: '29px',
          fontWeight: 800,
          letterSpacing: '0.01em',
        }}
      >
        {card.title}
      </span>
      <span
        className="absolute block text-[#1E293B]"
        style={{
          left: 24,
          top: 82,
          width: 344,
          fontSize: 12.5,
          lineHeight: '18px',
          fontWeight: 500,
          letterSpacing: '0.01em',
        }}
      >
        {card.body}
      </span>
      <motion.span
        className="absolute bg-[#BFDBFE]"
        style={{
          left: 24,
          top: 150,
          width: 56,
          height: 2,
          borderRadius: 1,
        }}
        initial={false}
        animate={{ width: hovered ? 84 : 56, backgroundColor: hovered ? '#3B82F6' : '#BFDBFE' }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />
      <span
        className="absolute text-[#475569]"
        style={{
          left: 24,
          top: 160,
          width: 320,
          fontSize: 10.5,
          lineHeight: '15px',
          fontWeight: 700,
          letterSpacing: '0.05em',
        }}
      >
        {card.meta}
      </span>
    </motion.a>
  );
}

function WebsitePage() {
  return (
    <>
      <Kicker x={56} y={188}>
        WORLD PORTAL
      </Kicker>

      <h2
        className="absolute text-[#0B2038]"
        style={{
          left: 56,
          top: 212,
          width: 840,
          fontSize: 44,
          lineHeight: '58px',
          fontWeight: 800,
          letterSpacing: '0.005em',
        }}
      >
        THE WORLD OF TENSURA
      </h2>

      <p
        className="absolute text-[#1E293B]"
        style={{
          left: 56,
          top: 292,
          width: 800,
          fontSize: 14.5,
          lineHeight: '23px',
          fontWeight: 500,
          letterSpacing: '0.01em',
        }}
      >
        TENSURA IS A WORLD OF MAGICULES, WHERE EVERY RACE — HUMANS, MONSTERS,
        DWARVES AND DRYADS — SHARES ONE CONTINENT AND ONE FRAGILE PEACE.
      </p>

      <p
        className="absolute text-[#1E293B]"
        style={{
          left: 56,
          top: 372,
          width: 800,
          fontSize: 14.5,
          lineHeight: '23px',
          fontWeight: 500,
          letterSpacing: '0.01em',
        }}
      >
        THE JURA TEMPEST FEDERATION IS THE BRIDGE BETWEEN THEM: A NATION BUILT
        BY RIMURU TEMPEST WHERE DIPLOMACY, TRADE AND MUTUAL RESPECT REPLACE
        WAR.
      </p>

      <div
        className="absolute bg-[#3B82F6]"
        style={{ left: 56, top: 470, width: 120, height: 3, borderRadius: 2 }}
      />

      {[
        { num: '01', label: 'NATION', left: 56 },
        { num: '07', label: 'RACES', left: 296 },
        { num: '∞', label: 'ALLIES', left: 536 },
      ].map((stat) => (
        <div key={stat.label}>
          <span
            className="absolute text-[#0B2038]"
            style={{
              left: stat.left,
              top: 496,
              fontSize: 38,
              lineHeight: '53px',
              fontWeight: 800,
              letterSpacing: '-0.02em',
            }}
          >
            {stat.num}
          </span>
          <span
            className="absolute text-[#475569] uppercase"
            style={{
              left: stat.left + 62,
              top: 518,
              fontSize: 11,
              lineHeight: '15px',
              fontWeight: 700,
              letterSpacing: '0.06em',
            }}
          >
            {stat.label}
          </span>
        </div>
      ))}

      {WEBSITE_CARDS.map((card) => (
        <PortalCard key={card.num} card={card} />
      ))}
    </>
  );
}

const CONTENT = {
  HOME: HomePage,
  ABOUT: AboutPage,
  PROFILE: ProfilePage,
  LIVE: LivePage,
  WEBSITE: WebsitePage,
};

export function PageContent({ page, onOpenImage }) {
  const Content = CONTENT[page] ?? HomePage;
  return <Content key={PAGES[page].num} onOpenImage={onOpenImage} />;
}
