const fs = require("fs");
const { format } = require("path");

const data = fs.readFileSync("input.txt").toString().split("");
// const data = fs.readFileSync("test.txt").toString().split("");
// console.log(data);

const waypoints = ["r", "o", "y", "g", "b", "v"];
const waypointValues = {
  r: ["r", "v", "b", "g", "y", "o"],
  o: ["o", "r", "v", "b", "g", "y"],
  y: ["y", "o", "r", "v", "b", "g"],
  g: ["g", "y", "o", "r", "v", "b"],
  b: ["b", "g", "y", "o", "r", "v"],
  v: ["v", "b", "g", "y", "o", "r"],
};

const travelToWaypoint = (pos, target) => {
  let travelled = 1;
  while (waypoints[pos] !== target) {
    travelled++;
    pos = (pos + 1) % 6;
  }
  return [pos, travelled];
};

const calcDistance = (current, waypoints) => {
  let idx = 0;
  let target = waypointValues[current][idx];
  while (!waypoints[target]) {
    idx++;
    target = waypointValues[current][idx];
  }
  return [target, 6 - idx];
};

const solve = (arr) => {
  const waypointCount = {};
  let pos = 0;
  let programLength = 0;
  let p1Distance = 0;
  let p2Distance = 0;
  for (const val of arr) {
    waypointCount[val] ? waypointCount[val]++ : (waypointCount[val] = 1);
    programLength++;
    const [current, travelled] = travelToWaypoint((pos + 1) % 6, val);
    pos = current;
    p1Distance += travelled;
  }
  let current = "r";
  console.log(waypointCount);
  while (programLength !== 0) {
    const [target, distance] = calcDistance(current, waypointCount);
    waypointCount[target]--;
    p2Distance += distance;
    current = target;
    programLength--;
  }
  console.log(waypointCount);
  console.log(`Part One:${p1Distance} Part Two:${p2Distance}`);
};

solve(data);
