import React, { useEffect, useRef } from 'react';

export default function BackgroundAnimation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle Configuration
    const particleCount = 120; // Increased density
    const particles = [];
    const maxDistance = 130; // Better connection range
    const fov = 350; // Field of view depth factor

    // Mouse Interaction
    const mouse = { x: null, y: null, radius: 180 };

    // Angular rotation increments per frame (increased for noticeable speed)
    const angleX = 0.0018; // 3x speed increase
    const angleY = 0.0015;
    const angleZ = 0.0012;

    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);
    const cosY = Math.cos(angleY);
    const sinY = Math.sin(angleY);
    const cosZ = Math.cos(angleZ);
    const sinZ = Math.sin(angleZ);

    // Gold, Navy, and Accent Colors for nodes
    const colors = [
      'rgba(212, 175, 55, ', // Gold
      'rgba(58, 134, 200, ', // Navy Blue
      'rgba(197, 168, 128, ' // Platinum
    ];

    // Generate random particles in a 3D space with drift speeds
    for (let i = 0; i < particleCount; i++) {
      const colorIndex = Math.random() < 0.5 ? 0 : Math.random() < 0.85 ? 1 : 2;
      particles.push({
        x: (Math.random() - 0.5) * width * 1.3,
        y: (Math.random() - 0.5) * height * 1.3,
        z: (Math.random() - 0.5) * fov,
        vx: (Math.random() - 0.5) * 1.4 + (Math.random() < 0.5 ? 0.3 : -0.3), // Clear directional drift
        vy: (Math.random() - 0.5) * 1.4 + (Math.random() < 0.5 ? 0.3 : -0.3),
        vz: (Math.random() - 0.5) * 0.8,
        r: Math.random() * 2.2 + 1.0, // Slightly larger grains for visibility
        color: colors[colorIndex]
      });
    }

    // 3D Rotation matrices
    const rotateX = (p) => {
      const y1 = p.y * cosX - p.z * sinX;
      const z1 = p.z * cosX + p.y * sinX;
      p.y = y1;
      p.z = z1;
    };

    const rotateY = (p) => {
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;
      p.x = x1;
      p.z = z1;
    };

    const rotateZ = (p) => {
      const x1 = p.x * cosZ - p.y * sinZ;
      const y1 = p.y * cosZ + p.x * sinZ;
      p.x = x1;
      p.y = y1;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      // Fluid movement trails
      ctx.fillStyle = 'rgba(7, 9, 19, 0.2)';
      ctx.fillRect(0, 0, width, height);

      const projected = [];

      // Update, rotate, and project 3D coordinates to 2D screen coordinates
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        
        // Active floating drift
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // Wrap around boundaries (relative to local space centering)
        const wrapMargin = 200;
        if (p.x > width / 2 + wrapMargin) p.x = -width / 2 - wrapMargin;
        if (p.x < -width / 2 - wrapMargin) p.x = width / 2 + wrapMargin;
        
        if (p.y > height / 2 + wrapMargin) p.y = -height / 2 - wrapMargin;
        if (p.y < -height / 2 - wrapMargin) p.y = height / 2 + wrapMargin;

        if (p.z > fov / 2) p.z = -fov / 2;
        if (p.z < -fov / 2) p.z = fov / 2;

        // Apply 3D rotations
        rotateX(p);
        rotateY(p);
        rotateZ(p);

        // Keep zOffset positive
        const zOffset = p.z + fov;
        if (zOffset <= 0) continue;

        const scale = fov / zOffset;
        let x2d = p.x * scale + width / 2;
        let y2d = p.y * scale + height / 2;

        // Apply interactive mouse force
        if (mouse.x !== null && mouse.y !== null) {
          const dx = x2d - mouse.x;
          const dy = y2d - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            const angle = Math.atan2(dy, dx);
            x2d += Math.cos(angle) * force * 20;
            y2d += Math.sin(angle) * force * 20;
          }
        }

        projected.push({ 
          x: x2d, 
          y: y2d, 
          z: p.z, 
          r: p.r * scale,
          color: p.color
        });
      }

      // Draw connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            // Connection opacity maps to proximity
            const alpha = (1 - dist / maxDistance) * 0.12;
            ctx.strokeStyle = `rgba(212, 175, 55, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw 3D nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        
        // Nodes further back (smaller z) appear dimmer
        const normZ = (p.z + fov / 2) / fov;
        const alpha = Math.min(Math.max(normZ, 0.2), 0.85);
        
        ctx.fillStyle = p.color + `${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(p.r, 0.4), 0, Math.PI * 2);
        ctx.fill();

        // Canvas shadow glow for bright foreground gold particles
        if (p.color.includes('212') && alpha > 0.6) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = 'rgba(212, 175, 55, 0.45)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0; // Reset
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      <canvas 
        ref={canvasRef} 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: -2,
          pointerEvents: 'none'
        }}
      />
      <div className="bg-grid-overlay"></div>
    </>
  );
}
