import React, {useEffect, useRef, useState} from 'react';

function parse(value) {
  const s = String(value ?? '').trim();
  const m = s.match(/^([+\-~≈]?\s*)(\d[\d,\s]*(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const num = parseFloat(m[2].replace(/[\s,]/g, ''));
  if (!Number.isFinite(num)) return null;
  return {prefix: (m[1] || '').trim(), num, suffix: (m[3] || '').trim()};
}

// Count-up "motion graphics" number. Animates from 0 to the target when scrolled
// into view; respects prefers-reduced-motion. Non-numeric values render as-is.
export function AnimatedNumber({value, duration = 1600}) {
  const ref = useRef(null);
  const parsed = parse(value);
  const [shown, setShown] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    started.current = false;
    const target = parse(value);
    const node = ref.current;
    if (!node || !target) return;

    const reduced = typeof window !== 'undefined'
      && window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) { setShown(target.num); return; }

    setShown(0);
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (entries.some(e => e.isIntersecting) && !started.current) {
        started.current = true;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
          setShown(Math.round(eased * target.num));
          if (p < 1) { raf = requestAnimationFrame(tick); }
          else { setShown(target.num); }
        };
        raf = requestAnimationFrame(tick);
      }
    }, {threshold: 0.35});

    io.observe(node);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, duration]);

  if (!parsed) return <span ref={ref}>{value}</span>;

  const display = new Intl.NumberFormat('en-US').format(shown);
  return (
    <span ref={ref} className="animated-number">
      <bdi dir="ltr">{parsed.prefix}{display}{parsed.suffix}</bdi>
    </span>
  );
}
