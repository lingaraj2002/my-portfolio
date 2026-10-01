export const TILE_SIZE = 16;

export const MAP_WIDTH = 30;
export const MAP_HEIGHT = 20;

export const TILE = {
  FLOOR: 0,
  WALL: 1,
  WALL_TOP: 2,
} as const;

export function createRoomMap(width: number, height: number): number[][] {
  // Fill the entire room with floor tiles
  const map = Array.from({ length: height }, () =>
    Array(width).fill(TILE.FLOOR),
  );

  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      // Left and right sides: wall-top
      if (y === 0 || y === height - 3) {
        map[y][x] = TILE.WALL_TOP;
      } else if (x === 0 || x === width - 1) {
        if (y === height - 1 || y === height - 2) {
          map[y][x] = TILE.WALL;
        } else {
          map[y][x] = TILE.WALL_TOP;
        }
      } else if (y === 1 || y === 2) {
        map[y][x] = TILE.WALL;
      } else if (y === height - 2 || y === height - 1) {
        map[y][x] = TILE.WALL;
      }
    }
  }

  return map;
}

export const roomMap = createRoomMap(MAP_WIDTH, MAP_HEIGHT);
