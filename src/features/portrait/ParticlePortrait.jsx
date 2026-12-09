import { useEffect, useRef, useState } from "react";
import { createPortraitScene } from "./particleRenderer.js";
import "./particle-portrait.css";

export default function ParticlePortrait({ replay }) {
  const canvas = useRef(null);
  const image = useRef(null);
  const controller = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const compact = matchMedia("(max-width: 768px)");
    const root = document.documentElement;
    let scene;
    let frame = 0;
    let hasPlayed = false;
    let dimensions;

    function mayAnimate() {
      return (
        !document.hidden &&
        !preference.matches &&
        !root.matches(".motion-paused, .recruiter-view")
      );
    }

    function finish() {
      cancelAnimationFrame(frame);
      scene?.draw(1);
    }

    function play() {
      if (!scene || !mayAnimate()) return;
      cancelAnimationFrame(frame);
      let start;
      function step(time) {
        start ??= time;
        const progress = Math.min(1, (time - start) / 1900);
        scene.draw(progress);
        if (progress < 1) frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
    }

    function layout() {
      if (!image.current.naturalWidth) return;
      const size = `${canvas.current.clientWidth}:${canvas.current.clientHeight}:${compact.matches}`;
      if (size === dimensions) return;
      dimensions = size;
      cancelAnimationFrame(frame);
      try {
        scene = createPortraitScene(
          canvas.current,
          image.current,
          compact.matches,
        );
      } catch {
        scene = null;
      }
      if (!scene) {
        setReady(false);
        return;
      }
      setReady(true);
      if (
        !hasPlayed &&
        mayAnimate() &&
        (!location.hash || location.hash === "#hero")
      ) {
        play();
      } else {
        scene.draw(1);
      }
      hasPlayed = true;
    }

    function sync() {
      if (!mayAnimate()) finish();
    }

    controller.current = { play };
    const resize = new ResizeObserver(layout);
    resize.observe(canvas.current);
    const changes = new MutationObserver(sync);
    changes.observe(root, { attributes: true, attributeFilter: ["class"] });
    const photo = image.current;
    photo.addEventListener("load", layout);
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    layout();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      changes.disconnect();
      photo.removeEventListener("load", layout);
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      controller.current = null;
    };
  }, []);

  useEffect(() => {
    if (replay) controller.current?.play();
  }, [replay]);

  return (
    <figure className="portrait particle-portrait" data-portrait-ready={ready}>
      <img
        ref={image}
        className="portrait-source"
        src="assets/img/bhuvan-headshot-480.webp"
        alt="Bhuvan Sai Reddy wearing a navy suit and tie"
        width="480"
        height="409"
        fetchPriority="high"
      />
      <canvas ref={canvas} className="portrait-particles" aria-hidden="true" />
    </figure>
  );
}
