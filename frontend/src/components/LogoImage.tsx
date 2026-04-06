"use client";

import { useEffect, useRef } from "react";

interface LogoImageProps {
  size?: number;
  className?: string;
}

export function LogoImage({ size = 48, className = "" }: LogoImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const brightness = (r + g + b) / 3;

        if (brightness < 20) {
          data[i + 3] = 0;
        } else if (brightness < 50) {
          data[i + 3] = Math.round((brightness - 20) / 30 * 255);
        }
      }

      ctx.putImageData(imageData, 0, 0);
    };
    img.src = "/logo.png";
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: size, height: size, objectFit: "contain" }}
    />
  );
}
