const cron = require('node-cron');
const { MongoClient } = require('mongodb');
const Decimal = require('decimal.js');
const fs = require('fs');
const path = require('path');

// MongoDB connection details
const URI = 'mongodb://134.209.159.165:27015/';
const DATABASE_NAME = 'Prism_1';
const RAW_DATA_COLLECTION = 'energy_meters_raw_data';
const FIVE_MIN_DATA_COLLECTION = 'energy_meters_5min_data';
const FIFTEEN_MIN_DATA_COLLECTION = 'energy_meters_15min_data';
const HOURLY_DATA_COLLECTION = 'energy_meters_hourly_data';

const GATEWAY_ID = [108];
const FACILITY_ID = 3;
const C_ID = 73;
const SOURCE_IDS = [39,68,69,70,71,72,73,74,75,76,77];
const TAG_IDS = [1, 2, 3, 4, 5, 6, 7];

const START_DATE = new Date('2024-09-05T12:00:00Z');
const END_DATE = new Date('2024-09-05T12:10:00Z');

// Set start and end dates for the local timezone
// const START_DATE = new Date('2024-09-03T00:00:00'); // Local time
// const END_DATE = new Date('2024-09-03T02:00:00');   // Local time


const formatDecimal = (value) => new Decimal(value).toFixed(2);

async function main() {
    const client = new MongoClient(URI);
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const database = client.db(DATABASE_NAME);

        // Use existing collections for storing aggregated data
        const rawDATACOLLECTION = database.collection(RAW_DATA_COLLECTION);
        const fiveMinDataCollection = database.collection(FIVE_MIN_DATA_COLLECTION);
        const fifteenMinDataCollection = database.collection(FIFTEEN_MIN_DATA_COLLECTION);
        const hourlyDataCollection = database.collection(HOURLY_DATA_COLLECTION);

        let startEpoch = Math.floor(START_DATE.getTime() / 1000);
        const endEpoch = Math.floor(END_DATE.getTime() / 1000);   
        const intervalInSeconds = 60;
        console.log(`Start Epoch: ${startEpoch}, End Epoch: ${endEpoch}`);

        // const latestDocument = await getLatestDocsForEachTag(cumTagIDS, rawDATACOLLECTION)
        // console.log("latestDocument", latestDocument)
        // getLatestDoc_2(reminTagIds, rawDATACOLLECTION, reminlatestDoc)

        // Generate raw data and store it in files instead of MongoDB
        // await generateDataAtInterval(startEpoch, endEpoch, 60, async (currentEpoch) => {
        //     console.log(`Generating raw data for epoch: ${currentEpoch}`);
        //     await generateRawData(currentEpoch);
        // });

        // while (startEpoch <= endEpoch) {
        //     await generateRawData(startEpoch);
        //     startEpoch += intervalInSeconds;
        //     await new Promise(resolve => setTimeout(resolve, 0));
        // }

        while (startEpoch <= endEpoch) {
            await generateRawData(startEpoch);
            startEpoch += intervalInSeconds;
            await new Promise(resolve => setTimeout(resolve, 0));
        }

        // Use the existing collections for aggregated data
        await generateAggregatedDataAtInterval(startEpoch, endEpoch, 300, fiveMinDataCollection);
        await generateAggregatedDataAtInterval(startEpoch, endEpoch, 900, fifteenMinDataCollection);
        await generateAggregatedDataAtInterval(startEpoch, endEpoch, 3600, hourlyDataCollection);

    } catch (error) {
        console.error('Error in main function:', error);
    } finally {
        client.close();
    }
}

async function generateDataAtInterval(startEpoch, endEpoch, intervalInSeconds, generateDataFunc) {
    let currentEpoch = startEpoch;
    while (currentEpoch <= endEpoch) {
        await generateDataFunc(currentEpoch);
        currentEpoch += intervalInSeconds;
        await new Promise(resolve => setTimeout(resolve, 0));
    }
    console.log(`Data generation completed for interval: ${intervalInSeconds} seconds.`);
}

// async function generateRawData(currentEpoch) {
//     try {
//         const rawData = [];
//         for (const gatewayId of GATEWAY_ID) {
//             for (const sourceId of SOURCE_IDS) {
//                 for (const tagId of TAG_IDS) {
//                     const lastRandomValue = Math.random() * 10; // Simulate last value
//                     let newValue;
//                     do {
//                         const increment = Math.random() * 0.5;
//                         newValue = parseFloat((lastRandomValue + increment).toFixed(2));
//                     } while (newValue <= lastRandomValue);

