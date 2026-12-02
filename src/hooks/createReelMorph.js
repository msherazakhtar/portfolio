// Updated by the shared scroll frame after the case-study entrance.
export default function createReelMorph(projects) {
  const badge = document.querySelector('.instagram-brand-pill');
  const reels = [...document.querySelectorAll('.vertical-reel-card')];
  const layer = document.createElement('div');
  layer.setAttribute('aria-hidden', 'true');
  layer.inert = true;
  layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:95;';
  const clone = element => {
    const copy = element.cloneNode(true);
    copy.style.cssText = 'position:absolute;margin:0;transition:none;min-height:0;max-width:none;overflow:hidden;visibility:hidden;';
    const style = getComputedStyle(element);
    copy.style.setProperty('--card-tint', style.getPropertyValue('--card-tint'));
    copy.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
    layer.appendChild(copy);
    return copy;
  };
  const outgoing = projects.map(clone);
  const pill = clone(badge);
  const incoming = reels.map(clone);
  document.body.appendChild(layer);
  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = value => value * value * (3 - 2 * value);
  const place = (node, from, to, progress) => {
    for (const key of ['left', 'top', 'width', 'height']) {
      node.style[key] = (from[key] + (to[key] - from[key]) * progress) + 'px';
    }
  };
  return {
    update(reduced) {
      const sources = projects.map(project => project.getBoundingClientRect());
      const target = badge.getBoundingClientRect();
      const destinations = reels.map(reel => reel.getBoundingClientRect());
      const start = Math.max(...sources.map(rect => rect.bottom)) + window.scrollY - window.innerHeight * 0.75;
      const end = Math.max(start + 200, target.top + window.scrollY - window.innerHeight * 0.38);
      const progress = reduced ? 0 : clamp((window.scrollY - start) / (end - start));
      const merge = ease(progress);
      const splitStart = end + 60;
      layer.style.visibility = reduced ? 'hidden' : 'visible';
      outgoing.forEach((copy, index) => {
        const source = sources[index];
        const pinned = { left: source.left, top: source.top + window.scrollY - start, width: source.width, height: source.height };
        copy.style.visibility = !reduced && progress > 0 && progress < 1 ? 'visible' : 'hidden';
        place(copy, pinned, target, merge);
        copy.style.opacity = String(1 - merge);
        copy.style.borderRadius = (16 + merge * 24) + 'px';
        if (progress > 0) projects[index].style.opacity = '0';
      });
      pill.style.visibility = !reduced && progress > 0 && progress < 1 ? 'visible' : 'hidden';
      place(pill, target, target, 1);
      pill.style.opacity = String(merge);
      badge.style.opacity = !reduced && (progress < 1 || window.scrollY > splitStart) ? '0' : '';
      destinations.forEach((destination, index) => {
        const finish = Math.max(splitStart + 240, destination.top + window.scrollY - window.innerHeight * 0.3);
        const split = reduced ? 0 : clamp((window.scrollY - splitStart) / (finish - splitStart));
        const copy = incoming[index];
        copy.style.visibility = !reduced && split > 0 && split < 1 ? 'visible' : 'hidden';
        const pinned = { left: target.left, top: target.top + window.scrollY - splitStart, width: target.width, height: target.height };
        place(copy, pinned, destination, ease(split));
        copy.style.opacity = String(clamp(split * 4));
        copy.style.borderRadius = (40 - 24 * ease(split)) + 'px';
        reels[index].style.opacity = reduced || split === 1 ? '' : '0';
      });
    },
    cleanup() {
      badge.style.opacity = '';
      reels.forEach(reel => { reel.style.opacity = ''; });
      layer.remove();
    },
  };
}
