import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";

const today = dayjs();
const date = today.add(5, "days");
console.log(date.format("MMMM D"));
