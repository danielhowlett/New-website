export default function SiteBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-50">
      {/* Base dark → purple gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(125deg,#0b0b12_0%,#0e0b1e_40%,#161233_100%)]" />
      {/* Violet glow top-left */}
      <div className="absolute inset-0 bg-[radial-gradient(700px_circle_at_18%_-10%,rgba(124,58,237,0.20),transparent_70%)]" />
      {/* Violet/indigo glow bottom-right */}
      <div className="absolute inset-0 bg-[radial-gradient(800px_circle_at_82%_110%,rgba(99,102,241,0.16),transparent_72%)]" />
      {/* Optional subtle noise for depth */}
      <div className="absolute inset-0 opacity-[0.07] mix-blend-soft-light bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22><filter id=%22n%22 x=%220%22 y=%220%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.75%22 numOctaves=%222%22 stitchTiles=%22stitch%22/></filter><rect width=%22120%22 height=%22120%22 filter=%22url(%23n)%22 opacity=%220.25%22/></svg>')]" />
    </div>
  );
}
