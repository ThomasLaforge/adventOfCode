import * as fs from "node:fs/promises";

export const exoSixPartOne = async (filePath: string) => {
  const data = await fs.readFile(filePath, "utf8");
  const lines = data.split("\n");
  console.log("lines", lines.length);
  const numbers = lines.slice(0, lines.length - 1).map((line) =>
    line
      .split(" ")
      .filter((l) => l.trim() !== "")
      .map((e) => parseInt(e))
  );
  const operators = lines[lines.length - 1]
    .split(" ")
    .filter((o) => o.trim() != "");

  console.log("numbers", numbers);
  console.log("operators", operators);

  let sum = 0;
  operators.forEach((op, i) => {
    let res = op === "+" ? 0 : 1;
    numbers.forEach((line) => {
      if (op === "+") {
        res += line[i];
      } else {
        res *= line[i];
      }
    });
    sum += res;
  });
  return sum;
};

export const exoSixPartTwo = async (filePath: string) => {
  const data = await fs.readFile(filePath, "utf8");
  const lines = data.split("\n");
  const badNumbers = lines.slice(0, lines.length - 1).map((line) =>
    line
      .split(" ")
      .filter((l) => l.trim() !== "")
      .map((e) => parseInt(e))
  );

  const max = Math.max(...badNumbers.flatMap((l) => Math.max(...l)));
  let maxlength = max.toString().length;

  let numbers: number[][] = [];
  for (let i = 0; i < maxlength; i++) {
    numbers.push([]);
  }

  for (let k = 0; k < numbers[0].length; k++) {
    for (let j = 0; j < maxlength; j++) {
      let numberToAdd = 0;

      columnNumbers.forEach((n) => {
        const value = Math.floor((n / Math.pow(10, j)) % 10);
        numberToAdd += value * Math.pow(10, j);
      });

      numbers[j][k] = numberToAdd;
    }
  }

  console.log("numbers", numbers);

  const operators = lines[lines.length - 1]
    .split(" ")
    .filter((o) => o.trim() != "");

  let sum = 0;
  operators.forEach((op, i) => {
    let res = op === "+" ? 0 : 1;
    numbers.forEach((line) => {
      if (op === "+") {
        res += line[i];
      } else {
        res *= line[i];
      }
    });
    sum += res;
  });
  return sum;
};
