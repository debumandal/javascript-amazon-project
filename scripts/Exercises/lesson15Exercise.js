import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";

/* 15a.
const today = dayjs();
const date = today.add(5, "days");
console.log(date.format("MMMM D"));
*/

/*
//15b.
const today = dayjs();
const date = today.add(1, "months");
console.log(date.format("MMMM D"));
*/

/*
//15c.
const today = dayjs();
const date = today.subtract(1, "months");
console.log(date.format("MMMM D"));
*/

//15d.
const today = dayjs();
console.log(today.format("dddd"));
