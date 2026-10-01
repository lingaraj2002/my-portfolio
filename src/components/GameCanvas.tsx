"use client";

import { useEffect, useRef } from "react";
import { roomMap, TILE_SIZE } from "@/game/map";

const SCALE = 3;
const TILE = TILE_SIZE * SCALE;

const TILE_PATHS = {
  0: "/assets/tiles/floor_tile.png",
  1: "/assets/tiles/wall_tile.png",
  2: "/assets/tiles/wall_top_tile.png",
};

export default function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    ctx.imageSmoothingEnabled = false;

    let cancelled = false;

    const loadImage = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();

        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error(`Failed to load ${src}`));

        image.src = src;
      });

    const renderRoom = async () => {
      try {
        const [floor, wall, wallTop] = await Promise.all([
          loadImage(TILE_PATHS[0]),
          loadImage(TILE_PATHS[1]),
          loadImage(TILE_PATHS[2]),
        ]);

        if (cancelled) return;

        const images: Record<number, HTMLImageElement> = {
          0: floor,
          1: wall,
          2: wallTop,
        };

        const rows = roomMap.length;
        const cols = roomMap[0].length;

        const roomWidth = cols * TILE;
        const roomHeight = rows * TILE;

        // Center the room inside the canvas
        const offsetX = Math.floor((canvas.width - roomWidth) / 2);

        const offsetY = Math.floor((canvas.height - roomHeight) / 2);

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw each tile according to the map
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const tileId = roomMap[y][x];
            const image = images[tileId];

            ctx.drawImage(
              image,
              offsetX + x * TILE,
              offsetY + y * TILE,
              TILE,
              TILE,
            );
          }
        }
      } catch (error) {
        console.error("Room rendering failed:", error);
      }
    };

    renderRoom();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={1920}
      height={1080}
      className="block h-auto w-full"
    />
  );
}
