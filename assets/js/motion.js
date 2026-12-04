(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = matchMedia("(hover: hover) and (pointer: fine)");
  const compact = matchMedia("(max-width: 768px)");
  const root = document.documentElement;
  const hero = document.querySelector(".hero");
  const portrait = document.querySelector(".portrait");
  const network = document.querySelector("#network");
  const role = document.querySelector("#rotating-role");
  const statement = document.querySelector("#hero-statement");
  const toggle = document.querySelector(".motion-toggle");
  const dot = document.querySelector(".pointer-dot");
  const ring = document.querySelector(".pointer-ring");
  const ringLabel = ring.querySelector("span");
  const trail = surface(document.querySelector(".pointer-trail"));
  const backdrop = surface(network);
  const spheres = [...document.querySelectorAll("[data-sphere]")].map(surface);
  const visible = new Set();
  const pointer = { x: 0, y: 0, rx: 0, ry: 0, active: false, lastParticle: 0 };
  const dust = [];
  let nodes = [];
  let paused = false;
  let frame = 0;
  let lastScene = 0;
  let rotationTimer = 0;
  let titleIndex = 0;
  const titles = ["Full Stack Software Engineer", "Enterprise Application Developer", "Cloud Application Engineer", "AI Integration Engineer", "Data Engineer"];
  const statements = ["Building Enterprise Applications.", "Engineering Intelligent Systems.", "Transforming Data Into Solutions."];

  function surface(canvas) {
    return { canvas, ctx: canvas.getContext("2d"), width: 0, height: 0, scale: 0 };
  }

  function fit(scene) {
    const { canvas, ctx } = scene;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio || 1, 1.5);
    if (!ctx || !width || !height || (width === scene.width && height === scene.height && scale === scene.scale)) return false;
    Object.assign(scene, { width, height, scale });
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    return true;
  }

  function prepareNodes() {
    const count = Math.min(desktop.matches ? 46 : 22, Math.ceil(backdrop.width / 25));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * backdrop.width, y: Math.random() * backdrop.height,
      vx: (Math.random() - .5) * .39, vy: (Math.random() - .5) * .39,
      depth: .2 + Math.random() * .8, driftX: 0, driftY: 0,
    }));
  }

  function networkScene(advance) {
    if (fit(backdrop)) prepareNodes();
    const { ctx, width, height } = backdrop;
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    const area = pointer.active ? hero.getBoundingClientRect() : null;
    const x = area ? pointer.x - area.left : -1000;
    const y = area ? pointer.y - area.top : -1000;
    nodes.forEach((node, index) => {
      if (advance) {
        const dx = node.x - x;
        const dy = node.y - y;
        const distance = Math.hypot(dx, dy);
        const push = distance > 0 && distance < 105 ? (1 - distance / 105) * .67 : 0;
        node.driftX = node.driftX * .87 + dx / (distance || 1) * push;
        node.driftY = node.driftY * .87 + dy / (distance || 1) * push;
        node.x += node.vx + node.driftX;
        node.y += node.vy + node.driftY;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
        node.x = Math.max(0, Math.min(width, node.x));
        node.y = Math.max(0, Math.min(height, node.y));
      }
      ctx.beginPath();
      ctx.arc(node.x, node.y, .6 + node.depth, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${.13 + node.depth * .44})`;
      ctx.fill();
      for (let i = index + 1; i < nodes.length; i++) {
        const neighbor = nodes[i];
        const distance = Math.hypot(node.x - neighbor.x, node.y - neighbor.y);
        if (distance >= 101) continue;
        ctx.beginPath();
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(neighbor.x, neighbor.y);
        ctx.strokeStyle = `rgba(255,255,255,${(1 - distance / 101) * .18})`;
        ctx.stroke();
      }
    });
  }

  const spherePoints = Array.from({ length: 132 }, (_, index) => {
    const y = 1 - 2 * index / 131;
    const radius = Math.sqrt(1 - y * y);
    const theta = index * Math.PI * (3 - Math.sqrt(5));
    return [Math.cos(theta) * radius, y, Math.sin(theta) * radius];
  });
  const sphereEdges = spherePoints.flatMap((point, a) => spherePoints.slice(a + 1).flatMap((other, offset) =>
    Math.hypot(point[0] - other[0], point[1] - other[1], point[2] - other[2]) < .36 ? [[a, a + offset + 1]] : []));

  function drawSphere(scene, time) {
    fit(scene);
    const { ctx, width, height } = scene;
    if (!ctx || !width || !height) return;
    const radius = Math.min(width, height) * .39;
    const cx = width * .5;
    const cy = height * .5;
    const angle = time * .00021 + (pointer.active ? (pointer.rx / innerWidth - .5) * .48 : 0);
    const tilt = .38 + (pointer.active ? (pointer.ry / innerHeight - .5) * .34 : 0);
    const ca = Math.cos(angle), sa = Math.sin(angle);
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const points = spherePoints.map(([x,y,z]) => {
      const depth = x * sa + z * ca;
      return [cx + radius * (x * ca - z * sa), cy + radius * (y * ct - depth * st), depth * ct + y * st];
    });
    ctx.clearRect(0, 0, width, height);
    for (const [start, end] of sphereEdges) {
      const [x,y,z] = points[start];
      const [nx,ny,nz] = points[end];
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.strokeStyle = `rgba(255,255,255,${(z + nz + 2) * .043 + .024})`;
      ctx.stroke();
    }
    points.forEach(([x,y,z], i) => {
      ctx.beginPath();
      ctx.arc(x, y, .6 + (z + 1) * .56 + (i % 13 === 0 ? .5 : 0), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${.23 + (z + 1) * .32})`;
      ctx.fill();
    });
    [-.5, .22, .62].forEach((lean, i) => {
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 1.25, radius * (.33 + i * .096), lean, 0, Math.PI * 2);
      ctx.strokeStyle = "#fff3";
      ctx.stroke();
      const phase = angle * (i + 2) + i * 2;
      const x = radius * 1.25 * Math.cos(phase);
      const y = radius * (.33 + i * .096) * Math.sin(phase);
      ctx.beginPath();
      ctx.arc(cx + x * Math.cos(lean) - y * Math.sin(lean), cy + x * Math.sin(lean) + y * Math.cos(lean), 2, 0, Math.PI * 2);
      ctx.fillStyle = "#fffe";
      ctx.fill();
    });
  }

  function pointerFrame(now) {
    if (!pointer.active && !dust.length) return;
    if (pointer.active) {
      pointer.rx += (pointer.x - pointer.rx) * .24;
      pointer.ry += (pointer.y - pointer.ry) * .24;
      dot.style.transform = `translate3d(${pointer.x}px,${pointer.y}px,0) translate(-50%,-50%)`;
      ring.style.transform = `translate3d(${pointer.rx}px,${pointer.ry}px,0) translate(-50%,-50%)`;
      root.style.setProperty("--spot-x", `${pointer.rx}px`);
      root.style.setProperty("--spot-y", `${pointer.ry}px`);
    }
    fit(trail);
    if (!trail.ctx) return;
    trail.ctx.clearRect(0, 0, trail.width, trail.height);
    for (let i = dust.length - 1; i >= 0; i--) {
      const sample = dust[i];
      const life = 1 - (now - sample.time) / 310;
      if (life <= 0) {
        dust.splice(i, 1);
        continue;
      }
      trail.ctx.beginPath();
      trail.ctx.arc(sample.x, sample.y, life * 2.1, 0, Math.PI * 2);
      trail.ctx.fillStyle = `rgba(255,255,255,${life * .45})`;
      trail.ctx.fill();
    }
  }

  function canAnimate() {
    return !paused && !reduced.matches && !compact.matches && !root.classList.contains("recruiter-view") && !document.hidden;
  }

  function schedule() {
    if (!frame && canAnimate()) frame = requestAnimationFrame(tick);
  }

  function tick(now) {
    frame = 0;
    if (!canAnimate()) return;
    pointerFrame(now);
    const finePointer = desktop.matches;
    if (now - lastScene >= (finePointer ? 32 : 85)) {
      lastScene = now;
      if (visible.has(hero)) networkScene(true);
      if (finePointer) spheres.forEach(scene => { if (visible.has(scene.canvas)) drawSphere(scene, now); });
    }
    const cursorMoving = pointer.active && Math.hypot(pointer.x - pointer.rx, pointer.y - pointer.ry) > .25;
    if (visible.has(hero) || (finePointer && visible.size) || cursorMoving || dust.length) schedule();
  }

  function resetPointer() {
    pointer.active = false;
    root.classList.remove("pointer-ready");
    ring.classList.remove("is-down","is-hover","has-label");
    ringLabel.textContent = "";
    dust.length = 0;
    portrait.style.removeProperty("--portrait-x");
    portrait.style.removeProperty("--portrait-y");
    trail.ctx?.clearRect(0, 0, trail.width, trail.height);
  }

  function sync() {
    const active = canAnimate();
    const animateHero = active && visible.has(hero);
    toggle.hidden = reduced.matches || compact.matches;
    hero.classList.toggle("hero-active", animateHero);
    if (!animateHero && rotationTimer) {
      clearInterval(rotationTimer);
      rotationTimer = 0;
    }
    if (!active) {
      cancelAnimationFrame(frame);
      frame = 0;
      resetPointer();
      if (!compact.matches && !root.classList.contains("recruiter-view")) {
        if (visible.has(hero)) networkScene(false);
        spheres.forEach(scene => { if (visible.has(scene.canvas)) drawSphere(scene, 4500); });
      }
      return;
    }
    if (animateHero && !rotationTimer) {
      rotationTimer = setInterval(() => {
        titleIndex++;
        role.textContent = titles[titleIndex % titles.length];
        statement.textContent = statements[titleIndex % statements.length];
        role.classList.add("role-enter");
        statement.classList.add("role-enter");
      }, 4300);
    }
    if (!desktop.matches) spheres.forEach(scene => { if (visible.has(scene.canvas)) drawSphere(scene, 4500); });
    if (visible.size) schedule();
  }

  [role,statement].forEach(el => el.addEventListener("animationend", () => el.classList.remove("role-enter")));
  toggle.addEventListener("click", () => {
    paused = !paused;
    root.classList.toggle("motion-paused", paused);
    toggle.setAttribute("aria-pressed", paused);
    toggle.textContent = paused ? "Resume motion" : "Pause motion";
    sync();
  });
  const sceneObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
    sync();
  });
  [hero, ...spheres.map(scene => scene.canvas)].forEach(el => sceneObserver.observe(el));
  new ResizeObserver(sync).observe(hero);
  reduced.addEventListener("change", sync);
  compact.addEventListener("change", sync);
  desktop.addEventListener("change", () => {
    resetPointer();
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  document.addEventListener("portfolio-motion-change", sync);
  document.addEventListener("keydown", resetPointer);
  root.addEventListener("pointerleave", resetPointer);
  window.addEventListener("blur", resetPointer);
  document.addEventListener("pointerdown", event => {
    if (pointer.active && event.pointerType === "mouse") ring.classList.add("is-down");
  });
  document.addEventListener("pointerup", () => ring.classList.remove("is-down"));
  document.addEventListener("pointermove", event => {
    if (!desktop.matches || !canAnimate() || event.pointerType !== "mouse" || event.target.closest("input,select,textarea,[contenteditable]") || (event.buttons && !event.target.closest("a,button,summary"))) {
      if (pointer.active) resetPointer();
      return;
    }
    const { clientX: x, clientY: y } = event;
    if (!pointer.active) Object.assign(pointer,{ rx: x, ry: y });
    const now = performance.now();
    if (now - pointer.lastParticle > 18 && Math.hypot(x - pointer.x, y - pointer.y) > 3) {
      dust.push({ x, y, time: now });
      if (dust.length > 20) dust.shift();
      pointer.lastParticle = now;
    }
    Object.assign(pointer,{ x,y,active: true });
    root.classList.add("pointer-ready");
    const target = event.target.closest("a,button,summary");
    const label = target?.dataset.cursor || "";
    ring.classList.toggle("is-hover", Boolean(target));
    ring.classList.toggle("has-label", Boolean(label));
    if (ringLabel.textContent !== label) ringLabel.textContent = label;
    if (visible.has(hero)) {
      portrait.style.setProperty("--portrait-x", `${(x/innerWidth - .5) * 13}px`);
      portrait.style.setProperty("--portrait-y", `${(y/innerHeight - .5) * 13}px`);
    }
    schedule();
  }, { passive:true });

  const reveal = new IntersectionObserver(entries => {
    let order = 0;
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      if (canAnimate()) {
        entry.target.style.setProperty("--reveal-delay", `${Math.min(120, order++ * 26)}ms`);
        entry.target.classList.add("is-revealed");
      }
      reveal.unobserve(entry.target);
    });
  }, { threshold: .06 });
  document.querySelectorAll(".reveal,.hero-copy").forEach(el => reveal.observe(el));
  const onscreen = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle("motion-visible",entry.isIntersecting));
  });
  document.querySelectorAll(".section,.case-study,.marquee,.ecosystem").forEach(el => onscreen.observe(el));
  const counters = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    counters.disconnect();
    if (!canAnimate()) return;
    const elements = [...entry.target.querySelectorAll("[data-count]")];
    const start = performance.now();
    function count(now) {
      const progress = canAnimate() ? Math.min(1,(now - start) / 650) : 1;
      elements.forEach(el => {
        el.textContent = String(Math.round(+el.dataset.count * (1 - (1-progress)**2))).padStart(+el.dataset.pad,"0");
      });
      if (progress < 1) requestAnimationFrame(count);
    }
    requestAnimationFrame(count);
  }, { threshold:.45 });
  counters.observe(document.querySelector(".stats"));

  document.querySelectorAll(".skill-card,.expertise-card,.capability,.timeline-card,.button-primary,.ecosystem").forEach(el => {
    el.addEventListener("pointermove", event => {
      if (!desktop.matches || !canAnimate() || event.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      el.style.setProperty("--card-x", `${x*100}%`);
      el.style.setProperty("--card-y", `${y*100}%`);
      el.style.setProperty("--card-tilt-x", `${(.5-y)*3}deg`);
      el.style.setProperty("--card-tilt-y", `${(x-.5)*3}deg`);
      el.style.setProperty("--mag-x", `${(x-.5)*7}px`);
      el.style.setProperty("--mag-y", `${(y-.5)*6}px`);
      el.style.setProperty("--orbit-turn", `${(x-.5)*12}deg`);
    }, { passive:true });
    el.addEventListener("pointerleave", () => ["--card-x","--card-y","--card-tilt-x","--card-tilt-y","--mag-x","--mag-y","--orbit-turn"].forEach(prop => el.style.removeProperty(prop)));
  });
})();