//                     const rawdoc = {
//                         t: `${gatewayId}_${sourceId}_${tagId}`,
//                         gw: gatewayId,
//                         facId: FACILITY_ID,
//                         cId: C_ID,
//                         src: sourceId,
//                         tag: tagId,
//                         ts: currentEpoch,
//                         v: newValue,
//                     };

//                     rawData.push(rawdoc);
//                     console.log('Generated raw document:', rawdoc);
//                 }
//             }
//         }

//         const directoryPath = 'C:\\Daacoworks-Files\\file_write_script\\Test_Files_Write';
//         const filePath = path.join(directoryPath, `raw_data_${currentEpoch}.json`);

//         // Write the raw data to a file instead of MongoDB
//         fs.writeFileSync(filePath, JSON.stringify(rawData, null, 2));
//         console.log(`Raw data written to file: ${filePath}`);
//     } catch (error) {
//         console.error('Error generating raw data:', error);
//     }
// }

// async function generateRawData(currentEpoch) {
//     try {
//         const rawData = [];
//         for (const gatewayId of GATEWAY_ID) {
//             for (const sourceId of SOURCE_IDS) {
//                 for (const tagId of TAG_IDS) {
//                     const lastRandomValue = Math.random() * 10; // Simulate last value
//                     let newValue;
//                     do {
//                         const increment = Math.random() * 0.5;
//                         newValue = parseFloat((lastRandomValue + increment).toFixed(2));
//                     } while (newValue <= lastRandomValue);

//                     const rawdoc = {
//                         t: `${gatewayId}_${sourceId}_${tagId}`,
//                         gw: gatewayId,
//                         facId: FACILITY_ID,
//                         cId: C_ID,
//                         src: sourceId,
//                         tag: tagId,
//                         ts: currentEpoch,
//                         v: newValue,
//                     };

//                     rawData.push(rawdoc);
//                     console.log('Generated raw document:', rawdoc);
//                 }
//             }
//         }

//         // Define the directory and file path
//         const directoryPath = 'C:\\Daacoworks-Files\\file_write_script\\Test_Files_Write';
//         const filePath = path.join(directoryPath, 'all_raw_data.json');

//         // Write the raw data to a single JSON file in the specified directory
//         fs.writeFileSync(filePath, JSON.stringify(rawData, null, 2));
//         console.log(`Raw data written to file: ${filePath}`);
//     } catch (error) {
//         console.error('Error generating raw data:', error);
//     }
// }



// let cumTagIDS = [1, 3, 5, 7]
// let reminTagIds = [2,4,6]

// async function generateRawData(startEpoch, reminlatestDoc, latestDoc) {
//     const client = new MongoClient(URI);
//     try {
//         await client.connect();
//         console.log('Connected to MongoDB');

//         const database = client.db(DATABASE_NAME);
//         const rawDataCollection = database.collection(RAW_DATA_COLLECTION);
//         let currentEpoch = startEpoch; // Start with the initial epoch time
//         let cumTagsLastValue = {};
//         let remincumTagsLastValue = {};

//         // Debugging: Log the received documents
//         console.log('Received latestDoc:', latestDoc);
//         console.log('Received reminlatestDoc:', reminlatestDoc);

//         // Initialize cumTagsLastValue
//         for (const tagId of cumTagIDS) {
//             if (latestDoc && latestDoc[tagId]) {
//                 console.log(`Tag ID ${tagId} found in latestDoc with value:`, latestDoc[tagId].v);
//             } else {
//                 console.warn(`Tag ID ${tagId} not found in latestDoc. Defaulting to 0.`);
//             }
//             cumTagsLastValue[tagId] = latestDoc && latestDoc[tagId] ? latestDoc[tagId].v : 0;
//         }
//         console.log('Initialized cumTagsLastValue:', cumTagsLastValue);

//         // Initialize remincumTagsLastValue
//         for (const tagId of reminTagIds) {
//             if (reminlatestDoc && reminlatestDoc[tagId]) {
//                 console.log(`Tag ID ${tagId} found in reminlatestDoc with value:`, reminlatestDoc[tagId].v);
//             } else {
//                 console.warn(`Tag ID ${tagId} not found in reminlatestDoc. Defaulting to 0.`);
//             }
//             remincumTagsLastValue[tagId] = reminlatestDoc && reminlatestDoc[tagId] ? reminlatestDoc[tagId].v : 0;
//         }
//         console.log('Initialized remincumTagsLastValue:', remincumTagsLastValue);

