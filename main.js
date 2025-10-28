const xlsx = require("xlsx");
const fs = require("fs");
const path = require("path");

// Input Excel file
const inputFile = "data.xlsx";
const workbook = xlsx.readFile(inputFile);

// Get the first sheet
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

// Convert Excel data to JSON
const jsonData = xlsx.utils.sheet_to_json(worksheet);

// Get output type from command line (e.g., node main.js json)
const outputType = process.argv[2] || "json"; // Default: JSON

// Define output file name
const outputFile = `data.${outputType.toLowerCase()}`;

// --- Helper functions ---
function saveAsJSON() {
    fs.writeFileSync(outputFile, JSON.stringify(jsonData, null, 4), "utf-8");
    console.log(`✅ JSON file created successfully: ${outputFile}`);
}

function saveAsCSV() {
    const csvData = xlsx.utils.sheet_to_csv(worksheet);
    fs.writeFileSync(outputFile, csvData, "utf-8");
    console.log(`✅ CSV file created successfully: ${outputFile}`);
}

function saveAsXLSX() {
    const newWorkbook = xlsx.utils.book_new();
    const newWorksheet = xlsx.utils.json_to_sheet(jsonData);
    xlsx.utils.book_append_sheet(newWorkbook, newWorksheet, "Sheet1");
    xlsx.writeFile(newWorkbook, outputFile);
    console.log(`✅ XLSX file created successfully: ${outputFile}`);
}

// --- Main logic ---
switch (outputType.toLowerCase()) {
    case "json":
        saveAsJSON();
        break;
    case "csv":
        saveAsCSV();
        break;
    case "xlsx":
        saveAsXLSX();
        break;
    default:
        console.error("❌ Invalid output type. Please specify one of: json, csv, xlsx");
        process.exit(1);
}
