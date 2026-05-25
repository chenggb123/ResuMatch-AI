'use client';

import { useEffect, useRef, useState } from 'react';

export interface RadarCandidate {
  name: string;
  color: string;
  scores: number[];
}

interface RadarChartProps {
  candidates: RadarCandidate[];
  dimensions: string[];
  width?: number;
  height?: number;
}

export default function RadarChart({
  candidates,
  dimensions,
  width = 600,
  height = 380,
}: RadarChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState<boolean[]>(candidates.map(() => true));

  // Sync visible array when candidates change
  useEffect(() => {
    setVisible(candidates.map(() => true));
  }, [candidates]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cx = width / 2;
    const cy = height / 2 + 10;
    const r = Math.min(cx, cy) - 50;
    const levels = 5;
    const angleStep = (Math.PI * 2) / dimensions.length;

    ctx.clearRect(0, 0, width, height);

    // Circular grid
    for (let l = 1; l <= levels; l++) {
      const lr = (r / levels) * l;
      ctx.beginPath();
      for (let i = 0; i <= dimensions.length; i++) {
        const idx = i % dimensions.length;
        const angle = -Math.PI / 2 + idx * angleStep;
        const x = cx + lr * Math.cos(angle);
        const y = cy + lr * Math.sin(angle);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = '#E1F5EE';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Axis lines
    for (let i = 0; i < dimensions.length; i++) {
      const angle = -Math.PI / 2 + i * angleStep;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
      ctx.strokeStyle = '#C3EBDD';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Dimension labels
    const labelR = r + 24;
    for (let i = 0; i < dimensions.length; i++) {
      const angle = -Math.PI / 2 + i * angleStep;
      const x = cx + labelR * Math.cos(angle);
      const y = cy + labelR * Math.sin(angle);
      ctx.fillStyle = '#666';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(dimensions[i], x, y);
    }

    // Data polygons
    candidates.forEach((cand, ci) => {
      if (!visible[ci]) return;

      const points = cand.scores;
      ctx.beginPath();
      for (let i = 0; i <= points.length; i++) {
        const idx = i % points.length;
        const score = points[idx] / 100;
        const angle = -Math.PI / 2 + idx * angleStep;
        const x = cx + r * score * Math.cos(angle);
        const y = cy + r * score * Math.sin(angle);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = cand.color + '33';
      ctx.fill();
      ctx.strokeStyle = cand.color;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Data points
      points.forEach((score, i) => {
        const angle = -Math.PI / 2 + i * angleStep;
        const sx = cx + r * (score / 100) * Math.cos(angle);
        const sy = cy + r * (score / 100) * Math.sin(angle);
        ctx.beginPath();
        ctx.arc(sx, sy, 3, 0, Math.PI * 2);
        ctx.fillStyle = cand.color;
        ctx.fill();
      });
    });
  }, [candidates, dimensions, width, height, visible]);

  const toggleCandidate = (index: number) => {
    setVisible((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  return (
    <div>
      {candidates.length > 1 && (
        <div className="flex justify-center gap-4 mb-4" style={{ fontSize: '13px' }}>
          {candidates.map((cand, i) => (
            <label
              key={cand.name}
              className="flex items-center gap-1 cursor-pointer select-none"
            >
              <input
                type="checkbox"
                checked={visible[i] ?? true}
                onChange={() => toggleCandidate(i)}
              />
              <span style={{ color: cand.color }}>{cand.name}</span>
            </label>
          ))}
        </div>
      )}
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{ width: '100%', height: 'auto', maxWidth: `${width}px`, margin: '0 auto', display: 'block' }}
      />
    </div>
  );
}
