// const cron = require('node-cron');
// const { MongoClient } = require('mongodb');
// const Decimal = require('decimal.js');

// // MongoDB connection details
// const URI = 'mongodb://localhost:27017/';
// const DATABASE_NAME = 'DemoDatas';
// const RAW_DATA_COLLECTION = 'totalizer_raw_data';
// const FIVE_MIN_DATA_COLLECTION = 'totalizer_5min_data';
// const HOURLY_DATA_COLLECTION = 'totalizer_hourly_data';
// const DAILY_DATA_COLLECTION = 'totalizer_daily_data';

// const GATEWAY_ID = [134];
// const FACILITY_ID = 5;
// const C_ID = 73;
// const SOURCE_IDS = [2, 3];
// const TAG_IDS = [83, 115];

// const START_DATE = new Date('2024-09-05T12:00:00Z');
// const END_DATE = new Date('2024-09-05T12:10:00Z');

// // Helper function to format decimal values
// const formatDecimal = (value) => new Decimal(value).toFixed(2);

// async function main() {
//     const client = new MongoClient(URI);
//     try {
//         await client.connect();
//         console.log('Connected to MongoDB');

//         const database = client.db(DATABASE_NAME);
//         const rawDataCollection = database.collection(RAW_DATA_COLLECTION);
//         const fiveMinDataCollection = database.collection(FIVE_MIN_DATA_COLLECTION);
//         const hourlyDataCollection = database.collection(HOURLY_DATA_COLLECTION);
//         const dailyDataCollection = database.collection(DAILY_DATA_COLLECTION);

//         // let startEpoch = Math.floor(START_DATE.getTime() / 1000);
//         // const endEpoch = Math.floor(END_DATE.getTime() / 1000);
//         // const startTime = Math.floor(START_DATE.getTime() / 1000);
//         // const intervalInSeconds = 60;

//         // console.log(`Start Epoch: ${startEpoch}, End Epoch: ${endEpoch}`);

//         // while (startEpoch <= endEpoch) {
//         //     await generateRawData(startEpoch);
//         //     startEpoch += intervalInSeconds;
//         //     await new Promise(resolve => setTimeout(resolve, 0));
//         // }

//         // console.log('Raw data generation completed.');

//         // // Generate aggregated data at specified intervals
//         // await generateAggregatedDataAtInterval(startEpoch, endEpoch, 300, fiveMinDataCollection);   // 5-minute data
//         // await generateAggregatedDataAtInterval(startEpoch, endEpoch, 3600, hourlyDataCollection);   // Hourly data
//         // await generateAggregatedDataAtInterval(startEpoch, endEpoch, 86400, dailyDataCollection);   // Daily data

//         let startEpoch = Math.floor(START_DATE.getTime() / 1000);
//         const endEpoch = Math.floor(END_DATE.getTime() / 1000);
//         const intervalInSeconds = 60;

//         console.log(`Start Epoch: ${startEpoch}, End Epoch: ${endEpoch}`);

//         while (startEpoch <= endEpoch) {
//             await generateRawData(startEpoch);  // Generate raw data for the current epoch

//             // Call aggregation methods immediately after generating raw data
//             await generateAggregatedDataAtInterval(startEpoch, endEpoch, 300, fiveMinDataCollection);   // 5-minute data
//             await generateAggregatedDataAtInterval(startEpoch, endEpoch, 3600, hourlyDataCollection);   // Hourly data
//             await generateAggregatedDataAtInterval(startEpoch, endEpoch, 86400, dailyDataCollection);   // Daily data

//             startEpoch += intervalInSeconds;  // Move to the next epoch
//             await new Promise(resolve => setTimeout(resolve, 0));  // Yield to the event loop
//         }

//         console.log('Raw data generation completed.');



//         // await generateAggregatedDataAtInterval(START_DATE.getTime() / 1000, END_DATE.getTime() / 1000, 300, fiveMinDataCollection);
//         // await generateAggregatedDataAtInterval(START_DATE.getTime() / 1000, END_DATE.getTime() / 1000, 3600, hourlyDataCollection);
//         // await generateAggregatedDataAtInterval(START_DATE.getTime() / 1000, END_DATE.getTime() / 1000, 86400, dailyDataCollection);

//     } catch (error) {
//         console.error('Error in main function:', error);
//     } finally {
//         await client.close();
//     }
// }

// async function generateRawData(startEpoch) {
//     const client = new MongoClient(URI);
//     try {
//         await client.connect();
//         console.log('Connected to MongoDB');

