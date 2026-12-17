const isWeekend = (date) => {
  const dayOfWeek = date.format("dddd");
  if (dayOfWeek === "Saturday" || dayOfWeek === "Sunday") {
    return true;
  } else {
    return false;
  }
};

export default isWeekend;
