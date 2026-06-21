// const { Client } = require('pg');
// const { v4: uuidv4 } = require('uuid');
// const fs = require('fs');
// const path = require('path');

// // Input JSON structure
// const inputData = {
//   startSourceId: 1,
//   startTagId: 1,
//   startZone: -330,
//   customerid: 37,
//   gateways: ["Janitza-Live-GW-1"],
//   devices: ["Janitza-GW-Live"],
//   tags: [
//     "VL1N", "VL2N", "VL3N", "VL12", "VL23", "VL31",
//     "AL1", "AL2", "AL3", "CP1", "CP2", "CP3", "WS",
//     "varS", "VAS", "HZ", "actEnrSumCon", "actEnrSumDel",
//     "appEnrTot", "kVA1Demand", "kVA2Demand", "kVA3Demand",
//     "THD_VL1", "THD_VL2", "THD_VL3", "THD_AL1", "THD_AL2",
//     "THD_AL3", "TDD_AL1", "TDD_AL2", "TDD_AL3", "DispPF",
//     "DistPowSum", "kVA1DemandTime", "kVA2DemandTime",
//     "kVA3DemandTime", "kVAmeanValSum", "AL123"
//   ]
// };

// // PostgreSQL connection configuration
// const client = new Client({
//   user: 'postgres',
//   host: 'localhost',
//   database: 'postgres',
//   password: '123456',
//   port: 5432, // Default PostgreSQL port
// });

// // Directory for storing the JSON file
// const tagJsonFilePath = 'C:\\Daacoworks-Files\\file_write_script\\Tags_json\\all_tags.json';

// // Ensure the directory exists
// const directory = path.dirname(tagJsonFilePath);
// if (!fs.existsSync(directory)) {
//   fs.mkdirSync(directory, { recursive: true });
// }

// // Function to insert gateways, devices, and tags
// const insertData = async () => {
//   try {
//     let sourceId = inputData.startSourceId;
//     let tagId = inputData.startTagId;
//     const zone = inputData.startZone;
//     const customerId = inputData.customerid;

//     // Array to hold all tag values for the single JSON file
//     const allTags = [];

//     for (const gatewayName of inputData.gateways) {
//       const gatewayQuery = `
//         INSERT INTO public.gateways
//         ("name", description, ipaddress, "customerId", macaddress, uid, "zone", country_id, "facId")
//         VALUES
//         ($1, $2, $3, $4, $5, $6, $7, $8, $9)
//         RETURNING "gateway_id";
//       `;

//       const gatewayValues = [
//         gatewayName, // name
//         `${gatewayName} Description`, // description
//         null, // ipaddress
//         customerId, // customerId
//         null, // macaddress
//         uuidv4(), // uid
//         zone, // zone
//         null, // country_id
//         1 // facId
//       ];

//       const gatewayResult = await client.query(gatewayQuery, gatewayValues);
//       const createdGatewayId = gatewayResult.rows[0].gateway_id;

//       // Insert devices for this gateway
//       for (const deviceName of inputData.devices) {
//         const deviceQuery = `
//           INSERT INTO public.devices
//           ("deviceId", "productId", "deviceName", "serialNumber", utcoffset, created_date, status, "deviceInfo", "deviceState", lastmodified_date, gateway_id, "sourceId", "customerId", specific_type)
//           VALUES
//           ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14);
//         `;

//         const deviceInfoTemplate = {
//           name: "modbus",
//           alias_name: "modbus",
//           id: "1",
//           vendor: "UNKNOWN",
//           model: "UNKNOWN",
//           description: "UNKNOWN",
//           version: { low: "1", high: "3" },
//           connectionParameters: {
//             connectionType: "TCP",
//             protocolInfo: {
//               name: "Modbus",
//               protocolSubType: "TCP"
//             }
//           }
//         };