//         const database = client.db(DATABASE_NAME);
//         const rawDataCollection = database.collection(RAW_DATA_COLLECTION);
//         const cumTagsLastValue_1 = new Map();

//         for (const gatewayId of GATEWAY_ID) {
//             for (const sourceId of SOURCE_IDS) {
//                 for (const tagId of TAG_IDS) {
//                     const tagValue = `${gatewayId}_${sourceId}_${tagId}`;
//                     const latestDocument = await getLatestDocForTag(tagValue, rawDataCollection);
//                     let value = latestDocument?.v ?? Math.random() * 5;
//                     cumTagsLastValue_1.set(tagId, value);
//                 }
//             }
//         }

//         const rawData = [];
//         for (const gatewayId of GATEWAY_ID) {
//             for (const sourceId of SOURCE_IDS) {
//                 for (const tagId of TAG_IDS) {
//                     let lastValue = cumTagsLastValue_1.get(tagId) || Math.random() * 10;
//                     const newValue = parseFloat((lastValue + Math.random() * 0.5).toFixed(2));
//                     const rawDoc = {
//                         t: `${gatewayId}_${sourceId}_${tagId}`,
//                         gw: gatewayId,
//                         src: sourceId,
//                         tag: tagId,
//                         ts: startEpoch,
//                         v: newValue,
//                     };
//                     rawData.push(rawDoc);
//                     console.log('Generated raw document:', rawDoc);
//                 }
//             }
//         }

//         await rawDataCollection.insertMany(rawData);
//         console.log(`Raw data inserted into MongoDB for epoch: ${startEpoch}`);
//     } catch (error) {
//         console.error('Error generating raw data:', error);
//     } finally {
//         await client.close();
//     }
// }

// // async function generateAggregatedDataAtInterval(startEpoch, endEpoch, intervalInSeconds, outputCollection) {
// //     let currentStartEpoch = startEpoch;
// //     let currentEndEpoch = currentStartEpoch + intervalInSeconds;

// //     console.log("**********", currentStartEpoch, currentEndEpoch, endEpoch)
// //     while (currentStartEpoch < endEpoch) {
// //         console.log(`Processing aggregation from ${currentStartEpoch} to ${currentEndEpoch} for interval ${intervalInSeconds} seconds.`);
// //         try {
// //             await generateAggregatedData(outputCollection, currentStartEpoch, currentEndEpoch);
// //         } catch (error) {
// //             console.error(`Error generating aggregated data for interval ${currentStartEpoch} to ${currentEndEpoch}:`, error);
// //         }

// //         currentStartEpoch += intervalInSeconds;
// //         currentEndEpoch = Math.min(currentStartEpoch + intervalInSeconds, endEpoch);
// //         console.log("!!!!!!!!!!-1")
// //     }
// //     console.log(`Completed aggregation for interval: ${intervalInSeconds} seconds.`);
// // }

// async function generateAggregatedDataAtInterval(startEpoch, endEpoch, intervalInSeconds, rawDataCollection) {
//     let currentStartEpoch = startEpoch;
//     let currentEndEpoch = currentStartEpoch + intervalInSeconds;

//     console.log("**********", currentStartEpoch, currentEndEpoch, endEpoch);
//     while (currentStartEpoch < endEpoch) {
//         console.log(`Processing aggregation from ${currentStartEpoch} to ${currentEndEpoch} for interval ${intervalInSeconds} seconds.`);
//         try {
//             // Fetch and log the raw documents for debugging
//             const rawDocuments = await rawDataCollection.find({ ts: { $gte: currentStartEpoch, $lt: currentEndEpoch } }).toArray();
//             console.log('Raw documents in range:', rawDocuments.length, rawDocuments);

//             // Perform aggregation only if data is found
//             if (rawDocuments.length > 0) {
//                 await generateAggregatedData(rawDataCollection, currentStartEpoch, currentEndEpoch);
//             } else {
//                 console.log(`No data found for aggregation between ${currentStartEpoch} and ${currentEndEpoch}`);
//             }
//         } catch (error) {
//             console.error(`Error generating aggregated data for interval ${currentStartEpoch} to ${currentEndEpoch}:`, error);
//         }

//         // Move to the next time interval
//         currentStartEpoch += intervalInSeconds;
//         currentEndEpoch = Math.min(currentStartEpoch + intervalInSeconds, endEpoch);
//     }
//     console.log(`Completed aggregation for interval: ${intervalInSeconds} seconds.`);
// }



