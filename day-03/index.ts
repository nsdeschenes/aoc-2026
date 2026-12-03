import Bun from "bun";

const EXAMPLE_INPUT = "./part-one-example";
const PUZZLE_INPUT = "./part-one-puzzle";

async function openFile(path: string) {
  const file = await Bun.file(path);
  const text = await file.text();

  return text;
}

async function partOne(path: string) {
  const data = (await openFile(path)).split("\n").map((s) => s.split(""));

  let foundSquares = 0;
  for (const [row, cells] of data.entries()) {
    for (let left = 0; left < cells.length; left++) {
      if (cells[left] !== "#") continue;

      for (let right = left + 1; right < cells.length; right++) {
        if (cells[right] !== "#") continue;

        const bottom = row + (right - left);
        if (data[bottom]?.[left] === "#" && data[bottom]?.[right] === "#") {
          foundSquares += 1;
        }
      }
    }
  }

  return foundSquares;
}

async function partTwo(path: string) {
  const data = (await openFile(path)).split("\n").map((s) => s.split(""));

  let foundSquares = [];
  for (let i = 0; i < data.length; i++) {
    for (let j = 0; j < data![i]!.length; j++) {
      const point = data![i]![j];
      if (point === "#") foundSquares.push([i, j]);
    }
  }

  let squareCount = 0;
  const foundSquareSet = new Set<string>();

  for (let i = 0; i < foundSquares.length; i++) {
    for (let j = i + 1; j < foundSquares.length; j++) {
      const rowChange: number = foundSquares[j]![0]! - foundSquares[i]![0]!;
      const colChange: number = foundSquares[j]![1]! - foundSquares[i]![1]!;

      const aRow: number = foundSquares[i]![0]!;
      const aCol: number = foundSquares[i]![1]!;

      const bRow: number = foundSquares[j]![0]!;
      const bCol: number = foundSquares[j]![1]!;

      // C point
      const cRow = bRow + colChange;
      const cCol = bCol - rowChange;
      const hasCPoint = data[cRow]?.[cCol] === "#";

      // D point
      const dRow = aRow + colChange;
      const dCol = aCol - rowChange;
      const hasDPoint = data[dRow]?.[dCol] === "#";

      if (hasDPoint && hasCPoint) {
        // Sort points by row
        const sortedPoints = JSON.stringify(
          [
            [aRow, aCol],
            [bRow, bCol],
            [cRow, cCol],
            [dRow, dCol],
          ].sort((a, b) => {
            if (b[0]! - a[0]! === 0) {
              return b[1]! - a[1]!;
            }
            return b[0]! - a[0]!;
          }),
        );

        if (foundSquareSet.has(sortedPoints)) {
          continue;
        } else {
          foundSquareSet.add(sortedPoints);
          squareCount += 1;
        }
      }
    }
  }

  return squareCount;
}

console.log(`Part One Example: ${await partOne(EXAMPLE_INPUT)}`);
console.log(`Part One Puzzle: ${await partOne(PUZZLE_INPUT)}`);
console.log("---");
console.log(`Part Two Example: ${await partTwo(EXAMPLE_INPUT)}`);
console.log(`Part Two Puzzle: ${await partTwo(PUZZLE_INPUT)}`);