//         const deviceValues = [
//           sourceId, // deviceId (incremental)
//           '1', // productId (example value)
//           deviceName, // deviceName
//           `${sourceId}`, // serialNumber
//           '-330', // utcoffset (example value)
//           null, // created_date
//           1, // status (example value)
//           JSON.stringify(deviceInfoTemplate), // deviceInfo
//           null, // deviceState
//           null, // lastmodified_date
//           createdGatewayId, // gateway_id
//           sourceId, // sourceId (incremental)
//           customerId, // customerId (example value)
//           201 + sourceId // specific_type (example value)
//         ];

//         await client.query(deviceQuery, deviceValues);
//         sourceId++;
//       }

//       // Insert tags for this gateway
//       for (const tagName of inputData.tags) {
//         const tagQuery = `
//           INSERT INTO public.tags
//           ("name", "sourceId", alias_name, gateway_id, "dataTypeId", "tagId")
//           VALUES
//           ($1, $2, $3, $4, $5, $6);
//         `;

//         const tagValues = [
//           tagName, // name
//           sourceId - 1, // sourceId (linked to last device sourceId)
//           tagName, // alias_name
//           createdGatewayId, // gateway_id
//           // 5 + tagId, // dataTypeId (example value)
//           5, // dataTypeId (example value)
//           tagId // tagId (incremental)
//         ];

//         await client.query(tagQuery, tagValues);

//         // Add the tag values to the array
//         allTags.push({
//           name: tagName,
//           sourceId: sourceId - 1,
//           alias_name: tagName,
//           gateway_id: createdGatewayId,
//           dataTypeId: 5 + tagId,
//           tagId: tagId
//         });

//         tagId++;
//       }
//     }

//     // Write all tag values to a single JSON file
//     fs.writeFileSync(tagJsonFilePath, JSON.stringify(allTags, null, 2));
//     console.log('Data inserted and all tag JSON written successfully.');
//   } catch (err) {
//     console.error('Error inserting data:', err.message);
//   }
// };

// // Main function to execute all insertions
// const main = async () => {
//   try {
//     await client.connect();
//     console.log('Connected to PostgreSQL database.');

//     await insertData();
//   } catch (err) {
//     console.error('Error:', err.message);
//   } finally {
//     await client.end();
//     console.log('Disconnected from PostgreSQL database.');
//   }
// };

// // Run the script
// main();




const { Client } = require('pg');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

// Input JSON structure
const inputData = {
  startSourceId: 1,
  startTagId: 1,
  startZone: -330,
  customerid: 37,
  gateways: ["Janitza-Live-GW-1"],
  devices: ["Janitza-GW-Live"],
  tags: [
    "VL1N", "VL2N", "VL3N", "VL12", "VL23", "VL31",
    "AL1", "AL2", "AL3", "CP1", "CP2", "CP3", "WS",
    "varS", "VAS", "HZ", "actEnrSumCon", "actEnrSumDel",
    "appEnrTot", "kVA1Demand", "kVA2Demand", "kVA3Demand",
    "THD_VL1", "THD_VL2", "THD_VL3", "THD_AL1", "THD_AL2",
    "THD_AL3", "TDD_AL1", "TDD_AL2", "TDD_AL3", "DispPF",
    "DistPowSum", "kVA1DemandTime", "kVA2DemandTime",
    "kVA3DemandTime", "kVAmeanValSum", "AL123"
  ]
};

// PostgreSQL connection configuration
const client = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: '123456',
  port: 5432, // Default PostgreSQL port
});

// Directory for storing the JSON file
const tagJsonFilePath = 'C:\\Daacoworks-Files\\file_write_script\\Tags_json\\all_tags.json';

// Ensure the directory exists
const directory = path.dirname(tagJsonFilePath);
if (!fs.existsSync(directory)) {
  fs.mkdirSync(directory, { recursive: true });
}