//         const rawData = [];
//         for (const gatewayId of GATEWAY_ID) {
//             for (const sourceId of SOURCE_IDS) {
//                 for (const tagId of TAG_IDS) {
//                     let newValue;
//                     if (cumTagIDS.includes(tagId)) {
//                         // Use the value from cumTagsLastValue if tagId is in cumTagIDS
//                         let lastvalue = cumTagsLastValue[tagId] || 0;
//                         newValue = parseFloat((lastvalue + Math.random() * 0.5).toFixed(2));
//                         console.log("lastvalue", lastvalue);
//                         console.log("cumTagIDS values", newValue);
//                     } else if (reminTagIds.includes(tagId)) { // Fixed syntax here
//                         // Use random value for other tag IDs
//                         let reminlastvalue = remincumTagsLastValue[tagId] || 0; // Simulate last value
//                         const increment = Math.random() * 0.5;
//                         newValue = parseFloat((reminlastvalue + increment).toFixed(2));
//                         console.log("reminlastvalue", reminlastvalue);
//                         console.log("reminTagIds values", newValue);
//                     } else {
//                         // Handle tagIds that are neither in cumTagIDS nor reminTagIds
//                         console.warn(`Tag ID ${tagId} not found in either cumTagIDS or reminTagIds.`);
//                         newValue = 0; // or some other default behavior
//                     }

//                     const rawdoc = {
//                         t: `${gatewayId}_${sourceId}_${tagId}`,
//                         gw: gatewayId,
//                         facId: FACILITY_ID,
//                         cId: C_ID,
//                         src: sourceId,
//                         tag: tagId,
//                         ts: currentEpoch,  // Assign currentEpoch for each document
//                         v: newValue,
//                     };

//                     rawData.push(rawdoc);
//                     console.log('Generated raw document:', rawdoc);

//                     // Increment the timestamp by 1 minute (60 seconds)
//                     // currentEpoch += 60;
//                 }
//             }
//         }

//         // Insert the raw data into MongoDB
//         await rawDataCollection.insertMany(rawData);
//         console.log(`Raw data inserted into MongoDB for epoch: ${startEpoch}`);
//     } catch (error) {
//         console.error('Error generating raw data:', error);
//     } finally {
//         await client.close();
//     }
// }

// let cumTagIDS = [1, 3, 5, 7]
// async function generateRawData(startEpoch, latestDoc) {
//     const client = new MongoClient(URI);
//     try {
//         await client.connect();
//         console.log('Connected to MongoDB');

//         const database = client.db(DATABASE_NAME);
//         const rawDataCollection = database.collection(RAW_DATA_COLLECTION);
//         let currentEpoch = startEpoch; // Start with the initial epoch time
//         let cumTagsLastValue = {}

//         const latestDocuments = await getLatestDocsForEachTag(cumTagIDS, rawDataCollection)
//         console.log("latestDocuments", latestDocuments)
//         let cumTagsLastValue_1 = new Map();

//         // First loop: Loop through each gateway
//         for (const gatewayId of GATEWAY_ID) {
//             // Second loop: Loop through each source
//             for (const sourceId of SOURCE_IDS) {
//                 // Third loop: Loop through each tagId to populate the Map with the v field from latestDocuments
//                 for (const tagId of cumTagIDS) {
//                     if (latestDocuments[tagId]) {
//                         cumTagsLastValue_1.set(tagId, latestDocuments[tagId].v);
//                     } else {
//                         // If no document exists for this tag, set an initial random value
//                         cumTagsLastValue_1.set(tagId, Math.random());
//                     }
//                 }

//                 console.log('Latest documents for specified tags:', cumTagsLastValue_1);
//             }
//         }
//         const rawData = [];
//         for (const gatewayId of GATEWAY_ID) {
//             for (const sourceId of SOURCE_IDS) {
//                 for (const tagId of TAG_IDS) {
//                     const lastRandomValue = Math.random() * 10; // Simulate last value
//                     cumTagsLastValue = lastRandomValue
//                     let newValue;
//                     do {
//                         const increment = Math.random() * 0.5;
//                         newValue = parseFloat((lastRandomValue + increment).toFixed(2));
//                     } while (newValue <= lastRandomValue);

