import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import isSatSun from "../Utils/dateUtils.js";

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

/*
//15d.
const today = dayjs();
console.log(today.format("dddd"));
*/

/*
//15e.
const date = dayjs();

const isWeekend = (date) => {
  const dayOfWeek = date.format("dddd");
  if (dayOfWeek === "Saturday" || dayOfWeek === "Sunday") {
    return true;
  } else {
    return false;
  }
};

console.log(isWeekend(dayjs("2026-12-19"))); // Saturday
console.log(isWeekend(dayjs("2026-12-20"))); // Sunday
console.log(isWeekend(dayjs("2026-12-21"))); // Monday
*/

/*
//15f.
const date = dayjs();

console.log(isWeekend(dayjs("2026-12-19"))); // Saturday
console.log(isWeekend(dayjs("2026-12-20"))); // Sunday
console.log(isWeekend(dayjs("2026-12-21"))); // Monday
*/

/*
//15g.
const date = dayjs();

console.log(isSatSun(dayjs("2026-12-19"))); // Saturday
console.log(isSatSun(dayjs("2026-12-20"))); // Sunday
console.log(isSatSun(dayjs("2026-12-21"))); // Monday
*/

//15h.