// Function to insert gateways, devices, and tags into PostgreSQL
const insertData = async () => {
  try {
    const gatewayId = 30; // Specify gateway_id to use
    const zone = inputData.startZone;
    const customerId = inputData.customerid;

    // Get the current max tagId for the given gateway_id
    const maxTagIdQuery = `SELECT MAX("tagId") AS max_tag_id FROM public.tags WHERE gateway_id = $1`;
    const maxTagIdResult = await client.query(maxTagIdQuery, [gatewayId]);

    let tagId = (maxTagIdResult.rows[0].max_tag_id || 0) + 1; // Increment from max tagId if available

    // Insert the gateway (if not already inserted)
    const gatewayQuery = `
      INSERT INTO public.gateways
      ("gateway_id", "name", description, ipaddress, "customerId", macaddress, uid, "zone", country_id, "facId")
      VALUES
      ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      ON CONFLICT ("gateway_id") DO NOTHING;
    `;
    const gatewayValues = [
      gatewayId, // gateway_id
      inputData.gateways[0], // name
      `${inputData.gateways[0]} Description`, // description
      null, // ipaddress
      customerId, // customerId
      null, // macaddress
      uuidv4(), // uid
      zone, // zone
      null, // country_id
      1 // facId
    ];

    await client.query(gatewayQuery, gatewayValues);

    // Insert devices for this gateway
    let deviceId = 25; // Assuming we start with deviceId = 1
    for (const deviceName of inputData.devices) {
      const deviceQuery = `
        INSERT INTO public.devices
        ("deviceId", "productId", "deviceName", "serialNumber", utcoffset, created_date, status, "deviceInfo", "deviceState", lastmodified_date, gateway_id, "sourceId", "customerId", specific_type)
        VALUES
        ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14);
      `;
      const deviceInfoTemplate = {
        name: "modbus",
        alias_name: "modbus",
        id: "1",
        vendor: "UNKNOWN",
        model: "UNKNOWN",
        description: "UNKNOWN",
        version: { low: "1", high: "3" },
        connectionParameters: {
          connectionType: "TCP",
          protocolInfo: {
            name: "Modbus",
            protocolSubType: "TCP"
          }
        }
      };
      const deviceValues = [
        deviceId, // Incremental deviceId
        '1', // productId
        deviceName, // deviceName
        `${deviceId}`, // serialNumber
        '-330', // utcoffset
        null, // created_date
        1, // status
        JSON.stringify(deviceInfoTemplate), // deviceInfo
        null, // deviceState
        null, // lastmodified_date
        gatewayId, // gateway_id
        deviceId, // sourceId
        customerId, // customerId
        201 + deviceId // specific_type
      ];

      await client.query(deviceQuery, deviceValues);
      deviceId++; // Increment deviceId
    }

    // Insert tags for this gateway and prepare JSON output for tags
    const allTags = [];
    for (const tagName of inputData.tags) {
      // Generate tagId based only on gateway_id
      const tagQuery = `
        INSERT INTO public.tags
        ("name", "sourceId", alias_name, gateway_id, "dataTypeId", "tagId")
        VALUES
        ($1, $2, $3, $4, $5, $6);
      `;
      const tagValues = [
        tagName, // name
        deviceId - 1, // Link to the last device sourceId
        tagName, // alias_name
        gatewayId, // gateway_id
        5, // dataTypeId
        tagId // tagId based on gateway_id, unique per gateway
      ];

      await client.query(tagQuery, tagValues);
      tagId++; // Increment tagId for each new tag

      // Prepare JSON data for tags
      allTags.push({
        gateway_id: gatewayId,
        deviceId: deviceId - 1,
        tagId: tagId - 1,
        name: tagName
      });
    }

    // Write tags to JSON file
    fs.writeFileSync(tagJsonFilePath, JSON.stringify(allTags, null, 2));

    console.log(`Data inserted successfully for gateway_id = ${gatewayId} and tags written to JSON file.`);
  } catch (err) {
    console.error('Error inserting data:', err.message);
  }
};

// Main function to execute all insertions
const main = async () => {
  try {
    await client.connect();
    console.log('Connected to PostgreSQL database.');

    await insertData();
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.end();
    console.log('Disconnected from PostgreSQL database.');
  }
};

// Run the script
main();