// // async function generateAggregatedDataAtInterval(startEpoch, endEpoch, intervalInSeconds, rawDataCollection) {
// //     let currentStartEpoch = startEpoch;
// //     let currentEndEpoch = currentStartEpoch + intervalInSeconds;

// //     console.log("**********", currentStartEpoch, currentEndEpoch, endEpoch);
// //     while (currentStartEpoch < endEpoch) {
// //         console.log(`Processing aggregation from ${currentStartEpoch} to ${currentEndEpoch} for interval ${intervalInSeconds} seconds.`);
// //         try {
// //             // Pass rawCollection for querying and outputCollection for storing results
// //             await generateAggregatedData(rawDataCollection, currentStartEpoch, currentEndEpoch);
// //         } catch (error) {
// //             console.error(`Error generating aggregated data for interval ${currentStartEpoch} to ${currentEndEpoch}:`, error);
// //         }

// //         // Update to the next time interval
// //         currentStartEpoch += intervalInSeconds;
// //         currentEndEpoch = Math.min(currentStartEpoch + intervalInSeconds, endEpoch);
// //     }
// //     console.log(`Completed aggregation for interval: ${intervalInSeconds} seconds.`);
// // }


// async function generateAggregatedData(rawDataCollection, startEpoch, endEpoch) {
//     try {
//         console.log(`Aggregating data between ${startEpoch} and ${endEpoch}`);

//         // Count the raw data from rawCollection
//         const rawCount = await rawDataCollection.countDocuments({ ts: { $gte: startEpoch, $lt: endEpoch } });
//         console.log(`Raw data count for aggregation: ${rawCount}`);

//         // Check the raw documents in range (optional debugging)
//         const rawDocuments = await rawDataCollection.find({ ts: { $gte: startEpoch, $lt: endEpoch } }).toArray();
//         console.log('Raw documents in range:', rawDocuments.length, rawDocuments);

//         // Perform aggregation on raw data
//         const pipeline = [
//             { $match: { ts: { $gte: startEpoch, $lt: endEpoch } } },
//             {
//                 $group: {
//                     _id: '$t',
//                     min: { $min: '$v' },
//                     max: { $max: '$v' },
//                     avg: { $avg: '$v' },
//                     count: { $sum: 1 }
//                 }
//             },
//             {
//                 $project: {
//                     t: '$_id',
//                     min: 1,
//                     max: 1,
//                     avg: { $round: ['$avg', 2] },
//                     cnt: '$count'
//                 }
//             }
//         ];

//         // Run the aggregation on rawCollection
//         const cursor = await rawDataCollection.aggregate(pipeline).toArray();
//         console.log(`Documents found for aggregation: ${cursor.length}`);

//         if (cursor.length === 0) {
//             console.log(`No data found for aggregation between ${startEpoch} and ${endEpoch}`);
//             return;
//         }

//         // Optional: Get the last aggregation (if needed)
//         const lastAggregation = await getLastAggregatedData(rawDataCollection);

//         // Store aggregated data in the outputCollection
//         for (const result of cursor) {
//             console.log('Aggregated result:', result);
//             await storeAggregatedData(lastAggregation, result, rawDataCollection, endEpoch);
//         }
//     } catch (error) {
//         console.error('Error generating aggregated data:', error);
//     }
// }

// // async function generateAggregatedData(outputCollection, startEpoch, endEpoch) {
// //     try {
// //         console.log(`Aggregating data between ${startEpoch} and ${endEpoch}`);

// //         const rawCount = await outputCollection.countDocuments({ ts: { $gte: startEpoch, $lt: endEpoch } });
// //         console.log(`Raw data count for aggregation: ${rawCount}`);

// //         const rawDocuments = await outputCollection.find({ ts: { $gte: startEpoch, $lt: endEpoch } }).toArray();
// //         console.log('Raw documents in range:', rawDocuments.length, rawDocuments);


// //         const pipeline = [
// //             { $match: { ts: { $gte: startEpoch, $lt: endEpoch } } },
// //             {
// //                 $group: {
// //                     _id: '$t',
// //                     min: { $min: '$v' },
// //                     max: { $max: '$v' },
// //                     avg: { $avg: '$v' },
// //                     count: { $sum: 1 }
// //                 }
// //             },
// //             {
// //                 $project: {
// //                     t: '$_id',
// //                     min: 1,
// //                     max: 1,
// //                     avg: { $round: ['$avg', 2] },
// //                     cnt: '$count'
// //                 }
// //             }
// //         ];

