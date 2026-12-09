export default function PageEffects() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true"></div>
      <div className="pointer-spotlight" aria-hidden="true"></div>
      <canvas className="pointer-trail" aria-hidden="true"></canvas>
      <div className="pointer-dot" aria-hidden="true"></div>
      <div className="pointer-ring" aria-hidden="true">
        <span></span>
      </div>
    </>
  );
}
