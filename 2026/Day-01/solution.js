const fs = require("fs");
const { format } = require("path");

const data = fs.readFileSync("input.txt").toString().split("\r\n");
// const data = fs.readFileSync("test.txt").toString().split("\r\n");
// console.log(data);

const mapData = (arr) => {
  const map = {};
  for (const el of arr) {
    el in map ? map[el]++ : (map[el] = 1);
  }
  return map;
};

const solve = (arr) => {
  const map = mapData(arr);
  const vals = [];
  for (const val in map) {
    vals.push(+val);
  }
  vals.sort((a, b) => map[b] - map[a]);
  const partOne = vals[0] * vals[1] * vals[2];
  const partTwo = vals.pop() * vals.pop() * vals.pop();
  console.log(`Part One:${partOne} Part two:${partTwo}`);
};

solve(data);
