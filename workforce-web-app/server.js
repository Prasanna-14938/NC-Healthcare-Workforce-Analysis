const path = require("node:path");
const express = require("express");
const records = require("./readData.js");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/records", (req, res) => {

    const county = req.query.county;
    const year = req.query.year;

    let filteredRecords = records;

    if (county) {
        filteredRecords = filteredRecords.filter(
            record => record.county === county
        );
    }

    if (year) {
        filteredRecords = filteredRecords.filter(
            record => record.year === Number(year)
        );
    }

    res.json(filteredRecords);
});


app.listen(PORT, "127.0.0.1", () => {
    console.log("Server running at http://127.0.0.1:3000");
});