//                     const rawdoc = {
//                         t: `${gatewayId}_${sourceId}_${tagId}`,
//                         gw: gatewayId,
//                         facId: FACILITY_ID,
//                         cId: C_ID,
//                         src: sourceId,
//                         tag: tagId,
//                         ts: currentEpoch,  // Assign currentEpoch for each document
//                         v: newValue_1,
//                     };

//                     rawData.push(rawdoc);
//                     console.log('Generated raw document:', rawdoc);

//                     // Increment the timestamp by 1 minute (60 seconds)
//                     currentEpoch += 60;
//                 }
//             }
//         }

//         // Insert the raw data into MongoDB
//         await rawDataCollection.insertMany(rawData);
//         console.log(`Raw data inserted into MongoDB for epoch: ${startEpoch}`);
//     } catch (error) {
//         console.error('Error generating raw data:', error);
//     } finally {
//         await client.close();
//     }
// }


// async function generateRawData(startEpoch) {
//     try {
//         const rawData = [];
//         let currentEpoch = startEpoch; // Start with the initial epoch time

//         for (const gatewayId of GATEWAY_ID) {
//             for (const sourceId of SOURCE_IDS) {
//                 for (const tagId of TAG_IDS) {
//                     const lastRandomValue = Math.random() * 10; // Simulate last value
//                     let newValue;
//                     do {
//                         const increment = Math.random() * 0.5;
//                         newValue = parseFloat((lastRandomValue + increment).toFixed(2));
//                     } while (newValue <= lastRandomValue);

//                     const rawdoc = {
//                         t: `${gatewayId}_${sourceId}_${tagId}`,
//                         gw: gatewayId,
//                         facId: FACILITY_ID,
//                         cId: C_ID,
//                         src: sourceId,
//                         tag: tagId,
//                         ts: currentEpoch,  // Assign currentEpoch for each document
//                         v: newValue,
//                     };

//                     rawData.push(rawdoc);
//                     console.log('Generated raw document:', rawdoc);

//                     // Increment the timestamp by 1 minute (60 seconds)
//                     currentEpoch += 60;
//                 }
//             }
//         }

//         // Define the directory and file path
//         const directoryPath = 'C:\\Daacoworks-Files\\file_write_script\\Test_Files_Write';
//         const filePath = path.join(directoryPath, 'all_raw_data.json');

//         // Write the raw data to a single JSON file in the specified directory
//         fs.writeFileSync(filePath, JSON.stringify(rawData, null, 2));
//         console.log(`Raw data written to file: ${filePath}`);
//     } catch (error) {
//         console.error('Error generating raw data:', error);
//     }
// }




// async function generateRawData(startEpoch, lastestDoc, reminlatestDoc) {
//     const client = new MongoClient(URI);
//     try {
//         await client.connect();
//         console.log('Connected to MongoDB');

//         const database = client.db(DATABASE_NAME);
//         const rawDataCollection = database.collection(RAW_DATA_COLLECTION);
//         let currentEpoch = startEpoch; // Start with the initial epoch time
//         let cumTagsLastValue = {};
//         let remincumTagsLastValue = {};

//         for (const tagId of cumTagIDS) {
//             cumTagsLastValue[tagId] = lastestDoc && lastestDoc[tagId] ? lastestDoc[tagId].v : 0; // Default to 0 if no last value
//         }
//         console.log('Initialized cumTagsLastValue:', cumTagsLastValue);
//         for (const tagId of reminTagIds) {
//             remincumTagsLastValue[tagId] = reminlatestDoc && reminlatestDoc[tagId] ? reminlatestDoc[tagId].v : 0; // Default to 0 if no last value
//         }
//         console.log('Initialized remincumTagsLastValue:', remincumTagsLastValue);

//         const rawData = [];
//         for (const gatewayId of GATEWAY_ID) {
//             for (const sourceId of SOURCE_IDS) {
//                 for (const tagId of TAG_IDS) {
//                     let newValue;
//                     if (cumTagIDS.includes(tagId)) {
//                         // Use the value from cumTagsLastValue if tagId is in cumTagIDS
//                         let lastvalue = cumTagsLastValue[tagId] || 0;
//                         // const RandomValue = Math.random() * 10; // Simulate last value
//                         // lastvalue[RandomValue];
//                         newValue = parseFloat((lastvalue + Math.random() * 0.5).toFixed(2));
//                         console.log("lastvalue",lastvalue)
//                         console.log("cumTagIDS values",newValue)
//                     } else (reminTagIds.includes(tagId)); {
//                         // Use random value for other tag IDs
//                         let reminlastvalue = remincumTagsLastValue[tagId] || 0; // Simulate last value
//                         const increment = Math.random() * 0.5;
//                         newValue = parseFloat((reminlastvalue + increment).toFixed(2));
//                         console.log("reminlastvalue",reminlastvalue)
//                         console.log("reminTagIds values",newValue)
//                     }

