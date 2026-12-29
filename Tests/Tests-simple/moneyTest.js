import { formatMoney } from "../../scripts/Utils/money.js";

// Automated Testing (use code to test code)

console.log("Running test suite: formatMoney");

console.log("Convert Cents into Dollar");

if (formatMoney(2095) === "20.95") {
  //Basic Test
  console.log("Passed");
} else {
  console.log("Failed");
}

console.log("Works with 0");

if (formatMoney(0) === "0.00") {
  // Edge Test
  console.log("Passed");
} else {
  console.log("Failed");
}

console.log("Round up to the nearest cent");

if (formatMoney(2000.5) === "20.01") {
  console.log("Passed");
} else {
  console.log("Failed");
}

if (formatMoney(2000.4) === "20.00") {
  console.log("Passed");
} else {
  console.log("Failed");
}
