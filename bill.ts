let productName = "Pencil";
let price = 40;           
let quantity = 20;        
let discountPercent = 10; 

let totalAmount = price * quantity;
let discountAmount = (totalAmount * discountPercent) / 100;
let finalAmount = totalAmount - discountAmount;

console.log("--- BILL DETAILS ---");
console.log(`Product Name: ${productName}`);
console.log(`Price per item: ₹${price}`);
console.log(`Quantity: ${quantity}`);
console.log(`Total Amount: ₹${totalAmount}`);
console.log(`Discount (${discountPercent}%): ₹${discountAmount}`);
console.log(`Final Bill Amount: ₹${finalAmount}`);
console.log("------------------------");
