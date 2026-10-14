import { useEffect, useRef } from 'react';

/** Shared date-palm background video (same as consumer hero), with palm-green grading overlay. */
export const PALM_VIDEO_SOURCES = [
  'https://videos.pexels.com/video-files/5765826/5765826-hd_1920_1080_30fps.mp4',
  'https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4',
];

const PalmVideoBackground = ({ fixed = false, opacity = 0.35 }: { fixed?: boolean; opacity?: number }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current; if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.pause(); return; }
    // Pause when off-screen / tab hidden to save CPU & battery
    const io = new IntersectionObserver(([e]) => { e.isIntersecting && !document.hidden ? v.play().catch(() => {}) : v.pause(); });
    io.observe(v);
    const onVis = () => (document.hidden ? v.pause() : v.play().catch(() => {}));
    document.addEventListener('visibilitychange', onVis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  }, []);

  return (
    <div className={`${fixed ? 'fixed' : 'absolute'} inset-0 overflow-hidden pointer-events-none -z-0`} aria-hidden>
      <video ref={ref} autoPlay muted loop playsInline preload="auto"
        className="absolute inset-0 w-full h-full object-cover" style={{ opacity }}>
        {PALM_VIDEO_SOURCES.map(s => <source key={s} src={s} type="video/mp4" />)}
      </video>
      <div className="absolute inset-0 mix-blend-multiply" style={{ background: 'hsl(var(--palm) / 0.55)' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 via-forest-deep/50 to-forest-deep/90" />
    </div>
  );
};

export default PalmVideoBackground;
