'use client';

import { useEffect, useRef } from 'react';

interface BarChartProps {
  scores: number[];
  width?: number;
  height?: number;
}

const BUCKETS = [
  { label: '90+', min: 90, color: '#7FD1AE' },
  { label: '80-89', min: 80, max: 89, color: '#C3EBDD' },
  { label: '70-79', min: 70, max: 79, color: '#FFF8E1' },
  { label: '60-69', min: 60, max: 69, color: '#EF9F27' },
  { label: '<60', max: 59, color: '#FCEBEB' },
];

export default function BarChart({ scores, width = 600, height = 260 }: BarChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const padding = { top: 24, right: 30, bottom: 44, left: 40 };
    const chartW = width - padding.left - padding.right;
    const chartH = height - padding.top - padding.bottom;

    // Compute bucket counts
    const data = BUCKETS.map((b) => {
      let count = 0;
      scores.forEach((s) => {
        if (b.min !== undefined && s >= b.min && (b.max === undefined || s <= b.max)) count++;
        else if (b.label === '<60' && s < 60) count++;
      });
      return { ...b, count };
    });

    ctx.clearRect(0, 0, width, height);

    const maxCount = Math.max(...data.map((d) => d.count), 1) * 1.3;
    const barWidth = (chartW / data.length) * 0.55;

    data.forEach((d, i) => {
      const x =
        padding.left +
        (chartW / data.length) * i +
        (chartW / data.length - barWidth) / 2;
      const barH = (d.count / maxCount) * chartH;
      const y = padding.top + chartH - barH;

      // Bar
      ctx.fillStyle = d.color;
      ctx.fillRect(x, y, barWidth, barH);

      // Count label above bar
      ctx.fillStyle = '#1A1A1A';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(`${d.count}人`, x + barWidth / 2, y - 6);

      // Bucket label below
      ctx.fillStyle = '#888';
      ctx.font = '12px sans-serif';
      ctx.textBaseline = 'top';
      ctx.fillText(d.label, x + barWidth / 2, padding.top + chartH + 8);
    });
  }, [scores, width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ width: '100%', height: 'auto', maxWidth: `${width}px`, margin: '0 auto', display: 'block' }}
    />
  );
}
