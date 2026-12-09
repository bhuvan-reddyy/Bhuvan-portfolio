// These scripts own the interactive behavior of the React-rendered sections.
// Run after React commits so each script can find its existing DOM hooks.
export async function startExistingInteractions() {
  await import("../../assets/js/main.js");
  await Promise.all([
    import("../../assets/js/motion.js"),
    import("../../assets/js/demos.js"),
    import("../../assets/js/visuals.js"),
    import("../../assets/js/h1b-cap.js"),
  ]);
  await import("../../assets/js/portfolio-ui.js");
}
