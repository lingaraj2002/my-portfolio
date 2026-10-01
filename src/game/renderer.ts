export function drawTile(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  x: number,
  y: number,
  tileSize = 16,
  scale = 3,
) {
  ctx.drawImage(
    image,
    x * tileSize * scale,
    y * tileSize * scale,
    tileSize * scale,
    tileSize * scale,
  );
}
