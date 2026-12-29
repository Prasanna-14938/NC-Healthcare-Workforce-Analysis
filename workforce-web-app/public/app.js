const countySelect = document.getElementById("county");
const yearSelect = document.getElementById("year");

async function loadOptions() {

    try {
        const response = await fetch("/api/records");

        if (!response.ok) {
            throw new Error("Unable to load data");
        }

        const records = await response.json();

        const counties = [...new Set(
            records.map(record => record.county)
        )].sort();

        const years = [...new Set(
            records.map(record => record.year)
        )].sort((a, b) => b - a);

        counties.forEach(county => {
            countySelect.add(new Option(county, county));
        });

        years.forEach(year => {
            yearSelect.add(new Option(year, year));
        });

    } catch (error) {
        document.getElementById("message").textContent =
            error.message;
    }
}

loadOptions();



const form = document.getElementById("searchForm");

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const county = countySelect.value;
    const year = yearSelect.value;

    const message = document.getElementById("message");
    message.textContent = "";

    try {
        const response = await fetch(
            `/api/records?year=${year}`
        );

        if (!response.ok) {
            throw new Error("Unable to load workforce data");
        }

        const yearRecords = await response.json();

        const selectedRecord = yearRecords.find(
            record => record.county === county
        );

        if (!selectedRecord) {
            throw new Error("No data found");
        }

        const totalRates = yearRecords.reduce(
            (total, record) => total + record.nurseRate,
            0
        );

        const averageRate = totalRates / yearRecords.length;

        const difference = selectedRecord.nurseRate - averageRate;

        const statusElement = document.getElementById("status");

        if (difference < 0) {
            statusElement.textContent = "Below Average";
            statusElement.className = "below-average";

        } else if (difference > 0) {
            statusElement.textContent = "Above Average";
            statusElement.className = "above-average";

        } else {
            statusElement.textContent = "Equal to Average";
            statusElement.className = "equal-average";
        }

        document.getElementById("rate").textContent =
            selectedRecord.nurseRate.toFixed(2);

        document.getElementById("average").textContent =
            averageRate.toFixed(2);

       document.getElementById("difference").textContent =
           difference.toFixed(2);

       document.getElementById("resultsTitle").textContent =
            `Workforce Results — ${county} County (${year})`;

    } catch (error) {
        message.textContent = error.message;
    }
});