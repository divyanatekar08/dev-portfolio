import { useEffect, useRef } from 'react';

// A small city block drawn as a slowly turning LiDAR-style point cloud.
function buildPoints() {
  const pts = [];
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  // ground: concentric scan rings around the scanner, as a terrestrial LiDAR sees it
  for (let r = 0.08; r <= 1.0; r += 0.045) {
    const n = Math.round(r * 170);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rand() * 0.02;
      pts.push([r * Math.cos(a), 0, r * Math.sin(a)]);
    }
  }
  // buildings: [x, z, width, depth, height]
  const blocks = [
    [-0.62, -0.55, 0.32, 0.3, 0.75],
    [-0.15, -0.6, 0.28, 0.26, 1.05],
    [0.42, -0.5, 0.36, 0.34, 0.6],
    [-0.6, 0.35, 0.3, 0.38, 0.5],
    [0.5, 0.45, 0.3, 0.3, 0.85],
  ];
  for (const [bx, bz, w, d, h] of blocks) {
    const n = Math.round(1100 * h);
    for (let i = 0; i < n; i++) {
      const y = Math.round((rand() * h) / 0.045) * 0.045;
      const side = Math.floor(rand() * 4);
      const t = rand() * 2 - 1;
      if (side === 0) pts.push([bx - w / 2, y, bz + (t * d) / 2]);
      else if (side === 1) pts.push([bx + w / 2, y, bz + (t * d) / 2]);
      else if (side === 2) pts.push([bx + (t * w) / 2, y, bz - d / 2]);
      else pts.push([bx + (t * w) / 2, y, bz + d / 2]);
    }
    for (let i = 0; i < 150; i++) pts.push([bx + (rand() - 0.5) * w, h, bz + (rand() - 0.5) * d]);
  }
  // trees
  for (const [tx, tz] of [[0.05, 0.2], [-0.25, 0.45], [0.15, 0.6]]) {
    for (let i = 0; i < 170; i++) {
      const a = rand() * Math.PI * 2;
      const b = Math.acos(rand() * 2 - 1);
      const r = 0.1 + rand() * 0.02;
      pts.push([tx + r * Math.sin(b) * Math.cos(a), 0.28 + r * Math.cos(b), tz + r * Math.sin(b) * Math.sin(a)]);
    }
  }
  return pts;
}

export default function PointCloud() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const points = buildPoints();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let angle = 0.6;
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const styles = getComputedStyle(canvas);
      const stops = ['--cloud-1', '--cloud-2', '--cloud-3', '--cloud-4'].map(
        (v, i) => styles.getPropertyValue(v).trim() || ['#3b528b', '#21918c', '#5ec962', '#fde725'][i],
      );
      // colour by height, like a LiDAR elevation plot
      const colourFor = (y) => (y < 0.02 ? stops[0] : stops[Math.min(3, 1 + Math.floor((y / 1.05) * 3))]);
      ctx.clearRect(0, 0, w, h);
      const wide = w > 860;
      const scrolled = Math.min(1, window.scrollY / (h * 0.7));
      const photo = document.querySelector('.hero-photo')?.getBoundingClientRect();
      // beside the photo, not behind it
      const mid = photo ? photo.left + photo.width / 2 + (wide ? w * 0.15 : w * 0.4) : w * 0.85;
      const base = photo ? photo.top + window.scrollY + photo.height / 2 + (wide ? h * 0.15 : 0) : h / 2;
      const depth = window.scrollY / Math.max(1, document.documentElement.scrollHeight - h);
      const fade = 1 - 0.82 * scrolled;
      const dot = 1.8;
      const scale = wide ? Math.min(w * 0.265, h * 0.5) : w * 0.5;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const tilt = 0.5 + 0.9 * depth; // street view at the top, plan view at the end
      const projected = points.map(([x, y, z]) => {
        const rx = x * cos - z * sin;
        const rz = x * sin + z * cos;
        const ry = y - 0.35;
        const yy = ry * Math.cos(tilt) - rz * Math.sin(tilt);
        const zz = ry * Math.sin(tilt) + rz * Math.cos(tilt);
        const p = 2.6 / (2.6 + zz);
        const cy = base + (h / 2 - base) * scrolled;
        return [mid + rx * scale * p, cy - yy * scale * p, zz, y];
      });
      projected.sort((a, b) => b[2] - a[2]);
      for (const [px, py, zz, y] of projected) {
        // small screens: dots soften around the photo, so it reads as in front of the scan
        const gap = !wide && photo ? Math.hypot(px - photo.left - photo.width / 2, py - photo.top - photo.height / 2) - photo.width / 2 : 99;
        const clear = gap > 34 ? 1 : gap > 0 ? 0.12 + 0.88 * (gap / 34) ** 2 : 0.5;
        ctx.globalAlpha = Math.max(0, clear * fade * (0.35 + 0.5 * (1 - (zz + 1) / 2)));
        ctx.fillStyle = colourFor(y);
        ctx.fillRect(px, py, dot, dot);
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      angle += 0.0018;
      draw();
      frame = requestAnimationFrame(tick);
    };

    resize();
    draw();
    if (!reduce) frame = requestAnimationFrame(tick);

    const onResize = () => {
      resize();
      draw();
    };
    window.addEventListener('resize', onResize);
    if (reduce) window.addEventListener('scroll', draw, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', draw);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={ref} className="point-cloud" aria-hidden="true" />;
}
