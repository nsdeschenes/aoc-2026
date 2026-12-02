import Bun from "bun";

const PART_ONE_EXAMPLE_INPUT = "./part-one-example";
const PART_ONE_PUZZLE_INPUT = "./part-one-puzzle";
const PART_TWO_EXAMPLE_INPUT = "./part-two-example";
const PART_TWO_PUZZLE_INPUT = "./part-one-puzzle";

async function openFile(path: string) {
  const file = await Bun.file(path);
  const text = await file.text();

  return text;
}

async function partOne(path: string) {
  const file = (await openFile(path)).split("\n");
  const program = file[0]?.split("") ?? [];
  const waypoints = file[1]?.split("") ?? [];

  let distance = 0;
  let programIndex = 0;
  let currentWaypoint = waypoints.at(0)!;

  while (programIndex !== program.length) {
    if (programIndex > 0) {
      distance += 1;
      currentWaypoint = waypoints[distance % waypoints.length]!;
    }

    while (currentWaypoint !== program[programIndex]) {
      distance += 1;
      currentWaypoint = waypoints[distance % waypoints.length]!;
    }

    programIndex += 1;
  }

  return distance;
}

async function partTwo(path: string) {
  const file = (await openFile(path)).split("\n");
  const program = file[0]?.split("") ?? [];
  const waypoints = file[1]?.split("") ?? [];

  let distance = 0;
  let programIndex = 0;
  let currentWaypoint;

  while (programIndex !== program.length) {
    let maxSteps = -Infinity;
    let foundProgramIndex: number = 0;
    for (let i = programIndex; i < program.length; i++) {
      let steps = 1;
      currentWaypoint = waypoints.at((distance + steps) % waypoints.length)!;

      while (currentWaypoint !== program[i]) {
        steps += 1;
        currentWaypoint = waypoints.at((distance + steps) % waypoints.length)!;
      }

      if (steps > maxSteps) {
        maxSteps = steps;
        foundProgramIndex = i;
      }
    }

    const currentProgram = program.at(programIndex)!;
    program[programIndex] = program.at(foundProgramIndex)!;
    program[foundProgramIndex] = currentProgram;

    programIndex += 1;
    distance += maxSteps;
  }

  return distance;
}

console.log(`Part One Example: ${await partOne(PART_ONE_EXAMPLE_INPUT)}`);
console.log(`Part One Puzzle: ${await partOne(PART_ONE_PUZZLE_INPUT)}`);
console.log("---");
console.log(`Part Two Example: ${await partTwo(PART_TWO_EXAMPLE_INPUT)}`);
console.log(`Part Two Puzzle: ${await partTwo(PART_TWO_PUZZLE_INPUT)}`);
