function generatePascal(numRows) {
  const res = [];

  for (let i = 0; i < numRows; i++) {
    res[i] = [];
    res[i][0] = 1;
    res[i][i] = 1;

    for (let j = 1; j < i; j++) {
      res[i][j] = res[i - 1][j] + res[i - 1][j - 1];
    }
  }

  return res;
}

const pascal = generatePascal(15);

// SOAL 1
console.log("SOAL 1\n")

for (const row of pascal) {
  const toPrint = row
    .map((n) => {
      if (n === 1) return n;
      if (n % 2) return n + "gj";
      return n + "gn";
    })

  console.log(toPrint.join(" "));
}

console.log("\n")

// SOAL 2
console.log("SOAL 2\n")

for (const row of pascal) {
  const sum = row
    .reduce((sum, n) => {
      if (n === 1) return sum;
      return sum + n
    }, 0)

    
  console.log(`${row.join(" ")} === ${sum}`);
}

console.log("\n")

// SOAL 3

function generateReversedPascal(numRows) {
  const rows = Array(numRows);

  for (let i = 0; i < numRows; i++) {
    const targetIndex = numRows - 1 - i;
    const referenceIndex = targetIndex + 1;

    rows[targetIndex] = Array(i);
    rows[targetIndex][0] = 1;
    rows[targetIndex][i] = 1;

    for (let j = 1; j < i; j++) {
      rows[targetIndex][j] = rows[referenceIndex][j] + rows[referenceIndex][j - 1];
    }
  }

  return rows;
}

const reversedPascal = generateReversedPascal(15);

console.log("SOAL 3\n")

for (const row of reversedPascal) {
  const sum = row
    .reduce((sum, n) => {
      if (n === 1) return sum;
      return sum + n
    }, 0);


  console.log(`${row.join(" ")} === ${sum}`);
}