//                     const rawdoc = {
//                         t: `${gatewayId}_${sourceId}_${tagId}`,
//                         gw: gatewayId,
//                         facId: FACILITY_ID,
//                         cId: C_ID,
//                         src: sourceId,
//                         tag: tagId,
//                         ts: currentEpoch,  // Assign currentEpoch for each document
//                         v: newValue,
//                     };

//                     rawData.push(rawdoc);
//                     console.log('Generated raw document:', rawdoc);

//                     // Increment the timestamp by 1 minute (60 seconds)
//                     // currentEpoch += 60;
//                 }
//             }
//         }

//         // Insert the raw data into MongoDB
//         await rawDataCollection.insertMany(rawData);
//         console.log(`Raw data inserted into MongoDB for epoch: ${startEpoch}`);
//     } catch (error) {
//         console.error('Error generating raw data:', error);
//     } finally {
//         await client.close();
//     }
// }


let reminTagIds = [2,4,6]

// async function generateRawData(startEpoch, latestDoc) {
//     const client = new MongoClient(URI);
//     try {
//         await client.connect();
//         console.log('Connected to MongoDB');

//         const database = client.db(DATABASE_NAME);
//         const rawDataCollection = database.collection(RAW_DATA_COLLECTION);
//         let currentEpoch = startEpoch; // Start with the initial epoch time
//         let cumTagsLastValue = {};

//         // Build an array of full `t` field values for all gateways, sources, and tags
//         let tValues = [];
//         for (const gatewayId of GATEWAY_ID) {
//             for (const sourceId of SOURCE_IDS) {
//                 for (const tagId of cumTagIDS) {
//                     tValues.push(`${gatewayId}_${sourceId}_${tagId}`);
//                 }
//             }
//         }

//         // Fetch latest documents for each full `t` value
//         const latestDocuments = await getLatestDocsForEachTag(tValues, rawDataCollection);
//         console.log("latestDocuments", latestDocuments);

//         // Create a Map to store tagId and corresponding `v` field values
//         let cumTagsLastValue_1 = new Map();

//         // Populate the map with the last known value for each tagId
//         for (const tValue of tValues) {
//             const tagId = tValue.split('_')[2]; // Extract tagId from `t` value

//             if (latestDocuments[tValue]) {
//                 cumTagsLastValue_1.set(tagId, latestDocuments[tValue].v);
//             } else {
//                 // If no document exists for this tag, set an initial random value
//                 cumTagsLastValue_1.set(tagId, Math.random() * 5);
//             }
//         }

//         console.log('Latest documents for specified tags:', cumTagsLastValue_1);

//         const rawData = [];
//         for (const gatewayId of GATEWAY_ID) {
//             for (const sourceId of SOURCE_IDS) {
//                 for (const tagId of TAG_IDS) {
//                     // Retrieve the last value for this tagId from the Map
//                     let lastValue = cumTagsLastValue_1.get(tagId) || Math.random() * 10;

//                     // Generate new value
//                     let newValue;
//                     do {
//                         const increment = Math.random() * 0.5;
//                         newValue = parseFloat((lastValue + increment).toFixed(2));
//                     } while (newValue <= lastValue);

//                     // Create a new document
//                     const rawdoc = {
//                         t: `${gatewayId}_${sourceId}_${tagId}`,
//                         gw: gatewayId,
//                         facId: FACILITY_ID,
//                         cId: C_ID,
//                         src: sourceId,
//                         tag: tagId,
//                         ts: currentEpoch,  // Assign currentEpoch for each document
//                         v: newValue, // Set the value from the map
//                     };

//                     rawData.push(rawdoc);
//                     console.log('Generated raw document:', rawdoc);

//                     // Increment the timestamp by 1 minute (60 seconds)
//                     currentEpoch += 60;
//                 }
//             }
//         }

