const fs = require("fs");
const path = require("path");

// Your input file path
const inputPath = "C:\\Users\\ta064\\Downloads\\UF_PUMP-2_S.json";

// Output file path
const outputPath = "C:\\Users\\ta064\\Downloads\\Remove_id_UF_PUMP-2_S.json";

try {
    const rawData = fs.readFileSync(inputPath, "utf8");
    const jsonData = JSON.parse(rawData);

    if (!Array.isArray(jsonData)) {
        console.log("❌ JSON must be an array of objects");
        process.exit(1);
    }

    // Remove _id field
    const cleanedData = jsonData.map(({ _id, ...rest }) => rest);

    fs.writeFileSync(outputPath, JSON.stringify(cleanedData, null, 2));

    console.log("✅ _id fields removed successfully!");
    console.log("📂 Cleaned file saved at:");
    console.log(outputPath);

} catch (error) {
    console.error("❌ Error:", error.message);
}
