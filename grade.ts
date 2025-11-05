let name1: string = "Pintu";
let marks1: number = 70;
let marks2: number = 68;
let marks3: number = 55;

let totalMarks: number = marks1 + marks2 + marks3;
let average: number = totalMarks / 3;

console.log(`Name is: ${name1}`);
console.log(`Marks 1: ${marks1}`);
console.log(`Marks 2: ${marks2}`);
console.log(`Marks 3: ${marks3}`);
console.log(`Total Marks: ${totalMarks}`);
console.log(`Average: ${average}`);

if (average > 100) {
  console.log("A");
} else if (average > 70) {
  console.log("B");
} else if (average > 50) {
  console.log("C");
} else {
  console.log("Fail");
}
