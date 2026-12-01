import Bun from "bun";

const EXAMPLE_INPUT = "./part-one-example";
const PUZZLE_INPUT = "./part-one-puzzle";

async function openFile(path: string) {
  const file = await Bun.file(path);
  const text = await file.text();

  return text;
}

async function partOne(path: string) {
  const map = new Map<string, number>();

  (await openFile(path)).split("\n").forEach((value) => {
    const count = map.get(value);
    !!count ? map.set(value, count + 1) : map.set(value, 1);
  });

  const answer = Array.from(map)
    .toSorted((a, b) =>
      typeof a?.[1] === "number" && typeof b?.[1] === "number"
        ? b[1] - a[1]
        : 0,
    )
    .slice(0, 3)
    .map((i) => Number(i.at(0)))
    .reduce((prev, curr) => prev * curr, 1);

  return answer;
}

async function partTwo(path: string) {
  const map = new Map<string, number>();

  (await openFile(path)).split("\n").forEach((value) => {
    const count = map.get(value);
    !!count ? map.set(value, count + 1) : map.set(value, 1);
  });

  const answer = Array.from(map)
    .toSorted((a, b) =>
      typeof a?.[1] === "number" && typeof b?.[1] === "number"
        ? a[1] - b[1]
        : 0,
    )
    .slice(0, 3)
    .map((i) => Number(i.at(0)))
    .reduce((prev, curr) => prev * curr, 1);

  return answer;
}

console.log(`Part One Example: ${await partOne(EXAMPLE_INPUT)}`);
console.log(`Part One Puzzle: ${await partOne(PUZZLE_INPUT)}`);
console.log("---");
console.log(`Part Two Example: ${await partTwo(EXAMPLE_INPUT)}`);
console.log(`Part Two Puzzle: ${await partTwo(PUZZLE_INPUT)}`);
