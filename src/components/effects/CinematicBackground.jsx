export default function CinematicBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* Main gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#120b2a] via-[#090011] to-black" />

      {/* Purple glow */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full" />

      {/* Bottom glow */}
      <div className="absolute bottom-[-20%] right-0 w-[400px] h-[400px] bg-fuchsia-500/10 blur-[120px] rounded-full" />

      {/* Ambient overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />

    </div>
  );
}