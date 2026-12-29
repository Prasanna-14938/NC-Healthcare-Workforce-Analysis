const county = "Orange";
const year = 2025;
const nurseRate = 300.03;
const averageRate = 84.3665;

const difference = nurseRate - averageRate;

console.log("County:", county);
console.log("Year:", year);
console.log("Nurse Rate:", nurseRate);
console.log("Difference:", difference.toFixed(2));


if (nurseRate < averageRate) {
    console.log("Status: Below Average");
} else if (nurseRate > averageRate) {
    console.log("Status: Above Average");
} else {
    console.log("Status: Equal to Average");
}