function getMonthName(monthNumber) {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  if (monthNumber >= 1 && monthNumber <= 12) {
    return months[monthNumber - 1];
  } else {
    return "Invalid Month";
  }
}
console.log(getMonthName(1))
console.log(getMonthName(3))
console.log(getMonthName(5))
console.log(getMonthName(7))
console.log(getMonthName(9))
module.exports = getMonthName;