//         // Insert the raw data into MongoDB
//         await rawDataCollection.insertMany(rawData);
//         console.log(`Raw data inserted into MongoDB for epoch: ${startEpoch}`);
//     } catch (error) {
//         console.error('Error generating raw data:', error);
//     } finally {
//         await client.close();
//     }
// }     


const cumTagIDS = [1, 3, 5, 7];

async function generateRawData(startEpoch) {
    const client = new MongoClient(URI);
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const database = client.db(DATABASE_NAME);
        const rawDataCollection = database.collection(RAW_DATA_COLLECTION);
        let currentEpoch = startEpoch; // Start with the initial epoch time

        // Map to store the last known values of cum tags
        let cumTagsLastValue_1 = new Map();

        // Build an array of full `t` field values for all gateways, sources, and tags
        for (const gatewayId of GATEWAY_ID) {
            for (const sourceId of SOURCE_IDS) {
                for (const tagId of cumTagIDS) {
                    const tagValue = `${gatewayId}_${sourceId}_${tagId}`;

                    // Fetch the latest document for the tag
                    const latestDocument = await getLatestDocForTag(tagValue, rawDataCollection);
                    console.log(`Latest document for ${tagValue}:`, latestDocument);

                    if (cumTagIDS.includes(parseInt(tagId))) {
                        // Condition for cumTagIDS (1, 3, 5, 7)
                        if (latestDocument) {
                            // If latestDocument exists, check if 'v' is null
                            let value = latestDocument.v !== null ? latestDocument.v : 0; // Set to 0 if null
                            cumTagsLastValue_1.set(tagId, value); // Store the last value or 0
                        } else {
                            // If no document exists for this tag, set a random initial value between 0 and 5
                            cumTagsLastValue_1.set(tagId, Math.random() * 5);
                        }
                    } else {
                        // Condition for tags NOT in cumTagIDS (i.e., other tags)
                        // Set a random value between 0 and 10 for these other tags
                        cumTagsLastValue_1.set(tagId, Math.random() * 10);
                    }                    
                }
            }
        }

        console.log('Latest documents for specified tags:', cumTagsLastValue_1);

        const rawData = [];

        for (const gatewayId of GATEWAY_ID) {
            for (const sourceId of SOURCE_IDS) {
                const timestampForOnemins = currentEpoch;
                for (const tagId of TAG_IDS) {
                    // Retrieve the last value for this tagId from the Map
                    let lastValue = cumTagsLastValue_1.get(tagId) || Math.random() * 10;

                    // Generate a new value with a small increment
                    const increment = Math.random() * 0.5;
                    const newValue = parseFloat((lastValue + increment).toFixed(2));

                    // Create a new document
                    const rawDoc = {
                        t: `${gatewayId}_${sourceId}_${tagId}`,
                        gw: gatewayId,
                        facId: FACILITY_ID,
                        cId: C_ID,
                        src: sourceId,
                        tag: tagId,
                        ts: startEpoch,  // Assign currentEpoch for each document
                        v: newValue, // Set the value from the map
                    };

                    rawData.push(rawDoc);
                    console.log('Generated raw document:', rawDoc);
                }
            }
        }

        // Insert the raw data into MongoDB
        await rawDataCollection.insertMany(rawData);
        console.log(`Raw data inserted into MongoDB for epoch: ${startEpoch}`);
    } catch (error) {
        console.error('Error generating raw data:', error);
    } finally {
        await client.close();
    }
}


// async function generateRawData(startEpoch, latestDoc) {
//     const client = new MongoClient(URI);
//     try {
//         await client.connect();
//         console.log('Connected to MongoDB');

//         const database = client.db(DATABASE_NAME);
//         const rawDataCollection = database.collection(RAW_DATA_COLLECTION);
//         let currentEpoch = startEpoch; // Start with the initial epoch time
//         let cumTagsLastValue = {};

//         const latestDocuments = await getLatestDocsForEachTag(cumTagIDS, rawDataCollection);
//         console.log("latestDocuments", latestDocuments);

//         // Create a Map to store tagId and corresponding v field values
//         let cumTagsLastValue_1 = new Map();

//         // First loop: Loop through each gateway
//         for (const gatewayId of GATEWAY_ID) {
//             // Second loop: Loop through each source
//             for (const sourceId of SOURCE_IDS) {
//                 // Third loop: Loop through each tagId to populate the Map with the v field from latestDocuments
//                 for (const tagId of cumTagIDS) {

