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
  for (let r = 0.08; r <= 1.0; r += 0.055) {
    const n = Math.round(r * 120);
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
    const n = Math.round(420 * h);
    for (let i = 0; i < n; i++) {
      const y = Math.round((rand() * h) / 0.045) * 0.045;
      const side = Math.floor(rand() * 4);
      const t = rand() * 2 - 1;
      if (side === 0) pts.push([bx - w / 2, y, bz + (t * d) / 2]);
      else if (side === 1) pts.push([bx + w / 2, y, bz + (t * d) / 2]);
      else if (side === 2) pts.push([bx + (t * w) / 2, y, bz - d / 2]);
      else pts.push([bx + (t * w) / 2, y, bz + d / 2]);
    }
    for (let i = 0; i < 60; i++) pts.push([bx + (rand() - 0.5) * w, h, bz + (rand() - 0.5) * d]);
  }
  // trees
  for (const [tx, tz] of [[0.05, 0.2], [-0.25, 0.45], [0.15, 0.6]]) {
    for (let i = 0; i < 90; i++) {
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
    let visible = true;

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
      const blend = styles.getPropertyValue('--cloud-blend').trim() || 'source-over';
      // colour by height, like a LiDAR elevation plot
      const colourFor = (y) => (y < 0.02 ? stops[0] : stops[Math.min(3, 1 + Math.floor((y / 1.05) * 3))]);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = blend;
      const scale = Math.min(w * 0.62, h) * 0.56;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const tilt = 0.55;
      const projected = points.map(([x, y, z]) => {
        const rx = x * cos - z * sin;
        const rz = x * sin + z * cos;
        const ry = y - 0.35;
        const yy = ry * Math.cos(tilt) - rz * Math.sin(tilt);
        const zz = ry * Math.sin(tilt) + rz * Math.cos(tilt);
        const p = 2.6 / (2.6 + zz);
        const cx = w > 820 ? w * 0.56 : w / 2;
        return [cx + rx * scale * p, h * (w > 820 ? 0.47 : 0.24) - yy * scale * p, zz, y];
      });
      projected.sort((a, b) => b[2] - a[2]);
      for (const [px, py, zz, y] of projected) {
        ctx.globalAlpha = 0.45 + 0.5 * (1 - (zz + 1) / 2);
        ctx.fillStyle = colourFor(y);
        ctx.fillRect(px, py, 2.2, 2.2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    const tick = () => {
      if (visible) {
        angle += 0.0025;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };

    resize();
    draw();
    if (!reduce) frame = requestAnimationFrame(tick);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(canvas);
    const onResize = () => {
      resize();
      draw();
    };
    window.addEventListener('resize', onResize);
    const themeWatcher = new MutationObserver(draw);
    themeWatcher.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      themeWatcher.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={ref} className="point-cloud" aria-hidden="true" />;
}
