(() => {
  const dialog = document.querySelector(".image-dialog");
  const triggers = [...document.querySelectorAll("[data-lightbox]")];
  const closeButton = dialog.querySelector(".image-dialog-close");
  const heading = dialog.querySelector("h2");
  const enlarged = dialog.querySelector("img");
  const caption = dialog.querySelector("figcaption");
  const pointer = matchMedia("(hover:hover) and (pointer:fine)");
  const reduced = matchMedia("(prefers-reduced-motion:reduce)");
  let returnFocus;

  const appear = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("is-visual-visible");
      appear.unobserve(target);
    }
  }, { threshold: .18 });

  for (const trigger of triggers) {
    appear.observe(trigger.closest("figure"));
    trigger.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || typeof dialog.showModal !== "function") return;
      event.preventDefault();
      returnFocus = trigger;
      const thumbnail = trigger.querySelector("img");
      heading.textContent = trigger.dataset.lightbox;
      caption.textContent = trigger.closest("figure").querySelector("figcaption").textContent.trim();
      enlarged.src = trigger.href;
      enlarged.alt = thumbnail.alt;
      dialog.showModal();
    });

    const variableNames = ["--visual-x", "--visual-y", "--visual-light-x", "--visual-light-y"];
    trigger.addEventListener("pointermove", event => {
      if (!pointer.matches || reduced.matches || document.documentElement.classList.contains("motion-paused") || event.pointerType !== "mouse") return;
      const bounds = trigger.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      const values = [`${(.5 - y) * 4}deg`, `${(x - .5) * 4}deg`, `${x * 100}%`, `${y * 100}%`];
      variableNames.forEach((name, index) => trigger.style.setProperty(name, values[index]));
    }, { passive: true });
    trigger.addEventListener("pointerleave", () => variableNames.forEach(name => trigger.style.removeProperty(name)));
  }

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => returnFocus?.focus({ preventScroll: true }));

  document.querySelectorAll(".diagram details,.pipeline details").forEach(node => {
    const description = node.querySelector(".detail-body");
    if (description) node.querySelector("summary").title = description.textContent.trim();
  });
})();
