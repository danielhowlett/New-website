import React from "react";
import PixelBlast from "../ui/PixelBlast/PixelBlast";

const PixelBlastBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <PixelBlast
        variant="square"
        pixelSize={4}
        color="#B19EEF"
        patternScale={2}
        patternDensity={0.8}
        enableRipples={true}
        rippleIntensityScale={0.5}
        rippleThickness={0.15}
        rippleSpeed={0.4}
        edgeFade={0.3}
        speed={0.3}
        transparent={true}
        className="w-full h-full"
      />
      {/* Radial gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-neutral-950/20" />
    </div>
  );
};

export default PixelBlastBackground;
