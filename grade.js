var Name = "Pintu";
var m1 = 70;
var m2 = 68;
var m3 = 55;
var total = marks1 + marks2 + marks3;
var avg = totalMarks / 3;
console.log("Name is: ".concat(Name));
console.log("Marks 1: ".concat(m1));
console.log("Marks 2: ".concat(m2));
console.log("Marks 3: ".concat(m3));
console.log("Total Marks: ".concat(total));
console.log("Average: ".concat(avg));
if (avg > 100) {
    console.log("A");
}
else if (avg > 70) {
    console.log("B");
}
else if (avg > 50) {
    console.log("C");
}
else {
    console.log("Fail");
}
