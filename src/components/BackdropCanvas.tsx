/** Warm gradient backdrop for the sections below the hero. */
export function BackdropCanvas() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="page-gradient">
        <span className="page-gradient-bloom page-gradient-bloom-a" />
        <span className="page-gradient-bloom page-gradient-bloom-b" />
        <span className="page-gradient-bloom page-gradient-bloom-c" />
        <span className="page-gradient-bloom page-gradient-bloom-d" />
        <span className="page-gradient-vignette" />
      </div>
    </div>
  )
}
