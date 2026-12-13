import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  BigWords,
  BrandMark,
  Character,
  Clouds,
  CornerBadge,
  Guides,
  NavBar,
  TagLayer,
} from './components/Chrome.jsx';
import { PageContent } from './pages/PageContent.jsx';
import { EASE, PAGES, PAGE_KEYS } from './site.js';

const getInitialPage = () => {
  if (typeof window === 'undefined') return 'HOME';
  const hash = window.location.hash.replace('#', '').toUpperCase();
  return PAGE_KEYS.includes(hash) ? hash : 'HOME';
};

function useStageScale() {
  const [scale, setScale] = useState(() => {
    if (typeof window === 'undefined') return 1;
    return Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  });

  useLayoutEffect(() => {
    const fit = () => {
      setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return scale;
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      className="absolute inset-0 z-[80] flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.18, ease: 'easeOut' },
      }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      onPointerMove={(event) => event.stopPropagation()}
    >
      <div
        className="absolute inset-0"
        style={{
          background: 'rgba(5, 20, 40, 0.78)',
          backdropFilter: 'blur(9px)',
          WebkitBackdropFilter: 'blur(9px)',
        }}
      />
      <motion.figure
        className="relative m-0"
        style={{ width: 760 }}
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{
          opacity: 0,
          scale: 0.95,
          y: 12,
          transition: { duration: 0.18, ease: 'easeOut' },
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="relative overflow-hidden"
          style={{
            borderRadius: 26,
            border: '2px solid rgba(255,255,255,0.85)',
            boxShadow: '0 40px 100px rgba(2, 12, 28, 0.55)',
            background: '#081C36',
          }}
        >
          <img
            src={item.src}
            alt={item.title}
            draggable={false}
            className="block w-full select-none"
            style={{ height: 760, objectFit: 'cover' }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,28,54,0) 55%, rgba(8,28,54,0.85) 100%)',
            }}
          />
          <div className="absolute bottom-6 left-7 right-7">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#BFDBFE]"
              style={{ lineHeight: '16px' }}
            >
              TENSURA ARCHIVE
            </p>
            <p
              className="mt-1 text-[30px] font-extrabold text-white"
              style={{ lineHeight: '38px', letterSpacing: '0.01em' }}
            >
              {item.title}
            </p>
            <p
              className="mt-1 text-[12px] font-medium uppercase tracking-[0.08em] text-[#DBEAFE]"
              style={{ lineHeight: '18px' }}
            >
              {item.meta}
            </p>
          </div>
        </div>

        <motion.button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute flex cursor-pointer items-center justify-center rounded-full text-[#0B2038]"
          style={{
            right: -18,
            top: -18,
            width: 46,
            height: 46,
            border: 'none',
            background: '#FFFFFF',
            boxShadow: '0 12px 28px rgba(2, 12, 28, 0.35)',
            fontSize: 24,
            lineHeight: '46px',
            fontWeight: 800,
          }}
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        >
          ×
        </motion.button>
      </motion.figure>
    </motion.div>
  );
}

export default function App() {
  const [page, setPage] = useState(getInitialPage);
  const [lightbox, setLightbox] = useState(null);
  const scale = useStageScale();
  const stageRef = useRef(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 110, damping: 20, mass: 0.5 });
  const smoothY = useSpring(rawY, { stiffness: 110, damping: 20, mass: 0.5 });

  const characterX = useTransform(smoothX, [-1, 1], [-24, 24]);
  const characterY = useTransform(smoothY, [-1, 1], [-16, 16]);
  const characterRotX = useTransform(smoothY, [-1, 1], [2.4, -2.4]);
  const characterRotY = useTransform(smoothX, [-1, 1], [-4.5, 4.5]);
  const wordX = useTransform(smoothX, [-1, 1], [8, -8]);
  const wordY = useTransform(smoothY, [-1, 1], [5, -5]);

  const parallax = {
    x: characterX,
    y: characterY,
    rotateX: characterRotX,
    rotateY: characterRotY,
  };
  const wordParallax = { x: wordX, y: wordY };

  const handlePointerMove = useCallback(
    (event) => {
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      rawX.set(Math.max(-1, Math.min(1, nx)));
      rawY.set(Math.max(-1, Math.min(1, ny)));
    },
    [rawX, rawY],
  );

  const resetPointer = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const navigate = (next) => {
    if (!PAGES[next] || next === page) return;
    setPage(next);
    setLightbox(null);
    window.history.replaceState(null, '', `#${next.toLowerCase()}`);
  };

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace('#', '').toUpperCase();
      if (PAGES[hash]) setPage(hash);
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    document.title = `Rimuru Tempest — ${page}`;
  }, [page]);

  useEffect(() => {
    const assets = [
      '/assets/1-cutout.png',
      '/assets/2.jpeg',
      '/assets/3.jpeg',
      '/assets/4.jpeg',
      '/assets/giant-RIMURU.png',
      '/assets/giant-TEMPEST.png',
      '/assets/giant-FEDERATION.png',
      '/assets/giant-ULTIMATE-vertical.png',
      '/assets/giant-STREAMING.png',
      '/assets/giant-PORTAL.png',
    ];
    assets.forEach((src) => {
      const image = new Image();
      image.src = src;
    });
  }, []);

  const config = PAGES[page];

  return (
    <main className="flex h-[100svh] w-screen items-center justify-center overflow-hidden bg-[#4a90e2]">
      <div
        ref={stageRef}
        className="stage-bg relative shrink-0 overflow-hidden"
        style={{
          width: 1920,
          height: 1080,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          boxShadow: '0 40px 120px rgba(8, 28, 54, 0.35)',
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
      >
        <Guides />
        <BigWords page={page} parallax={wordParallax} />
        <Clouds offset={config.cloudOffset} />
        <Character page={page} parallax={parallax} />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={page}
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.42, ease: EASE }}
          >
            <PageContent page={page} onOpenImage={setLightbox} />
          </motion.div>
        </AnimatePresence>

        <TagLayer page={page} />
        <NavBar active={page} onNavigate={navigate} />
        <CornerBadge num={config.num} label={config.corner} />
        <BrandMark />

        <AnimatePresence>
          {lightbox && (
            <Lightbox item={lightbox} onClose={() => setLightbox(null)} />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
