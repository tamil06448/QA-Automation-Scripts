const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

// FILE PATHS
const csvFilePath = "D:\\pm-script\\csv\\pmlist.csv";
const assetFilePath = "D:\\pm-script\\Asset_doc\\prism.assets.json";
const checklistFilePath = "D:\\pm-script\\Checklist_doc\\prism.customTask.json";
const userFilePath = "D:\\pm-script\\postgres_user\\users_73.json";
const teamFilePath = "D:\\pm-script\\team_user\\team_73.json";

// LOAD JSON DATA
const assets = JSON.parse(fs.readFileSync(assetFilePath, "utf-8"));
const checklists = JSON.parse(fs.readFileSync(checklistFilePath, "utf-8"));
const userData = JSON.parse(fs.readFileSync(userFilePath, "utf-8"));

let pmCounter = 151; // starting number
let userlists = [];  // user

if (Array.isArray(userData)) {
  userlists = userData;
} else if (Array.isArray(userData.data)) {
  userlists = userData.data;
} else if (Array.isArray(userData.users)) {
  userlists = userData.users;
} else if (Array.isArray(userData.rows)) {
  userlists = userData.rows;
} else {
  console.log("⚠️ Unknown user JSON structure");
}

console.log("Total users loaded:", userlists.length);

// Team
const rawTeamData = JSON.parse(fs.readFileSync(teamFilePath, "utf-8"));
let teamData = [];

// 🔥 HANDLE ALL POSSIBLE STRUCTURES
if (Array.isArray(rawTeamData)) {
  teamData = rawTeamData;
} else if (Array.isArray(rawTeamData.data)) {
  teamData = rawTeamData.data;
} else if (Array.isArray(rawTeamData.teams)) {
  teamData = rawTeamData.teams;
} else if (Array.isArray(rawTeamData.rows)) {
  teamData = rawTeamData.rows;
} else {
  console.log("⚠️ Unknown team JSON structure");
  console.log("👉 Keys:", Object.keys(rawTeamData)); // 🔥 IMPORTANT DEBUG
}

console.log("Teams loaded:", teamData.length);
console.log("Sample team:", teamData[0]);

// // TOP OF FILE
const normalize = (str) =>
  (str || "").toString().replace(/\.xlsx$/i, "").trim().toLowerCase();

let results = [];

// FUNCTION: convert date to timestamp
function toTimestamp(dateStr) {
  if (!dateStr) return null;

  // Handle formats like: DD-MM-YYYY or DD/MM/YYYY
  const parts = dateStr.split(/[-/]/);

  if (parts.length === 3) {
    let [day, month, year] = parts;

    // Convert to YYYY-MM-DD
    const formatted = `${year}-${month}-${day}`;
    return new Date(formatted).getTime();
  }

  // fallback
  return new Date(dateStr).getTime();
}

// USER MATCH
function getUserIdsByName(names, userlists) {
  if (!names) return "";

  return (
    names
      .split(",")
      .map((name) => name.trim().toLowerCase())
      .map((name) => {
        const user = userlists.find((u) => {
          const userName =
            (u.firstName ||
              u.firstname ||
              u.name ||
              u.first_name ||
              "")
              .toString()
              .trim()
              .toLowerCase();

          return userName === name;
        });

        if (user) {
          console.log(`✅ MATCH → ${name} → ${user.primaryId}`);
        } else {
          console.log(`❌ NO MATCH → ${name}`);
        }

        return user ? user.primaryId : null;
      })
      .filter((id) => id !== null)
      .join(",") + (names ? "," : "")
  );
}

// TEAM MATCH
// function getTeamIdsByName(names, userlists, teamData) {
//   if (!names || !teamData.length) return [];

//   // Step 1: get user IDs from names
//   const userIds = names
//     .split(",")
//     .map((n) => normalize(n))
//     .map((name) => {
//       const user = userlists.find((u) => {
//         const uname = normalize(
//           u.firstName || u.firstname || u.name || u.first_name
//         );
//         return uname === name;
//       });

//       return user ? user.primaryId : null;
//     })
//     .filter(Boolean);

//   // Step 2: match those IDs inside team.members
//   let teamIds = [];

//   teamData.forEach((team) => {
//     if (!team.members) return;

//     const memberIds = team.members
//       .split(",")
//       .filter(Boolean)
//       .map(Number);

//     const hasMatch = userIds.some((id) => memberIds.includes(id));

