let empName = "Mayank";
let basicSalary = 100;

let hra = 0.2 * basicSalary;   
let da = 0.1 * basicSalary;    
let pf = 0.12 * basicSalary;   

let grossSalary = basicSalary + hra + da;
let netSalary = grossSalary - pf;

console.log("--- SALARY DETAILS ---");
console.log(`Employee Name: ${empName}`);
console.log(`Basic Salary: $${basicSalary}`);
console.log(`HRA (20%): $${hra}`);
console.log(`DA (10%): $${da}`);
console.log(`PF Deduction (12%): $${pf}`);
console.log(`Gross Salary: ₹${grossSalary}`);
console.log(`Net Salary: ₹${netSalary}`);
console.log("-------------------------");
