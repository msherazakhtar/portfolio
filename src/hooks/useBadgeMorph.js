import { useEffect } from 'react';
import createReelMorph from './createReelMorph';

export default function useBadgeMorph() {
  useEffect(() => {
    const badge = document.querySelector('.hero-social-proof-pill');
    const cards = [...document.querySelectorAll('.about-stats .stat-box')];
    const services = [...document.querySelectorAll('.services-grid .service-card')];
    const projects = [...document.querySelectorAll('.projects-grid .project-card')];
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!badge || !cards.length) return;

    const layer = document.createElement('div');
    layer.setAttribute('aria-hidden', 'true');
    layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:95;visibility:hidden;';
    const pill = badge.cloneNode(true);
    const copies = cards.map(card => card.cloneNode(true));
    [pill, ...copies].forEach(node => {
      node.classList.remove('reveal-element', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3');
      node.style.cssText = 'position:absolute;margin:0;transition:none;box-sizing:border-box;';
      layer.appendChild(node);
    });
    document.body.appendChild(layer);
    const growthLayer = layer.cloneNode(false);
    const growthCopies = services.map(service => {
      const copy = service.cloneNode(true);
      copy.style.cssText = 'position:absolute;margin:0;transition:none;overflow:hidden;pointer-events:none;';
      growthLayer.appendChild(copy);
      return copy;
    });
    document.body.appendChild(growthLayer);
    const dissolveLayer = layer.cloneNode(false);
    const dissolveCopies = services.map(service => {
      const copy = service.cloneNode(true);
      copy.style.cssText = 'position:absolute;margin:0;transition:none;overflow:hidden;';
      dissolveLayer.appendChild(copy);
      return copy;
    });
    document.body.appendChild(dissolveLayer);
    const reelMorph = createReelMorph(projects);
    const projectCopies = projects.map(project => {
      const copy = project.cloneNode(true);
      copy.inert = true;
      copy.style.cssText = 'position:absolute;margin:0;transition:none;max-width:none;overflow:hidden;';
      dissolveLayer.appendChild(copy);
      return copy;
    });
    let frame;
    [[cards, copies], [services, growthCopies], [services, dissolveCopies], [projects, projectCopies]]
      .forEach(([originals, clones]) => {
        clones.forEach((copy, index) => {
          const style = getComputedStyle(originals[index]);
          copy.style.setProperty('--card-tint', style.getPropertyValue('--card-tint'));
        });
      });
    const clamp = value => Math.max(0, Math.min(1, value));
    const blend = (a, b, progress) => a + (b - a) * progress;
    const place = (node, x, y, width, height) => {
      Object.assign(node.style, {
        left: x + 'px', top: y + 'px', width: width + 'px', height: height + 'px',
      });
    };
    const update = () => {
      frame = null;
      const source = badge.getBoundingClientRect();
      const targets = cards.map(card => card.getBoundingClientRect());
      const start = source.top + window.scrollY - 120;
      const end = targets[0].top + window.scrollY - window.innerHeight * 0.55;
      const progress = clamp((window.scrollY - start) / Math.max(1, end - start));
      const active = !motion.matches && progress > 0 && progress < 1;
      layer.style.visibility = active ? 'visible' : 'hidden';
      badge.style.opacity = !motion.matches && progress > 0 ? '0' : '';
      cards.forEach(card => {
        card.style.opacity = !motion.matches && progress < 1 ? '0' : '';
      });
      // Each destination scrubs independently so the entire grid works on narrow screens.
      const growthStart = Math.max(end + 80,
        targets[0].top + window.scrollY - window.innerHeight * 0.32);
      growthLayer.style.visibility = motion.matches ? 'hidden' : 'visible';
      services.forEach((service, index) => {
        const destination = service.getBoundingClientRect();
        const origin = targets[index % cards.length];
        const finish = Math.max(growthStart + 180,
          destination.top + window.scrollY - window.innerHeight * 0.55);
        const travel = clamp((window.scrollY - growthStart) / (finish - growthStart));
        const moving = !motion.matches && travel > 0 && travel < 1;
        service.style.opacity = !motion.matches && travel < 1 ? '0' : '';
        const copy = growthCopies[index];
        copy.style.visibility = moving ? 'visible' : 'hidden';
        if (!moving) return;
        const ease = travel * travel * (3 - 2 * travel);
        const originTop = origin.top + window.scrollY - growthStart;
        place(copy, blend(origin.left, destination.left, ease),
          blend(originTop, destination.top, ease),
          blend(origin.width, destination.width, ease),
          blend(origin.height, destination.height, ease));
        copy.style.borderRadius = '16px';
        copy.style.opacity = String(clamp(travel / 0.18));
        [...copy.children].forEach(child => {
          child.style.opacity = String(clamp((travel - 0.25) / 0.5));
        });
      });
      if (!motion.matches && window.scrollY > growthStart) {
        const fade = 1 - clamp((window.scrollY - growthStart) / 90);
        cards.forEach(card => { card.style.opacity = String(fade); });
      }
      const serviceRects = services.map(service => service.getBoundingClientRect());
      const projectRects = projects.map(project => project.getBoundingClientRect());
      if (serviceRects.length && projectRects.length) {
        const lastService = serviceRects[serviceRects.length - 1];
        const dissolveStart = Math.max(growthStart + 180,
          lastService.bottom + window.scrollY - window.innerHeight * 0.7);
        const dissolveEnd = Math.max(dissolveStart + 240,
          projectRects[0].top + window.scrollY - window.innerHeight * 0.55);
        const dissolve = clamp((window.scrollY - dissolveStart) / (dissolveEnd - dissolveStart));
        const easedDissolve = dissolve * dissolve * (3 - 2 * dissolve);
        const dissolving = !motion.matches && dissolve > 0 && dissolve < 1;
        dissolveLayer.style.visibility = dissolving ? 'visible' : 'hidden';
        if (!motion.matches && dissolve > 0) {
          services.forEach(service => { service.style.opacity = '0'; });
        }
        dissolveCopies.forEach((copy, index) => {
          const origin = serviceRects[index];
          const destination = projectRects[index % projects.length];
          const pinnedTop = origin.top + window.scrollY - dissolveStart;
          place(copy, blend(origin.left, destination.left, easedDissolve),
            blend(pinnedTop, destination.top, easedDissolve),
            blend(origin.width, destination.width, easedDissolve),
            blend(origin.height, destination.height, easedDissolve));
          copy.style.opacity = String(1 - easedDissolve);
          copy.style.filter = 'blur(' + (easedDissolve * 14) + 'px)';
        });
        projects.forEach((project, index) => {
          const destination = projectRects[index];
          const origin = serviceRects[Math.max(0, services.length - projects.length + index)];
          const pinnedTop = origin.top + window.scrollY - dissolveStart;
          const copy = projectCopies[index];
          place(copy, blend(origin.left, destination.left, easedDissolve),
            blend(pinnedTop, destination.top, easedDissolve),
            blend(origin.width, destination.width, easedDissolve),
            blend(origin.height, destination.height, easedDissolve));
          copy.style.opacity = String(easedDissolve);
          copy.style.filter = 'blur(' + ((1 - easedDissolve) * 10) + 'px)';
          project.style.opacity = motion.matches || dissolve === 1 ? '' : '0';
          project.style.pointerEvents = !motion.matches && dissolve < 1 ? 'none' : '';
        });
      }
      reelMorph.update(motion.matches);
      if (!active) return;
      const eased = progress * progress * (3 - 2 * progress);
      const split = clamp((progress - 0.25) / 0.55);
      const centerY = blend(120, targets[0].top, eased);
      place(pill, blend(source.left, targets[0].left, eased), centerY,
        source.width, source.height);
      pill.style.opacity = String(1 - clamp(progress / 0.4));
      copies.forEach((copy, index) => {
        const target = targets[index];
        place(copy, blend(source.left + source.width / 2 - target.width / 2, target.left, eased),
          blend(centerY, target.top, eased), target.width,
          blend(source.height, target.height, split));
        copy.style.opacity = String(clamp((progress - 0.15) / 0.3));
        copy.style.borderRadius = blend(28, 16, split) + 'px';
        copy.style.transform = 'none';
        [...copy.children].forEach(child => {
          child.style.opacity = String(clamp((progress - 0.4) / 0.35));
        });
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.querySelector('main'));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
      badge.style.opacity = '';
      cards.forEach(card => { card.style.opacity = ''; });
      services.forEach(service => { service.style.opacity = ''; });
      growthLayer.remove();
      projects.forEach(project => {
        project.style.opacity = '';
        project.style.filter = '';
        project.style.pointerEvents = '';
      });
      dissolveLayer.remove();
      reelMorph.cleanup();
      layer.remove();
    };
  }, []);
}
