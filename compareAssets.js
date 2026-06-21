const fs = require("fs");
const XLSX = require("xlsx");

// File paths
const jsonFilePath = "C:\\Users\\ta064\\Downloads\\prism.asset_location_cleaned 2.json";
const userListPath = "C:\\Users\\ta064\\Downloads\\asset_list.txt";
const outputExcelPath = "C:\\Users\\ta064\\Downloads\\Unmatched_Assets_List-1.xlsx";

// Load JSON file
const jsonData = JSON.parse(fs.readFileSync(jsonFilePath, "utf8"));

// Convert JSON asset names to lowercase set
const jsonAssetSet = new Set(
  jsonData.map(item => item.name.trim().toLowerCase())
);

// Load TXT asset list
const userAssets = fs
  .readFileSync(userListPath, "utf8")
  .split("\n")
  .map(line => line.trim())
  .filter(line => line.length > 0);

// Find only unmatched assets (TXT not in JSON)
const unmatchedAssets = userAssets.filter(
  asset => !jsonAssetSet.has(asset.toLowerCase())
);

// Convert to Excel format
const worksheetData = [
  ["Unmatched Assets (Present in TXT but NOT in JSON)"],
  ...unmatchedAssets.map(name => [name])
];

// Create workbook
const workbook = XLSX.utils.book_new();
const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
XLSX.utils.book_append_sheet(workbook, worksheet, "Unmatched Assets");

// Write Excel file
XLSX.writeFile(workbook, outputExcelPath);

console.log("✅ Excel generated successfully!");
console.log("📄 Unmatched count:", unmatchedAssets.length);