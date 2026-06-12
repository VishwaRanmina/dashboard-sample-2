export function BackgroundOrbs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Deep gradient base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.22_0.06_264)_0%,oklch(0.13_0.05_264)_55%,oklch(0.1_0.04_264)_100%)]" />

      {/* Gold orb */}
      <div className="animate-orb absolute -top-32 left-[8%] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.28),transparent_70%)] blur-3xl" />

      {/* Blue orb */}
      <div
        className="animate-orb absolute top-1/3 right-[5%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(70,110,220,0.22),transparent_70%)] blur-3xl"
        style={{ animationDelay: "-6s" }}
      />

      {/* Soft gold orb bottom */}
      <div
        className="animate-orb absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(243,229,171,0.16),transparent_70%)] blur-3xl"
        style={{ animationDelay: "-12s" }}
      />

      {/* Subtle grain/vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,oklch(0.1_0.04_264_/_0.6)_100%)]" />
    </div>
  )
}
