import { useEffect, useState } from "react";
import { Color } from "three";

/** Converts CSS theme colours to sRGB for Three.js, which cannot parse OKLCH. */
export function useThemeColor(token: string) {
  const [color, setColor] = useState(() => new Color());
  useEffect(() => {
    const value = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
    if (!value) return;
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.fillStyle = value;
    context.fillRect(0, 0, 1, 1);
    const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
    if (red === undefined || green === undefined || blue === undefined) return;
    setColor(new Color(`rgb(${red}, ${green}, ${blue})`));
  }, [token]);
  return color;
}