// //         const cursor = await outputCollection.aggregate(pipeline).toArray();
// //         console.log(`Documents found for aggregation: ${cursor.length}`);

// //         if (cursor.length === 0) {
// //             console.log(`No data found for aggregation between ${startEpoch} and ${endEpoch}`);
// //             return;
// //         }

// //         const lastAggregation = await getLastAggregatedData(outputCollection);

// //         for (const result of cursor) {
// //             console.log('Aggregated result:', result);
// //             await storeAggregatedData(lastAggregation, result, outputCollection, endEpoch);
// //         }
// //     } catch (error) {
// //         console.error('Error generating aggregated data:', error);
// //     }
// // }

// async function getLatestDocForTag(tagValue, collection) {
//     try {
//         const query = { t: tagValue };
//         return await collection.find(query).sort({ ts: -1 }).limit(1).next();
//         console.log("$$$$$$$$$$-4")
//     } catch (error) {
//         console.error('Error getting latest document for tag:', error);
//         return null;
//     }
// }

// async function getLastAggregatedData(rawDataCollection) {
//     try {
//         return await rawDataCollection.find().sort({ ts: -1 }).limit(1).next();
//         console.log("%%%%%%%%%%-5")
//     } catch (error) {
//         console.error('Error getting last aggregated data:', error);
//         return null;
//     }
// }

// function getLastCumulativeValue(lastDoc) {
//     return lastDoc ? lastDoc.cum : 0;
// }

// async function storeAggregatedData(lastAggregation, result, aggCollection, endTimeEpoch) {
//     try {
//         const tagIdx = result.t;
//         // const avg = result.avg !== null ? parseFloat(result.avg.toFixed(2)) : 0;

//         const previousCum = getLastCumulativeValue(lastAggregation);
//         const cum = parseFloat((previousCum + Math.random(100)).toFixed(2));
//         const use = parseFloat((Math.random() * (240 - 215) + 215).toFixed(2));

//         const [GATEWAY_ID, SOURCE_IDS, TAG_IDS] = tagIdx.split("_").map(Number);

//         const aggregatedDoc = {
//             t: tagIdx,
//             ts: endTimeEpoch,
//             gw: GATEWAY_ID,
//             src: SOURCE_IDS,
//             tag: TAG_IDS,
//             cum: cum,
//             use: use
//         };

//         console.log("^^^^^^^^^^^-6")
//         await aggCollection.insertOne(aggregatedDoc);
//         console.log("aggregatedDoc-7", aggregatedDoc)
//         console.log('Inserted aggregated document:', aggregatedDoc);
//     } catch (error) {
//         console.error('Error storing aggregated data:', error);
//     }
// }


// main().catch(console.error);























const { MongoClient } = require('mongodb');
const Decimal = require('decimal.js');

// MongoDB connection details
const URI = 'mongodb://localhost:27017/';
const DATABASE_NAME = 'DemoDatas';
const RAW_DATA_COLLECTION = 'totalizer_raw_data';
const FIVE_MIN_DATA_COLLECTION = 'totalizer_5min_data';
const HOURLY_DATA_COLLECTION = 'totalizer_hourly_data';
const DAILY_DATA_COLLECTION = 'totalizer_daily_data';

// Sample Data Setup
const GATEWAY_ID = [134];
const SOURCE_IDS = [2, 3];
const TAG_IDS = [83, 115];

const START_DATE = new Date('2024-09-05T12:00:00Z');
const END_DATE = new Date('2024-09-05T12:15:00Z');

// Main function
// async function main() {
//     const client = new MongoClient(URI);
//     try {
//         await client.connect();
//         console.log('Connected to MongoDB');

//         const database = client.db(DATABASE_NAME);
//         const rawDataCollection = database.collection(RAW_DATA_COLLECTION);
//         const fiveMinDataCollection = database.collection(FIVE_MIN_DATA_COLLECTION);
//         const hourlyDataCollection = database.collection(HOURLY_DATA_COLLECTION);
//         const dailyDataCollection = database.collection(DAILY_DATA_COLLECTION);

//         let startEpoch = Math.floor(START_DATE.getTime() / 1000);
//         const endEpoch = Math.floor(END_DATE.getTime() / 1000);
//         const intervalInSeconds = 60;

//         console.log(`Start Epoch: ${startEpoch}, End Epoch: ${endEpoch}`);

