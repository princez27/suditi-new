import { useEffect, useRef } from 'react';

/**
 * Smooth parallax helper using requestAnimationFrame + lerp.
 * Instead of storing values in React state (which re-renders each frame),
 * we apply transforms directly to DOM nodes via refs.
 *
 * Usage:
 *   const { sectionRef, register } = useSmoothParallax();
 *   <section ref={sectionRef}>
 *     <div ref={register(0.3)} /> // moves at 30% of section progress
 *   </section>
 */
export const useSmoothParallax = (smoothing = 0.1) => {
  const sectionRef = useRef(null);
  const targetsRef = useRef([]); // [{ node, speedY, mouseX, mouseY, current }]
  const progressTargetRef = useRef(0);
  const progressCurrentRef = useRef(0);
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseCurrentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const vh = window.innerHeight;
      // progress in [-1 .. 1] across the section traversal
      const p = 1 - (rect.top + rect.height * 0.5) / (vh * 0.5 + rect.height * 0.5);
      progressTargetRef.current = Math.max(-1, Math.min(1, p));
    };

    const onMouseMove = (e) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseTargetRef.current = { x, y };
    };

    const tick = () => {
      // lerp smoothing
      progressCurrentRef.current += (progressTargetRef.current - progressCurrentRef.current) * smoothing;
      mouseCurrentRef.current.x += (mouseTargetRef.current.x - mouseCurrentRef.current.x) * smoothing;
      mouseCurrentRef.current.y += (mouseTargetRef.current.y - mouseCurrentRef.current.y) * smoothing;

      targetsRef.current.forEach(({ node, speedY, mouseX, mouseY, baseY, scale }) => {
        if (!node) return;
        const ty = progressCurrentRef.current * speedY + mouseCurrentRef.current.y * (mouseY || 0) + (baseY || 0);
        const tx = mouseCurrentRef.current.x * (mouseX || 0);
        node.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)${scale ? ` scale(${scale})` : ''}`;
      });
      rafRef.current = requestAnimationFrame(tick);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const node = sectionRef.current;
    node?.addEventListener('mousemove', onMouseMove);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', onScroll);
      node?.removeEventListener('mousemove', onMouseMove);
    };
  }, [smoothing]);

  const register = (opts) => (node) => {
    if (!node) return;
    const existing = targetsRef.current.find((t) => t.node === node);
    if (existing) {
      Object.assign(existing, opts);
    } else {
      targetsRef.current.push({ node, ...opts });
    }
    // seed initial transform so first paint isn't jumpy
    node.style.willChange = 'transform';
  };

  return { sectionRef, register };
};