//                     if (latestDocuments[tagId]) {
//                         cumTagsLastValue_1.set(tagId, latestDocuments[tagId].v);
//                     } else {
//                         // If no document exists for this tag, set an initial random value
//                         cumTagsLastValue_1.set(tagId, Math.random() * 5);
//                     }
//                 }

//                 console.log('Latest documents for specified tags:', cumTagsLastValue_1);
//             }
//         }

//         const rawData = [];
//         for (const gatewayId of GATEWAY_ID) {
//             for (const sourceId of SOURCE_IDS) {
//                 for (const tagId of TAG_IDS) {
//                     // Retrieve the last value for this tagId from the Map
//                     let lastValue = cumTagsLastValue_1.get(tagId) || Math.random() * 10;

//                     // Generate new value
//                     let newValue;
//                     do {
//                         const increment = Math.random() * 0.5;
//                         newValue = parseFloat((lastValue + increment).toFixed(2));
//                     } while (newValue <= lastValue);

//                     // Create a new document
//                     const rawdoc = {
//                         t: `${gatewayId}_${sourceId}_${tagId}`,
//                         gw: gatewayId,
//                         facId: FACILITY_ID,
//                         cId: C_ID,
//                         src: sourceId,
//                         tag: tagId,
//                         ts: currentEpoch,  // Assign currentEpoch for each document
//                         v: newValue, // Set the value from the map
//                     };

//                     rawData.push(rawdoc);
//                     console.log('Generated raw document:', rawdoc);

//                     // Increment the timestamp by 1 minute (60 seconds)
//                     currentEpoch += 60;
//                 }
//             }
//         }

//         // Insert the raw data into MongoDB
//         await rawDataCollection.insertMany(rawData);
//         console.log(`Raw data inserted into MongoDB for epoch: ${startEpoch}`);
//     } catch (error) {
//         console.error('Error generating raw data:', error);
//     } finally {
//         await client.close();
//     }
// }


