const fs = require("node:fs");
const path = require("node:path");
const { parse } = require("csv-parse/sync");

const filePath = path.join(
    __dirname,
    "..",
    "NC_Registered_Nurses_Cleaned.csv"
);

const csvData = fs.readFileSync(filePath, "utf8");

const records = parse(csvData, {
    columns: true,
    skip_empty_lines: true,
    bom: true
});

console.log("Total records:", records.length);
console.log("First 5 records:", records.slice(0, 5));


const cleanRecords = records.map(record => ({
    county: record.county,
    year: Number(record.year),
    nurseRate: Number(record.nurses_per_10000)
}));

console.log("Cleaned record:", cleanRecords[0]);

console.log("Year type:", typeof cleanRecords[0].year);
console.log("Rate type:", typeof cleanRecords[0].nurseRate);



const data2025 = cleanRecords.filter(
    record => record.year === 2025
);

console.log("Total records in 2025:", data2025.length);


const totalRates = data2025.reduce(
    (total, record) => total + record.nurseRate,
    0
);

const average2025 = totalRates / data2025.length;

console.log("Average county rate:", average2025.toFixed(2));


const selectedCounty = data2025.find(
    record => record.county === "Gates"
);

console.log("Selected county:", selectedCounty);

module.exports = cleanRecords;