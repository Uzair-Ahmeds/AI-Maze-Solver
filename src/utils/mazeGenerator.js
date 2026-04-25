/**
 * Generates a random maze using the recursive backtracking algorithm.
 * @param {number} width - The width of the maze (must be odd).
 * @param {number} height - The height of the maze (must be odd).
 * @returns {Array<Array<number>>} - The generated maze grid.
 */
export const generateMaze = (width, height) => {
  // Ensure width and height are odd
  const w = width % 2 === 0 ? width + 1 : width;
  const h = height % 2 === 0 ? height + 1 : height;

  // Initialize maze with walls
  const maze = Array.from({ length: h }, () => Array(w).fill(1));

  const carvePassages = (cx, cy) => {
    maze[cy][cx] = 0; // Carve a path

    const directions = [
      { x: 0, y: -2 }, // Up
      { x: 2, y: 0 },  // Right
      { x: 0, y: 2 },  // Down
      { x: -2, y: 0 }, // Left
    ];

    // Randomize directions
    directions.sort(() => Math.random() - 0.5);

    for (const dir of directions) {
      const nx = cx + dir.x;
      const ny = cy + dir.y;

      if (ny > 0 && ny < h - 1 && nx > 0 && nx < w - 1 && maze[ny][nx] === 1) {
        // Carve wall between current and next cell
        maze[cy + dir.y / 2][cx + dir.x / 2] = 0;
        carvePassages(nx, ny);
      }
    }
  };

  // Start carving from a random odd position
  const startX = Math.floor(Math.random() * (w / 2)) * 2 + 1;
  const startY = Math.floor(Math.random() * (h / 2)) * 2 + 1;
  carvePassages(startX, startY);

  // Ensure start and end points are open
  maze[1][1] = 0;
  maze[h - 2][w - 2] = 0;

  return maze;
};
