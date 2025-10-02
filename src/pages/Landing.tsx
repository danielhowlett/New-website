import React from "react";

export default function PixelBlast() {
  return (
    <div className="absolute inset-0 z-0">
      <canvas
        id="pixel-blast"
        className="w-full h-full"
      ></canvas>
      {/* 
        PixelBlast normally comes with its animation logic.
        If jsrepo didn’t add it, we can wire up a simple placeholder for now.
      */}
    </div>
  );
}
