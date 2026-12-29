const records = [
    { county: "Gates", year: 2025, nurseRate: 18.46 },
    { county: "Orange", year: 2025, nurseRate: 300.03 },
    { county: "Durham", year: 2025, nurseRate: 299.31 },
    { county: "Alamance", year: 2025, nurseRate: 68.12 },
    { county: "Warren", year: 2025, nurseRate: 20.85 }
];

console.log(records);
console.log("Total records:", records.length);
console.log("First record:", records[0]);
console.log("First county:", records[0].county);
console.log("Third county:", records[2].county);
console.log("Nurse Rate for last county:", records[4].nurseRate);
//console.log(records[records.length - 1].nurseRate);



const averageRate = 84.3665;

const belowAverage = records.filter(
    record => record.nurseRate < averageRate
);

console.log("Below-average counties:", belowAverage);


const selectedCounty = records.find(
    record => record.county === "Orange"
);

console.log("Selected county:", selectedCounty);



const aboveAverage = records.filter(
    record => record.nurseRate > averageRate
);

console.log("Above-average counties:", aboveAverage);



const alamanceCounty = records.find(
    record => record.county === "Alamance"
);

console.log("Selected county:", alamanceCounty);

console.log("Total below averages:", belowAverage.length);