//         while (startEpoch <= endEpoch) {
//             // Step 1: Generate raw data for the current epoch
//             await generateRawData(startEpoch, rawDataCollection);

//             // Step 2: Delay to ensure raw data is fully inserted before aggregation
//             await new Promise(resolve => setTimeout(resolve, 500));

//             // Step 3: Run the aggregation process for different intervals
//             await generateAggregatedDataAtInterval(startEpoch, endEpoch, 300, fiveMinDataCollection);
//             await generateAggregatedDataAtInterval(startEpoch, endEpoch, 3600, hourlyDataCollection);
//             await generateAggregatedDataAtInterval(startEpoch, endEpoch, 86400, dailyDataCollection);

//             // Move to the next time epoch
//             startEpoch += intervalInSeconds;
//         }

//         console.log('Data generation and aggregation completed.');
//     } catch (error) {
//         console.error('Error in main function:', error);
//     } finally {
//         await client.close();
//     }
// }

async function main() {
    const client = new MongoClient(URI);
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const database = client.db(DATABASE_NAME);
        const rawDataCollection = database.collection(RAW_DATA_COLLECTION);
        const fiveMinDataCollection = database.collection(FIVE_MIN_DATA_COLLECTION);
        const hourlyDataCollection = database.collection(HOURLY_DATA_COLLECTION);
        const dailyDataCollection = database.collection(DAILY_DATA_COLLECTION);

        let startEpoch = Math.floor(START_DATE.getTime() / 1000);
        const endEpoch = Math.floor(END_DATE.getTime() / 1000);
        const intervalInSeconds = 60;

        console.log(`Start Epoch: ${startEpoch}, End Epoch: ${endEpoch}`);

        while (startEpoch <= endEpoch) {
            // Step 1: Generate raw data for the current epoch
            await generateRawData(startEpoch, rawDataCollection);

            // Step 2: Delay to ensure raw data is fully inserted before aggregation
            await new Promise(resolve => setTimeout(resolve, 500));

            // Step 3: Run the aggregation process for different intervals
            await generateAggregatedDataAtInterval(startEpoch, endEpoch, 300, fiveMinDataCollection);
            await generateAggregatedDataAtInterval(startEpoch, endEpoch, 3600, hourlyDataCollection);
            await generateAggregatedDataAtInterval(startEpoch, endEpoch, 86400, dailyDataCollection);

            // Move to the next time epoch
            startEpoch += intervalInSeconds;
        }

        console.log('Data generation and aggregation completed.');
    } catch (error) {
        console.error('Error in main function:', error);
    } finally {
        await client.close();
    }
}


// Function to generate raw data
// async function generateRawData(startEpoch, rawDataCollection) {
//     try {
//         const cumTagsLastValue = new Map();

//         // Iterate over gateway, source, and tag IDs to generate raw data
//         for (const gatewayId of GATEWAY_ID) {
//             for (const sourceId of SOURCE_IDS) {
//                 for (const tagId of TAG_IDS) {
//                     const tagValue = `${gatewayId}_${sourceId}_${tagId}`;
//                     const latestDocument = await getLatestDocForTag(tagValue, rawDataCollection);
//                     let value = latestDocument?.v ?? Math.random() * 5;
//                     cumTagsLastValue.set(tagId, value);
//                 }
//             }
//         }

//         const rawData = [];
//         for (const gatewayId of GATEWAY_ID) {
//             for (const sourceId of SOURCE_IDS) {
//                 for (const tagId of TAG_IDS) {
//                     let lastValue = cumTagsLastValue.get(tagId) || Math.random() * 10;
//                     const newValue = parseFloat((lastValue + Math.random() * 0.5).toFixed(2));
//                     const rawDoc = {
//                         t: `${gatewayId}_${sourceId}_${tagId}`,
//                         gw: gatewayId,
//                         src: sourceId,
//                         tag: tagId,
//                         ts: startEpoch, // Timestamp
//                         v: newValue,
//                     };
//                     rawData.push(rawDoc);
//                 }
//             }
//         }

//         if (rawData.length > 0) {
//             await rawDataCollection.insertMany(rawData);
//             console.log(`Raw data inserted for epoch ${startEpoch}:`, rawData);
//         } else {
//             console.log(`No raw data generated for epoch ${startEpoch}`);
//         }
//     } catch (error) {
//         console.error('Error generating raw data:', error);
//     }
// }