async function generateAggregatedDataAtInterval(startEpoch, endEpoch, intervalInSeconds, outputCollection) {
    let currentStartEpoch = startEpoch;
    let currentEndEpoch = currentStartEpoch + intervalInSeconds;

    while (currentStartEpoch < endEpoch) {
        console.log(`Processing aggregation from ${currentStartEpoch} to ${currentEndEpoch} for interval ${intervalInSeconds} seconds.`);

        try {
            await generateAggregatedData(outputCollection, currentStartEpoch, currentEndEpoch);
        } catch (error) {
            console.error(`Error generating aggregated data for interval ${currentStartEpoch} to ${currentEndEpoch}:`, error);
        }

        currentStartEpoch += intervalInSeconds;
        currentEndEpoch = Math.min(currentStartEpoch + intervalInSeconds, endEpoch);

        console.log(`Waiting before processing next interval (${intervalInSeconds} seconds)...`);
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    console.log(`Completed aggregation for interval: ${intervalInSeconds} seconds.`);
}

async function generateAggregatedData(outputCollection, startEpoch, endEpoch) {
    try {
        console.log(`Aggregating data between ${startEpoch} and ${endEpoch}`);

        // Replace this with the file reading logic or use mock data for aggregation
        const pipeline = [
            { $match: { ts: { $gte: startEpoch, $lt: endEpoch } } },
            {
                $group: {
                    _id: '$t',
                    min: { $min: '$v' },
                    max: { $max: '$v' },
                    avg: { $avg: '$v' },
                    count: { $sum: 1 }
                }
            },
            {
                $project: {
                    t: '$_id',
                    min: 1,
                    max: 1,
                    avg: { $round: ['$avg', 2] },
                    cnt: '$count'
                }
            }
        ];

        const cursor = outputCollection.aggregate(pipeline);
        const lastAggregation = await getLastAggregatedData(outputCollection);

        let foundData = false;
        for await (const result of cursor) {
            foundData = true;
            console.log(`Aggregated result: ${JSON.stringify(result)}`);
            await storeAggregatedData(lastAggregation, result, outputCollection, endEpoch);
        }

        if (!foundData) {
            console.log(`No data found for aggregation between ${startEpoch} and ${endEpoch}`);
        }

        console.log(`Aggregation completed for period ${startEpoch} to ${endEpoch}`);
    } catch (error) {
        console.error('Error generating aggregated data:', error);
    }
}

async function getLatestDoc(cumTagIDS, Collection) {
    try {
        const query = { tag: { $in: cumTagIDS } }; // Query to match tags [1, 3, 5, 7]
        const latestDoc = await Collection.find(query).sort({ ts: -1 }).limit(1).next();
        console.log(`Last cumTagIDS : ${JSON.stringify(latestDoc)}`);
        return latestDoc;
    } catch (error) {
        console.error('Error getting last aggregated data:', error);
    }
}

// async function getLatestDocsForEachTag(cumTagIDS, Collection) {
//     const latestDocs = {};

//     try {
//         for (const tag of cumTagIDS) {
//             const query = { t: tag }; // Query for each tag
//             const latestDoc = await Collection.find(query).sort({ ts: -1 }).limit(1).next();
//             latestDocs[tag] = latestDoc; // Store the latest document for the tag
//             console.log(`Latest document for tag ${tag}: ${JSON.stringify(latestDoc)}`);
//         }
        
//         return latestDocs;
//     } catch (error) {
//         console.error('Error getting latest documents for tags:', error);
//     }
// }


async function getLatestDocForTag(tagValue, collection) {
    try {
        const query = { t: tagValue }; // Query using full `t` value
        const latestDoc = await collection.find(query).sort({ ts: -1 }).limit(1).next();
        return latestDoc; // Return the full latest document
        console.log("!!!!!!!latestDoc", latestDoc)
    } catch (error) {
        console.error('Error getting latest document for tag:', error);
        return null;
    }
}


// async function getLatestDocsForEachTag(tValues, Collection) {
//     const latestDocs = {};

//     try {
//         for (const tValue of tValues) {
//             const query = { t: tValue }; // Query using full `t` value
//             const latestDoc = await Collection.find(query).sort({ ts: -1 }).limit(1).next();
//             latestDocs[tValue] = latestDoc; // Store the latest document for the `t` value
//             console.log(`Latest document for ${tValue}: ${JSON.stringify(latestDoc)}`);
//         }
        
//         return latestDocs;
//     } catch (error) {
//         console.error('Error getting latest documents for tags:', error);
//     }
// }

async function getLastAggregatedData(outputCollection) {
    try {
        const lastDoc = await outputCollection.find().sort({ ts: -1 }).limit(1).next();
        console.log(`Last aggregated data document: ${JSON.stringify(lastDoc)}`);
        return lastDoc;
    } catch (error) {
        console.error('Error getting last aggregated data:', error);
    }
}

function getLastCumulativeValue(lastDoc) {
    return lastDoc ? lastDoc.cum : 0;
}

async function storeAggregatedData(lastAggregation, result, aggCollection, endTimeEpoch) {
    try {
        const tagIdx = `${result.t}`;
        const min = result.min !== null ? parseFloat(result.min.toFixed(2)) : 0;
        const max = result.max !== null ? parseFloat(result.max.toFixed(2)) : 0;
        const avg = result.avg !== null ? parseFloat(result.avg.toFixed(2)) : 0;

        const previousCum = getLastCumulativeValue(lastAggregation);
        const cum = parseFloat((previousCum + avg).toFixed(2));
        const use = parseFloat((Math.random() * (240 - 215) + 215).toFixed(2));

        const [GATEWAY_ID, SOURCE_IDS, TAG_IDS] = tagIdx.split("_").map(Number);

        const aggregatedDoc = {
            t: tagIdx,
            ts: endTimeEpoch,
            gw: GATEWAY_ID,
            facId: FACILITY_ID,
            cId: C_ID,
            src: SOURCE_IDS,
            tag: TAG_IDS,
            min: min,
            max: max,
            avg: use,
            cum: cum,
            cnt: result.cnt,
            use: use
        };

        await aggCollection.insertOne(aggregatedDoc);
        console.log('Inserted aggregated document:', aggregatedDoc);
    } catch (error) {
        console.error('Error storing aggregated data:', error);
    }
}

main().catch(console.error);
// getLatestDoc(cumTagIDS, RAW_DATA_COLLECTION)
// Schedule the job to run every minute using node-cron
let startTimeEpoch = Math.floor(Date.now() / 1000);
// cron.schedule('* * * * *', () => {
//     console.log('Running generateRawData every minute...');
//     generateRawData(startTimeEpoch);  // Pass the current epoch time
//     startTimeEpoch += 60;  // Increment the starting time by 1 minute for the next run
// });

















