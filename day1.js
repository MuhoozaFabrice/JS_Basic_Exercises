//1) String Concatenation Challenge

// Example variables
const dealerName = "Ariel Ishimwe";
const location = "Kyaka 2";
const product = "Maize Flour";

// Concatenate with +
const message = "Dealer: " + dealerName + " | Location: " + location + " | Product: " + product;
console.log(message);

// Type coercion example
const qty = 10;
const text = " items available";
console.log("Stock: " + qty + text);

//2) Template Literal Practice
const dealerName2 = "Karibu Groceries";
const location2 = "Kyaka 2";
const product2 = "Maize Flour";

const message2 = `Dealer: ${dealerName2} | Location: ${location2} | Product: ${product2}`;
console.log(message);

// Template literal with expression
const price = 2500;
console.log(`Price per kg: UGX ${price} | After tax (10%): UGX ${price * 1.10}`);

//3) Type Checking and Conversion
// typeof
console.log(typeof "hello"); // "string"
console.log(typeof 123);     // "number"
console.log(typeof true);    // "boolean"
console.log(typeof null);    // "object" (JavaScript quirk)
console.log(typeof undefined); // "undefined"

// Conversions
console.log(Number("123")); // 123
console.log(parseInt("123px", 10)); // 123
console.log(parseFloat("12.34kg")); // 12.34

console.log(String(456));   // "456"
console.log(String(true));  // "true"

// Boolean conversion rules
console.log(Boolean(""));      // false (empty string is falsy)
console.log(Boolean("0"));     // true  (non-empty string is truthy)
console.log(Boolean(0));       // false
console.log(Boolean(1));       // true

// Handling bad numeric conversion
const bad = Number("123abc");
console.log(bad);              // NaN
console.log(isNaN(bad));       // true

//4) String Method Challenge
const s = "  Hello world  ";

// trim and uppercase
console.log(s.trim().toUpperCase());
// Output: "HELLO WORLD"

// toLowerCase
console.log("HeLLo".toLowerCase()); // "hello"

// split into words
const words = "apple,banana,orange".split(",");
console.log(words); // ["apple","banana","orange"]

// includes
console.log("hello world".includes("world")); // true
console.log("hello world".includes("World")); // false (case sensitive)

// replace (first occurrence)
console.log("apples and apples".replace("apples", "oranges")); // "oranges and apples"

// replaceAll (all occurrences) — modern JS
console.log("apples and apples".replaceAll("apples", "oranges")); // "oranges and oranges"

// or use regex with global flag
console.log("apples and apples".replace(/apples/g, "oranges")); // "oranges and oranges"

// chaining example: trim, remove duplicate spaces, capitalize
const messy = "  the   price is  2500  ";
const cleaned = messy.trim().replace(/\s+/g, " "); // "the price is 2500"
console.log(cleaned);