async function generateRawData(startEpoch, rawDataCollection) {
    try {
        const cumTagsLastValue = new Map();

        for (const gatewayId of GATEWAY_ID) {
            for (const sourceId of SOURCE_IDS) {
                for (const tagId of TAG_IDS) {
                    const tagValue = `${gatewayId}_${sourceId}_${tagId}`;
                    const latestDocument = await getLatestDocForTag(tagValue, rawDataCollection);
                    let value = latestDocument?.v ?? Math.random() * 5;
                    console.log("!!latestDocument!!", latestDocument)
                    console.log("--value--", value)
                    cumTagsLastValue.set(tagId, value);
                }
            }
        }

        const rawData = [];
        for (const gatewayId of GATEWAY_ID) {
            for (const sourceId of SOURCE_IDS) {
                for (const tagId of TAG_IDS) {
                    let lastValue = cumTagsLastValue.get(tagId) || Math.random() * 10;
                    const newValue = parseFloat((lastValue + Math.random() * 0.5).toFixed(2));
                    const rawDoc = {
                        t: `${gatewayId}_${sourceId}_${tagId}`,
                        gw: gatewayId,
                        src: sourceId,
                        tag: tagId,
                        ts: startEpoch, // Timestamp
                        v: newValue,
                    };
                    rawData.push(rawDoc);
                }
            }
        }

        if (rawData.length > 0) {
            await rawDataCollection.insertMany(rawData);
            console.log(`Raw data inserted for epoch ${startEpoch}:`, rawData);
        } else {
            console.log(`No raw data generated for epoch ${startEpoch}`);
        }
    } catch (error) {
        console.error('Error generating raw data:', error);
    }
}


// async function generateAggregatedDataAtInterval(startEpoch, endEpoch, intervalInSeconds, aggCollection) {
//     let currentStartEpoch = startEpoch;
//     let currentEndEpoch = currentStartEpoch + intervalInSeconds;

//     while (currentStartEpoch < endEpoch) {
//         console.log(`Processing aggregation from ${currentStartEpoch} to ${currentEndEpoch} for interval ${intervalInSeconds} seconds.`);
//         try {
//             // Fetch raw documents for aggregation
//             const rawDocuments = await aggCollection.find({ ts: { $gte: currentStartEpoch, $lt: currentEndEpoch } }).toArray();
//             console.log('Raw documents in range:', rawDocuments.length, rawDocuments);

//             // Perform aggregation if there is data
//             if (rawDocuments.length > 0) {
//                 await generateAggregatedData(aggCollection, currentStartEpoch, currentEndEpoch, rawDataCollection);
//             } else {
//                 console.log(`No data found for aggregation between ${currentStartEpoch} and ${currentEndEpoch}`);
//             }
//         } catch (error) {
//             console.error(`Error generating aggregated data for interval ${currentStartEpoch} to ${currentEndEpoch}:`, error);
//         }

//         currentStartEpoch += intervalInSeconds;
//         currentEndEpoch = Math.min(currentStartEpoch + intervalInSeconds, endEpoch);
//     }
//     console.log(`Completed aggregation for interval: ${intervalInSeconds} seconds.`);
// }

// // Function to aggregate raw data
// async function generateAggregatedData(aggCollection, startEpoch, endEpoch, rawDataCollection) {
//     try {
//         console.log(`Aggregating data between ${startEpoch} and ${endEpoch}`);

//         // Count raw data in the range
//         const rawCount = await rawDataCollection.countDocuments({ ts: { $gte: startEpoch, $lt: endEpoch } });
//         console.log(`Raw data count for aggregation: ${rawCount}`);

//         // Fetch raw documents for aggregation (optional debugging)
//         const rawDocuments = await rawDataCollection.find({ ts: { $gte: startEpoch, $lt: endEpoch } }).toArray();
//         console.log('Raw documents in range:', rawDocuments.length, rawDocuments);

//         // Perform aggregation on raw data
//         const pipeline = [
//             { $match: { ts: { $gte: startEpoch, $lt: endEpoch } } },
//             {
//                 $group: {
//                     _id: '$t',
//                     min: { $min: '$v' },
//                     max: { $max: '$v' },
//                     avg: { $avg: '$v' },
//                     count: { $sum: 1 }
//                 }
//             },
//             {
//                 $project: {
//                     t: '$_id',
//                     min: 1,
//                     max: 1,
//                     avg: { $round: ['$avg', 2] },
//                     cnt: '$count'
//                 }
//             }
//         ];

//         // Run the aggregation pipeline
//         const cursor = await rawDataCollection.aggregate(pipeline).toArray();
//         console.log(`Documents found for aggregation: ${cursor.length}`);

