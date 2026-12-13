import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationControls,
} from 'framer-motion';
import { EASE, PAGES } from '../site.js';

export function NavBar({ active, onNavigate }) {
  return (
    <div
      className="absolute flex items-stretch overflow-hidden"
      style={{
        left: 581,
        top: 29,
        width: 751,
        height: 57,
        background: 'rgba(11, 37, 69, 0.32)',
        boxShadow: '0 12px 34px rgba(8, 28, 54, 0.10)',
      }}
    >
      {[
        ['ABOUT', 139],
        ['PROFILE', 140],
        ['HOME', 192],
        ['LIVE', 120],
        ['WEBSITE', 160],
      ].map(([key, width]) => (
        <button
          key={key}
          type="button"
          onClick={() => onNavigate(key)}
          aria-current={active === key ? 'page' : undefined}
          className="relative flex shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-white outline-none"
          style={{
            width,
            height: 57,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '0.05em',
          }}
        >
          {active === key && (
            <motion.span
              layoutId="nav-active-pill"
              className="absolute inset-0"
              style={{ background: 'rgba(8, 28, 54, 0.55)' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            />
          )}
          <span className="relative z-10 transition-opacity hover:opacity-80">
            {key}
          </span>
        </button>
      ))}
    </div>
  );
}

export function CornerBadge({ num, label }) {
  return (
    <div
      className="absolute"
      style={{ left: 56, top: 43, width: 126, height: 140 }}
    >
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(13, 42, 79, 0.35)' }}
      />
      <div
        className="absolute inset-x-0 flex justify-center overflow-hidden"
        style={{ top: 1, height: 98 }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={num}
            initial={{ y: 62, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -62, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="block text-white"
            style={{
              fontSize: 84,
              lineHeight: '98px',
              fontWeight: 800,
              letterSpacing: '-0.05em',
            }}
          >
            {num}
          </motion.span>
        </AnimatePresence>
      </div>
      <div
        className="absolute inset-x-0"
        style={{ bottom: 11, height: 27 }}
      >
        <div
          style={{
            height: 1,
            margin: '0 15px',
            background: 'rgba(191, 219, 254, 0.5)',
          }}
        />
        <div
          className="relative overflow-hidden"
          style={{ height: 18, marginTop: 5 }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={label}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.42, ease: EASE }}
              className="block text-center uppercase"
              style={{
                fontSize: 8.5,
                lineHeight: '18px',
                fontWeight: 800,
                letterSpacing: '0.15em',
                color: '#DBEAFE',
              }}
            >
              {label}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export function BrandMark() {
  const jelly = useAnimationControls();

  const bounce = () =>
    jelly.start({
      scaleX: [1, 1.18, 0.9, 1.08, 0.96, 1],
      scaleY: [1, 0.84, 1.14, 0.94, 1.03, 1],
      rotate: [0, -5, 4, -2, 0, 0],
      transition: {
        duration: 0.8,
        ease: 'easeInOut',
        times: [0, 0.2, 0.42, 0.62, 0.82, 1],
      },
    });

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="absolute cursor-pointer"
        style={{
          left: 1608,
          top: 14,
          width: 68,
          height: 50,
          transformOrigin: '50% 75%',
        }}
        animate={jelly}
        onHoverStart={bounce}
        onTap={bounce}
      >
        <svg viewBox="0 0 68 50" className="block h-full w-full">
          <path
            d="M34 4C23 4 15 11 12 21c-2 7-3 13 0 17 4 5 12 8 22 8s18-3 22-8c3-4 2-10 0-17C53 11 45 4 34 4Z"
            fill="#C7E8FF"
          />
          <ellipse cx="26.5" cy="27" rx="2.6" ry="4" fill="#0B2A4A" />
          <ellipse cx="41.5" cy="27" rx="2.6" ry="4" fill="#0B2A4A" />
          <ellipse cx="23" cy="17.5" rx="6" ry="3" fill="#FFFFFF" opacity="0.55" />
          <path
            d="M30 37c2.4 2.2 5.6 2.2 8 0"
            fill="none"
            stroke="#0B2A4A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
      <span
        className="absolute text-white"
        style={{
          left: 1692,
          top: 18,
          width: 220,
          height: 46,
          fontSize: 36,
          lineHeight: '46px',
          fontWeight: 800,
          letterSpacing: '0.02em',
        }}
      >
        TENSURA
      </span>
    </>
  );
}

export function FloatingTag({ x, y, w, text, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, delay, ease: EASE }}
      className="pointer-events-auto absolute"
      style={{ left: x, top: y, width: w, height: 50 }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 3.6 + delay * 5,
          delay: 0.8 + delay * 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <motion.div
          className="absolute inset-0 cursor-default"
          whileHover={{ y: -7, scale: 1.055, rotate: 0.6 }}
          whileTap={{ y: -2, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 360, damping: 11 }}
        >
          <div
            className="absolute flex items-center justify-center bg-white px-2 text-center uppercase"
            style={{
              left: 0,
              top: 0,
              width: w,
              height: 44,
              color: '#0A1C33',
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: '0.01em',
              lineHeight: '44px',
              boxShadow: '0 10px 20px rgba(30, 58, 138, 0.15)',
              whiteSpace: 'nowrap',
            }}
          >
            {text}
          </div>
          <div
            className="absolute"
            style={{
              left: 0,
              top: 47,
              width: w + 8,
              height: 3,
              background: '#1E293B',
            }}
          />
          <div
            className="absolute"
            style={{
              left: w + 3,
              top: 6,
              width: 3,
              height: 43,
              background: '#1E293B',
            }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function TagLayer({ page }) {
  const tags = PAGES[page].tags;
  return (
    <div className="pointer-events-none absolute inset-0">
      <AnimatePresence mode="sync">
        <motion.div
          key={page}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0"
        >
          {tags.map((t, i) => (
            <FloatingTag
              key={`${page}-${t.text}`}
              x={t.x}
              y={t.y}
              w={t.w}
              text={t.text}
              delay={0.05 * i}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const CLOUDS = [
  {
    x: 560,
    y: 886,
    w: 840,
    h: 230,
    blur: 34,
    opacity: 1,
    bg: 'radial-gradient(50% 50% at 50% 50%, rgba(255,255,255,0.95) 0%, rgba(219,234,254,0.65) 48%, rgba(219,234,254,0) 100%)',
  },
  {
    x: 700,
    y: 928,
    w: 540,
    h: 170,
    blur: 24,
    opacity: 0.9,
    bg: 'radial-gradient(50% 50% at 50% 50%, #FFFFFF 0%, rgba(219,234,254,0.8) 50%, rgba(219,234,254,0) 100%)',
  },
  {
    x: 585,
    y: 925,
    w: 380,
    h: 130,
    blur: 22,
    opacity: 0.75,
    bg: 'radial-gradient(50% 50% at 50% 50%, #FFFFFF 0%, rgba(255,255,255,0) 100%)',
  },
  {
    x: 985,
    y: 930,
    w: 400,
    h: 130,
    blur: 22,
    opacity: 0.7,
    bg: 'radial-gradient(50% 50% at 50% 50%, #FFFFFF 0%, rgba(255,255,255,0) 100%)',
  },
  {
    x: 750,
    y: 982,
    w: 430,
    h: 70,
    blur: 16,
    opacity: 0.65,
    bg: 'radial-gradient(50% 50% at 50% 50%, #FFFFFF 0%, rgba(255,255,255,0) 100%)',
  },
  {
    x: 520,
    y: 955,
    w: 900,
    h: 120,
    blur: 32,
    opacity: 0.45,
    bg: 'radial-gradient(50% 50% at 50% 50%, rgba(147,197,253,0.55) 0%, rgba(147,197,253,0) 100%)',
  },
  {
    x: 660,
    y: 996,
    w: 600,
    h: 86,
    blur: 20,
    opacity: 0.9,
    bg: 'radial-gradient(50% 50% at 50% 50%, rgba(96,165,250,0.55) 0%, rgba(96,165,250,0) 100%)',
  },
];

export function Clouds({ offset = 0 }) {
  return (
    <motion.div
      initial={false}
      animate={{ x: offset }}
      transition={{ duration: 0.55, ease: EASE }}
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
    >
      {CLOUDS.map((cloud, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            left: cloud.x,
            top: cloud.y,
            width: cloud.w,
            height: cloud.h,
            opacity: cloud.opacity,
            background: cloud.bg,
            filter: `blur(${cloud.blur}px)`,
          }}
        />
      ))}
    </motion.div>
  );
}

export function Guides() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      fill="none"
    >
      <g stroke="#1E3A8A" strokeOpacity="0.15" strokeWidth="1.5">
        <path d="M0 1080 L1920 180" />
        <path d="M0 900 L1920 100" />
        <path d="M300 1080 L1200 0" />
        <path d="M600 1080 L1600 0" />
      </g>
      <g stroke="#FFFFFF" strokeWidth="2" fill="none">
        <path d="M0 120 L930 120" strokeOpacity="0.20" />
        <path d="M930 95 L1270 95" strokeOpacity="0.22" />
        <path d="M1270 95 L1920 95" strokeOpacity="0.22" />
        <path d="M0 900 Q 320 690 700 300" strokeOpacity="0.10" />
        <path d="M1400 0 Q 1590 190 1920 420" strokeOpacity="0.12" />
        <path d="M-40 420 Q 320 620 700 1080" strokeOpacity="0.08" />
      </g>
    </svg>
  );
}

export function BigWords({ page, parallax }) {
  const words = PAGES[page].words;
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={page}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.015 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.5, ease: EASE }}
          style={{
            x: parallax?.x,
            y: parallax?.y,
            willChange: 'transform',
          }}
        >
          {words.map((word) => (
            <img
              key={`${word.src}-${word.x}`}
              src={word.src}
              alt=""
              draggable={false}
              className="absolute select-none"
              style={{
                left: word.x,
                top: word.y,
                width: word.w,
                height: word.h,
                objectFit: word.fit,
              }}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function Character({ page, parallax }) {
  const character = PAGES[page].character;
  const [hovered, setHovered] = useState(false);

  return (
    <motion.img
      src="/assets/1-cutout.png"
      alt="Rimuru Tempest"
      draggable={false}
      initial={false}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={{
        left: character.x,
        top: character.y,
        width: character.w,
        height: character.h,
        opacity: character.opacity,
        scale: hovered ? 1.03 : 1,
        filter: hovered
          ? 'drop-shadow(0px 0px 24px rgba(96,165,250,0.85)) drop-shadow(0px 0px 60px rgba(59,130,246,0.5))'
          : 'drop-shadow(0px 0px 0px rgba(96,165,250,0)) drop-shadow(0px 0px 0px rgba(59,130,246,0))',
      }}
      transition={{
        left: { duration: 0.55, ease: EASE },
        top: { duration: 0.55, ease: EASE },
        width: { duration: 0.55, ease: EASE },
        height: { duration: 0.55, ease: EASE },
        opacity: { duration: 0.55, ease: EASE },
        scale: { type: 'spring', stiffness: 240, damping: 18 },
        filter: { duration: 0.35, ease: 'easeOut' },
      }}
      className="absolute cursor-pointer select-none"
      style={{
        objectFit: 'contain',
        x: parallax?.x,
        y: parallax?.y,
        rotateX: parallax?.rotateX,
        rotateY: parallax?.rotateY,
        transformPerspective: 1200,
        willChange: 'transform, filter',
      }}
    />
  );
}
