
// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

// Convert text into a number
const bill = Number(billText);

// Calculate the remainder
const leftover = bill % friends;

// Calculate each friend's share
const share = (bill - leftover) / friends;

// Check if the number of friends is even
const friendsAreEven = friends % 2 === 0;

// Check if the person can pay
const canPay = wallet >= share && bill > 0;

// Test Number()
const testNumber = Number("ten");
// NaN means the text cannot be converted into a number.

console.log("Total bill:", bill);
console.log("Each friend's share:", share);
console.log("Leftover:", leftover);
console.log("Friends are even:", friendsAreEven);
console.log("Can pay:", canPay);
console.log('Number("ten"):', testNumber);