//         if (cursor.length === 0) {
//             console.log(`No data found for aggregation between ${startEpoch} and ${endEpoch}`);
//             return;
//         }

//         // Optional: Get last aggregated data (for cumulative calculation)
//         const lastAggregation = await getLastAggregatedData(aggCollection);

//         // Store aggregated data
//         for (const result of cursor) {
//             console.log('Aggregated result:', result);
//             await storeAggregatedData(lastAggregation, result, aggCollection, endEpoch);
//         }
//     } catch (error) {
//         console.error('Error generating aggregated data:', error);
//     }
// }

async function generateAggregatedDataAtInterval(startEpoch, endEpoch, intervalInSeconds, rawDataCollection, aggCollection) {
    let currentStartEpoch = startEpoch;
    let currentEndEpoch = currentStartEpoch + intervalInSeconds;

    while (currentStartEpoch < endEpoch) {
        console.log(`Processing aggregation from ${currentStartEpoch} to ${currentEndEpoch} for interval ${intervalInSeconds} seconds.`);
        
        try {
            // Convert milliseconds to seconds if necessary
            const currentStartEpochInSeconds = Math.floor(currentStartEpoch / 1000);
            const currentEndEpochInSeconds = Math.floor(currentEndEpoch / 1000);

            // Log the exact epoch timestamps being used for the query
            console.log(`Querying raw documents with timestamps between ${currentStartEpochInSeconds} and ${currentEndEpochInSeconds}`);

            // Fetch raw documents for aggregation
            const rawDocuments = await rawDataCollection.find({
                ts: { $gte: currentStartEpochInSeconds, $lt: currentEndEpochInSeconds }
            }).toArray();

            console.log(`Raw documents in range (${currentStartEpochInSeconds} - ${currentEndEpochInSeconds}): ${rawDocuments.length}`);

            // Perform aggregation if there is data
            if (rawDocuments.length > 0) {
                await generateAggregatedData(aggCollection, currentStartEpochInSeconds, currentEndEpochInSeconds, rawDataCollection);
            } else {
                console.log(`No data found for aggregation between ${currentStartEpochInSeconds} and ${currentEndEpochInSeconds}`);
            }
        } catch (error) {
            console.error(`Error generating aggregated data for interval ${currentStartEpochInSeconds} to ${currentEndEpochInSeconds}:`, error);
        }

        // Move to the next interval
        currentStartEpoch += intervalInSeconds;
        currentEndEpoch = Math.min(currentStartEpoch + intervalInSeconds, endEpoch);
    }
    
    console.log(`Completed aggregation for interval: ${intervalInSeconds} seconds.`);
}



// async function generateAggregatedDataAtInterval(startEpoch, endEpoch, intervalInSeconds, rawDataCollection, aggCollection) {
//     let currentStartEpoch = startEpoch;
//     let currentEndEpoch = currentStartEpoch + intervalInSeconds;

//     while (currentStartEpoch < endEpoch) {
//         console.log(`Processing aggregation from ${currentStartEpoch} to ${currentEndEpoch} for interval ${intervalInSeconds} seconds.`);
//         try {
//             // Fetch raw documents for aggregation
//             // const rawDocuments_2 = await rawDataCollection.find({}).limit(5).toArray();
//             // console.log('Sample documents:', rawDocuments_2);

//             // const rawDocuments_3 = await rawDataCollection.find({ ts: { $gte: currentStartEpoch, $lt: currentStartEpoch + 3600 * 1000 } }).toArray();
//             // console.log('Raw documents in range[rawDocuments_3]:', rawDocuments_3.length);

//             // const rawDocuments = await rawDataCollection.find({ ts: { $gte: currentStartEpoch, $lt: currentEndEpoch } }).toArray();
//             // console.log('Raw documents in range:', rawDocuments.length);

//             // Convert milliseconds to seconds if necessary
//             const currentStartEpochInSeconds = Math.floor(currentStartEpoch / 1000);
//             const currentEndEpochInSeconds = Math.floor(currentEndEpoch / 1000);

//             const rawDocuments = await rawDataCollection.find({
//                 ts: { $gte: currentStartEpochInSeconds, $lt: currentEndEpochInSeconds }
//             }).toArray();
//             console.log('Raw documents in range:', rawDocuments.length);


