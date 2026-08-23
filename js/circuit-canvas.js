/**
 * Circuit Board Canvas Animation
 * Subtle, high-tech animated electronic circuit traces and pulsing signal nodes
 */

function initCircuitCanvas() {
  const canvas = document.getElementById('heroCircuitCanvas');
  if (!canvas) return;

  // Check if reduced motion is preferred
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ctx = canvas.getContext('2d');
  let width, height;
  let animationFrameId;

  // Resize canvas to match display size
  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
  }

  resize();
  window.addEventListener('resize', resize);

  // Circuit trace generator
  const nodes = [];
  const traces = [];
  const signals = [];

  const gridSize = 36;
  const cols = Math.floor(480 / gridSize);
  const rows = Math.floor(480 / gridSize);

  // Generate grid nodes
  for (let c = 1; c < cols; c++) {
    for (let r = 1; r < rows; r++) {
      if (Math.random() > 0.45) {
        nodes.push({
          x: c * gridSize + (Math.random() * 8 - 4),
          y: r * gridSize + (Math.random() * 8 - 4),
          radius: Math.random() > 0.8 ? 3 : 2,
          pulse: Math.random() * Math.PI,
          pulseSpeed: 0.02 + Math.random() * 0.03
        });
      }
    }
  }

  // Generate interconnecting traces
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
      if (dist < gridSize * 1.6 && Math.random() > 0.35) {
        traces.push({
          from: nodes[i],
          to: nodes[j],
          // Manhattan 90-degree routing
          midX: nodes[j].x,
          midY: nodes[i].y
        });
      }
    }
  }

  // Spawn electronic signal pulses along traces
  function spawnSignal() {
    if (traces.length === 0) return;
    const trace = traces[Math.floor(Math.random() * traces.length)];
    signals.push({
      trace: trace,
      progress: 0,
      speed: 0.012 + Math.random() * 0.015,
      color: Math.random() > 0.4 ? '#0284c7' : '#06b6d4'
    });
  }

  // Animation Loop
  let lastSignalTime = 0;

  function render(time) {
    ctx.clearRect(0, 0, width, height);

    // Draw Traces
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.12)';

    for (let i = 0; i < traces.length; i++) {
      const t = traces[i];
      ctx.beginPath();
      ctx.moveTo(t.from.x, t.from.y);
      ctx.lineTo(t.midX, t.midY);
      ctx.lineTo(t.to.x, t.to.y);
      ctx.stroke();
    }

    // Draw Nodes
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      node.pulse += node.pulseSpeed;
      const alpha = 0.2 + 0.4 * Math.sin(node.pulse);

      ctx.fillStyle = `rgba(2, 132, 199, ${alpha})`;
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fill();

      // Occasional glowing center
      if (node.radius > 2.5) {
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (!prefersReducedMotion) {
      // Spawn new signals periodically
      if (time - lastSignalTime > 250 && signals.length < 15) {
        spawnSignal();
        lastSignalTime = time;
      }

      // Update and draw Signals
      for (let i = signals.length - 1; i >= 0; i--) {
        const sig = signals[i];
        sig.progress += sig.speed;

        if (sig.progress >= 1) {
          signals.splice(i, 1);
          continue;
        }

        // Calculate position along 90-degree bend
        let currentX, currentY;
        const t = sig.trace;
        if (sig.progress < 0.5) {
          const segProgress = sig.progress * 2;
          currentX = t.from.x + (t.midX - t.from.x) * segProgress;
          currentY = t.from.y + (t.midY - t.from.y) * segProgress;
        } else {
          const segProgress = (sig.progress - 0.5) * 2;
          currentX = t.midX + (t.to.x - t.midX) * segProgress;
          currentY = t.midY + (t.to.y - t.midY) * segProgress;
        }

        // Draw glowing signal packet
        ctx.shadowBlur = 6;
        ctx.shadowColor = sig.color;
        ctx.fillStyle = sig.color;
        ctx.beginPath();
        ctx.arc(currentX, currentY, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    animationFrameId = requestAnimationFrame(render);
  }

  animationFrameId = requestAnimationFrame(render);
}

document.addEventListener('DOMContentLoaded', initCircuitCanvas);
