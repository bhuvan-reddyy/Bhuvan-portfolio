import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import App from "./App.jsx";
import { startPageMotion } from "./features/motion/pageMotion.js";
import { startExistingInteractions } from "./site/startExistingInteractions.js";

document.documentElement.classList.toggle(
  "portfolio-mobile",
  matchMedia("(max-width: 768px)").matches,
);

const root = createRoot(document.getElementById("root"));
flushSync(() => root.render(<App />));
startExistingInteractions().then(() => {
  const target = document.getElementById(location.hash.slice(1));
  if (target && !target.closest("dialog")) {
    target.scrollIntoView({ behavior: "instant" });
  }
  startPageMotion();
});
