

import { useEffect, useRef } from 'react';

const ParticleField = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    const particles = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 1,
      dx: (Math.random() - 0.5) * 0.7,
      dy: (Math.random() - 0.5) * 0.7,
    }));
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 2 * Math.PI);
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.shadowColor = '#a78bfa';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      animationId = requestAnimationFrame(animate);
    }
    animate();
    return () => cancelAnimationFrame(animationId);
  }, []);
  return <canvas ref={canvasRef} width={320} height={120} className="w-full h-32 rounded bg-transparent" />;
};

const RightPanel = () => (
  <div className="relative z-10 w-full max-w-2xl mx-auto h-full flex flex-col justify-between rounded-3xl overflow-hidden glass-card bg-white/15 border border-white/15 p-6 md:p-8 space-y-6 md:space-y-8">
    <h2 className="text-lg font-bold text-white mb-2 drop-shadow">Now Playing / Visualizer</h2>
    <p className="text-white/80 text-sm">Extra info, visualizations, or recommendations.</p>
    <div className="flex-1 flex flex-col justify-center items-center mt-4">
      <ParticleField />
    </div>
  </div>
);
export default RightPanel;