//     if (hasMatch) {
//       console.log(`✅ TEAM MATCH → teamId: ${team.teamId}`);
//       teamIds.push(team.teamId);
//     }
//   });

//   return teamIds;
// }

function getTeamIdsByName(names, userlists, teamData) {
  // ✅ SAFE CHECK
  if (!names || !Array.isArray(teamData) || teamData.length === 0) {
    console.log("⚠️ teamData not valid:", teamData);
    return [];
  }

  // Step 1: get user IDs from names
  const userIds = names
    .split(",")
    .map((n) => normalize(n))
    .map((name) => {
      const user = userlists.find((u) => {
        const uname = normalize(
          u.firstName || u.firstname || u.name || u.first_name
        );
        return uname === name;
      });

      return user ? user.primaryId : null;
    })
    .filter(Boolean);

  let teamIds = [];

  teamData.forEach((team) => {
    if (!team.members) return;

    const memberIds = team.members
      .split(",")
      .filter(Boolean)
      .map(Number);

    const hasMatch = userIds.some((id) => memberIds.includes(id));

    if (hasMatch) {
      console.log(`✅ TEAM MATCH → teamId: ${team.teamId}`);
      teamIds.push(team.teamId);
    }
  });

  return teamIds;
}

// READ CSV
fs.createReadStream(csvFilePath)
  .pipe(csv())
  .on("data", (row) => {
    try {
      // 🔹 PM NAME
      const name = row["PM Name"]?.trim();

      // const normalize = (name) =>
      //   name.replace(/\.xlsx$/i, "").trim().toLowerCase();

      const checklistName = normalize(row["Checklist Name"] || "");

      const matchedChecklist = checklists.find(
        (c) => normalize(c.fileName || "") === checklistName
      );

      const customTasks = matchedChecklist
        ? [
          {
            id: matchedChecklist.id,
            fileName: matchedChecklist.fileName,
            path: matchedChecklist.path,
            fType: matchedChecklist.fType,
          },
        ]
        : [];

      // 🔹 ASSET MATCH
      const assetName = row["Asset Name"]?.trim().toLowerCase();

      const matchedAsset = assets.find(
        (a) =>
          a.name &&
          assetName &&
          a.name.trim().toLowerCase() === assetName.toLowerCase()
      );

      const assetIds = matchedAsset ? [matchedAsset.asset_id] : [];
      const facId = matchedAsset ? matchedAsset.facId : null;


      // 🔹 USER MATCHING
      const assignee = getUserIdsByName(row["Assighnee"], userlists);
      const sIds = getUserIdsByName(row["Supervisor"], userlists);
      const own = `${assignee}${sIds}`;
      // TEAM
      console.log("teamData before call:", teamData);
      const assignee_tIds = getTeamIdsByName(row["Assighnee"], userlists, teamData);
      const sId_tIds = getTeamIdsByName(row["Supervisor"], userlists, teamData);
      console.log("assignee_tIds", assignee_tIds);
      console.log("sId_tIds", sId_tIds);
      // 🔹 OTHER FIELDS
      const frequency = row["Frequency"]?.trim();
      const startDate = toTimestamp(row["Startdate"]);

      // NEXT DUE
      const nextDue =
        startDate && assetIds.length > 0
          ? { [assetIds[0]]: startDate }
          : {};


      // 🔹 FINAL OBJECT
      const obj = {
        name: name,
        assetIds: assetIds,
        customTasks: customTasks,
        order: false,
        estTime: 0,
        taskIds: [],
        scId: 0,
        locIds: ",",
        BOM: {},
        facId: facId,
        obsrvrs: [],
        sId_tIds: sId_tIds,
        assignee_tIds: assignee_tIds,
        frequency: frequency,
        startDate: startDate,
        assignee: assignee,
        sIds: sIds,
        own: own,
        shifts: "NS,",
        shiftcount: 1,
        crDate: startDate,
        uId: assignee,
        indTasks: [],
        grpIds: [],
        nextDue: nextDue,
        tIds: [...new Set([...assignee_tIds, ...sId_tIds])],
        cId: 73,
        pm_id: pmCounter++
      };

      results.push(obj);
    } catch (err) {
      console.error("Error processing row:", err);
    }
  })
  .on("end", () => {
    // SAVE OUTPUT
    fs.writeFileSync(
      "D:/pm-script/output_pm.json",
      JSON.stringify(results, null, 2)
    );

    console.log("✅ PM JSON created successfully!");
  });