//             // Perform aggregation if there is data
//             if (rawDocuments.length > 0) {
//                 await generateAggregatedData(aggCollection, currentStartEpoch, currentEndEpoch, rawDataCollection);
//             } else {
//                 console.log(`No data found for aggregation between ${currentStartEpoch} and ${currentEndEpoch}`);
//             }
//         } catch (error) {
//             console.error(`Error generating aggregated data for interval ${currentStartEpoch} to ${currentEndEpoch}:`, error);
//         }

//         currentStartEpoch += intervalInSeconds;
//         currentEndEpoch = Math.min(currentStartEpoch + intervalInSeconds, endEpoch);
//     }
//     console.log(`Completed aggregation for interval: ${intervalInSeconds} seconds.`);
// }

async function generateAggregatedData(aggCollection, startEpoch, endEpoch, rawDataCollection) {
    try {
        console.log(`Aggregating data between ${startEpoch} and ${endEpoch}`);

        // Count raw data in the range
        const rawCount = await rawDataCollection.countDocuments({ ts: { $gte: startEpoch, $lt: endEpoch } });
        console.log(`Raw data count for aggregation: ${rawCount}`);

        // Perform aggregation on raw data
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

        // Run the aggregation pipeline
        const cursor = await rawDataCollection.aggregate(pipeline).toArray();
        console.log(`Documents found for aggregation: ${cursor.length}`);

        if (cursor.length === 0) {
            console.log(`No data found for aggregation between ${startEpoch} and ${endEpoch}`);
            return;
        }

        // Get last aggregated data (optional)
        const lastAggregation = await getLastAggregatedData(aggCollection);

        // Store aggregated data
        for (const result of cursor) {
            console.log('Aggregated result:', result);
            await storeAggregatedData(lastAggregation, result, aggCollection, endEpoch);
        }
    } catch (error) {
        console.error('Error generating aggregated data:', error);
    }
}


// Fetch latest document for a tag
// async function getLatestDocForTag(tagValue,rawDataCollection) {
//     try {
//         const query = { t: tagValue };
//         return await rawDataCollection.find(query).sort({ ts: -1 }).limit(1).next();
//         // return await collection.find(query).sort({ ts: -1 }).limit(1).next();
//     } catch (error) {
//         console.error('Error getting latest document for tag:', error);
//         return null;
//     }
// }

async function getLatestDocForTag(tagValue, rawDataCollection) {
    try {
        console.log("Fetching latest document for tag:", tagValue);
        console.log("Collection reference:", rawDataCollection.collectionName);

        const query = { t: tagValue };
        const result = await rawDataCollection.find(query).sort({ ts: -1 }).limit(1).toArray();

        if (result.length > 0) {
            console.log("Latest document:", result[0]);
            return result[0];
        } else {
            console.log("No document found for tag:", tagValue);
            return null;
        }
    } catch (error) {
        console.error('Error getting latest document for tag:', error);
        return null;
    }
}


// Fetch last aggregated data
async function getLastAggregatedData(aggCollection) {
    try {
        return await aggCollection.find().sort({ ts: -1 }).limit(1).next();
    } catch (error) {
        console.error('Error getting last aggregated data:', error);
        return null;
    }
}

// Store aggregated data in MongoDB
async function storeAggregatedData(lastAggregation, result, aggCollection, endEpoch) {
    try {
        const tagIdx = result.t;
        const previousCum = getLastCumulativeValue(lastAggregation);
        const cum = parseFloat((previousCum + (Math.random() * 5)).toFixed(2));
        // const cum = parseFloat(Math.random(100)).toFixed(2);
        const use = parseFloat((Math.random() * (240 - 215) + 215).toFixed(2));

        const [GATEWAY_ID, SOURCE_IDS, TAG_IDS] = tagIdx.split("_").map(Number);

        const aggregatedDoc = {
            t: tagIdx,
            ts: endEpoch,
            gw: GATEWAY_ID,
            src: SOURCE_IDS,
            tag: TAG_IDS,
            cum: cum,
            use: use
        };

        await aggCollection.insertOne(aggregatedDoc);
        console.log('Inserted aggregated document:', aggregatedDoc);
    } catch (error) {
        console.error('Error storing aggregated data:', error);
    }
}

// Get cumulative value from the last document
// function getLastCumulativeValue(lastDoc) {
//     return lastDoc ? lastDoc.cum : 0;
// }
function getLastCumulativeValue(lastAggregation) {
    return lastAggregation && lastAggregation.cum ? lastAggregation.cum : 0;
}


// Run the main function
main().catch(console.error);















