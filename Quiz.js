function getMonthName(number) {
  const months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
  ];

  if (isNaN(number) || number < 1 || number > 12) {
    return "Invalid Month";
  } else {
    return months[number - 1];
  }
}
console.log(getMonthName(1)); // January
console.log(getMonthName(5)); // May
console.log(getMonthName(12)); // December

module.exports = getMonthName;