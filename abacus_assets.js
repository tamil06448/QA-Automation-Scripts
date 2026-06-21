const fs = require("fs");
const csv = require("csv-parser");

/* ---------- READ JSON ---------- */
const jsonData = JSON.parse(
  fs.readFileSync(
    "C:\\Users\\ta064\\Downloads\\assets.kyoga-updated.json",
    "utf8"
  )
);

// Kyoga asset names from JSON
const kyogaAssetname = jsonData
  .filter(x => x.facility?.toLowerCase().trim() === "kyoga")
  .map(x => x.name?.trim());

console.log("JSON Kyoga Assets:", kyogaAssetname);


/* ---------- READ CSV ---------- */
const excelAssetname = [];

fs.createReadStream("E:\\Asset_Transfer document.csv")
  .pipe(csv())
  .on("data", (row) => {
    const facility = row.Facility?.toLowerCase().trim(); // ✅ correct header
    const name = row.Name?.trim();                       // ✅ correct header

    if (facility === "kyoga" && name) {
      excelAssetname.push(name);
    }
  })
  .on("end", () => {

    console.log("Excel Kyoga Assets:", excelAssetname);

    /* ---------- REMOVE DUPLICATES ---------- */
    const jsonSet = [...new Set(kyogaAssetname)];
    const excelSet = [...new Set(excelAssetname)];

    /* ---------- ONLY NOT MATCHED ASSETS ---------- */
    const notMatchedAssets = jsonSet.filter(
      name => !excelSet.includes(name)
    );

    console.log("Not Matched Assets:", notMatchedAssets);
    console.log("JSON count:", jsonSet.length);
    console.log("CSV count:", excelSet.length);

    const csvNotInJson = excelSet.filter(
      name => !jsonSet.includes(name)
    );

    console.log("CSV assets NOT in JSON:", csvNotInJson);

  });
