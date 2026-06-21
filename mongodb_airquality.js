// const { MongoClient } = require('mongodb');
// // const uri = "mongodb://localhost:27017/";
// // const dbName = "DemoDatas";
// const uri = "mongodb+srv://doadmin:2dpu0U8TW3791ES6@db-mongodb-blr1-65206-571f5b28.mongo.ondigitalocean.com/?authSource=admin";
// const dbName = "prism";
// const START_DATE = new Date('2024-09-25T01:00:00Z');  // Set this as the earlier time
// const END_DATE = new Date('2024-09-25T03:00:00Z');    // Set this as the later time
// const gateways = [125];
// const sources = [15343, 10442];
// const tags = [135, 143, 28, 24];

// function categorizeIAQ(iaqIndex) {
//     if (iaqIndex <= 50) return "Excellent";
//     if (iaqIndex <= 100) return "Good";
//     if (iaqIndex <= 150) return "Moderate";
//     if (iaqIndex <= 200) return "Poor";
//     return "Very Poor";
// }

// function toTimestampSeconds(date) {
//     return Math.floor(date.getTime() / 1000);
// }

// async function generateData() {
//     console.log("Starting data generation...");
//     const client = new MongoClient(uri);
//     try {
//         console.log("Connecting to MongoDB...");
//         await client.connect();
//         console.log("Connected to MongoDB");

//         const db = client.db(dbName);

//         const hourlyCollection = db.collection('aq_hourly_avg_data');
//         const min15Collection = db.collection('aq_15min_avg_data');
//         const hourlyIndexCollection = db.collection('aq_hourly_index_data');
//         const min15IndexCollection = db.collection('aq_15min_index_data');

//         let hourlyDocIteration = 1;
//         let min15DocIteration = 1;
//         let hourlyDoc_indexIteration = 1;
//         let min15Doc_indexIteration = 1;

//         // Iterate over each Gateway ID
//         for (const gw of gateways) {
//             for (const src of sources) {
//                 let currentTime = new Date(START_DATE);
//                 let timestampSeconds = toTimestampSeconds(currentTime);
//                 for (const tag of tags) {
//                     let currentTime = new Date(START_DATE); // Reset currentTime for each (gw, src, tag) combination

//                     while (currentTime <= END_DATE) {
//                         console.log(`Processing data for time: ${currentTime}, t: ${gw}_${src}_${tag}`);

//                         let min = Math.floor(Math.random() * 51);  // Define min
//                         let max = Math.floor(Math.random() * 51);  // Define max
//                         let iaqIndex = Math.floor(Math.random() * 51);
//                         let category = categorizeIAQ(iaqIndex);

//                         let timestampSeconds = toTimestampSeconds(currentTime);

//                         let hourlyDoc = {
//                             t: `${gw}_${src}_${tag}`,
//                             // id: hourlyDocIteration,
//                             gw: gw,
//                             src: src,
//                             tag: tag,
//                             min: min,
//                             max: max,
//                             avg: Math.round((min + max) / 2),
//                             ts: timestampSeconds,
//                         };
//                         await hourlyCollection.insertOne(hourlyDoc);
//                         console.log("Hourly_avg_Document Inserted:", hourlyDoc);
//                         hourlyDocIteration++;

//                         for (let i = 0; i < 4; i++) {
//                             let min15Time = new Date(currentTime);
//                             // min15Time.setMinutes(currentTime.getMinutes() + i * 15);
//                             min15Time.setMinutes(currentTime.getMinutes() * 15);
//                             let min15TimestampSeconds = toTimestampSeconds(min15Time);

//                             let min15Doc = {
//                                 t: `${gw}_${src}_${tag}`,
//                                 // id: min15DocIteration,
//                                 gw: gw,
//                                 src: src,
//                                 tag: tag,
//                                 min: min,
//                                 max: max,
//                                 avg: Math.round((min + max) / 2),
//                                 ts: min15TimestampSeconds,
//                             };
//                             await min15Collection.insertOne(min15Doc);
//                             console.log("15-min_avg_Document Inserted:", min15Doc);
//                             min15DocIteration++;
//                         }

//                         let tabid = [1, 2, 3]
//                         for (const tId of tabid) {
//                             let hourlyDoc_index = {
//                                 // t: `${gw}_${src}_${tag}`,
//                                 // id: hourlyDoc_indexIteration,
//                                 gw: gw,
//                                 src: sources.join(',') + ',',
//                                 tags: tags.join(',') + ',',
//                                 tId: tId,
//                                 min: min,
//                                 max: max,
//                                 v: Math.round((min + max) / 2),
//                                 ts: timestampSeconds,
//                             };
//                             await hourlyIndexCollection.insertOne(hourlyDoc_index);
//                             console.log("Hourly_Index_Document Inserted:", hourlyDoc_index);
//                             hourlyDoc_indexIteration++;

//                             for (let i = 0; i < 1; i++) {
//                                 let mins15Time = new Date(currentTime);
//                                 // mins15Time.setMinutes(currentTime.getMinutes() + i * 15);
//                                 mins15Time.setMinutes(currentTime.getMinutes() * 15);
//                                 let mins15TimestampSeconds = toTimestampSeconds(mins15Time);
//                                 let min15Doc_index = {
//                                     // t: `${gw}_${src}_${tag}`,
//                                     // id: min15Doc_indexIteration,
//                                     gw: gw,
//                                     src: sources.join(',') + ',',
//                                     tags: tags.join(',') + ',',
//                                     tId: tId,
//                                     min: min,
//                                     max: max,
//                                     v: Math.round((min + max) / 2),
//                                     ts: mins15TimestampSeconds,
//                                 };
//                                 await min15IndexCollection.insertOne(min15Doc_index);
//                                 console.log("15-min_Index_Document Inserted:", min15Doc_index);
//                                 min15Doc_indexIteration++;
//                             }
//                         }

//                         currentTime.setHours(currentTime.getHours() + 1);
//                     }
//                 }
//             }
//         }
//     } catch (err) {
//         console.error("Error occurred:", err);
//     } finally {
//         await client.close();
//         console.log("MongoDB connection closed.");
//     }
// }

// generateData().catch(console.error);







const { MongoClient } = require('mongodb');
const uri = "mongodb://localhost:27017/";
const dbName = "DemoDatas";
// const uri = "mongodb+srv://doadmin:2dpu0U8TW3791ES6@db-mongodb-blr1-65206-571f5b28.mongo.ondigitalocean.com/?authSource=admin";
// const dbName = "prism";
const START_DATE = new Date('2024-09-25T01:00:00Z');  // Start time
const END_DATE = new Date('2024-09-25T03:00:00Z');    // End time

const gateways = [125];
const sources = [15343, 10442];
const tags = [135, 143, 28, 24];

function categorizeIAQ(iaqIndex) {
    if (iaqIndex <= 50) return "Excellent";
    if (iaqIndex <= 100) return "Good";
    if (iaqIndex <= 150) return "Moderate";
    if (iaqIndex <= 200) return "Poor";
    return "Very Poor";
}

function toTimestampSeconds(date) {
    return Math.floor(date.getTime() / 1000);
}

async function generateData() {
    console.log("Starting data generation...");
    const client = new MongoClient(uri);
    try {
        console.log("Connecting to MongoDB...");
        await client.connect();
        console.log("Connected to MongoDB");

        const db = client.db(dbName);

        const hourlyCollection = db.collection('aq_hourly_avg_data');
        const min15Collection = db.collection('aq_15min_avg_data');
        const hourlyIndexCollection = db.collection('aq_hourly_index_data');
        const min15IndexCollection = db.collection('aq_15min_index_data');

        let tabid = [1, 2, 3]; // 3 tId values for index

        // Iterate over each Gateway ID
        for (const gw of gateways) {
            for (const src of sources) {
                let currentTime = new Date(START_DATE);

                // Main time loop for hourly and 15-min intervals
                while (currentTime <= END_DATE) {
                    for (const tag of tags) {
                        console.log(`Processing data for time: ${currentTime}, t: ${gw}_${src}_${tag}`);

                        let min = Math.floor(Math.random() * 51);  // Random min value
                        let max = Math.floor(Math.random() * 51);  // Random max value
                        let iaqIndex = Math.floor(Math.random() * 51);  // Random IAQ index
                        let category = categorizeIAQ(iaqIndex);
                        let timestampSeconds = toTimestampSeconds(currentTime);

                        // Hourly Document (1 per hour per tag)
                        let hourlyDoc = {
                            t: `${gw}_${src}_${tag}`,
                            gw: gw,
                            src: src,
                            tag: tag,
                            min: min,
                            max: max,
                            avg: Math.round((min + max) / 2),
                            ts: timestampSeconds,
                        };
                        await hourlyCollection.insertOne(hourlyDoc);
                        console.log("Hourly_avg_Document Inserted:", hourlyDoc);

                        // Hourly Index Documents (3 documents per hour for each tId)
                        for (const tId of tabid) {
                            let hourlyDoc_index = {
                                gw: gw,
                                src: sources.join(',') + ',', // String of all sources
                                tags: tags.join(',') + ',',   // String of all tags
                                tId: tId,                     // tId for this document (1, 2, or 3)
                                min: min,
                                max: max,
                                v: Math.round((min + max) / 2), // Value calculated as average
                                ts: timestampSeconds,
                            };
                            await hourlyIndexCollection.insertOne(hourlyDoc_index);
                            console.log("Hourly_Index_Document Inserted:", hourlyDoc_index);
                        }

                        // 15-Minute Documents (4 intervals per hour, 1 document per interval per tag)
                        for (let i = 0; i < 4; i++) {
                            let min15Time = new Date(currentTime);
                            min15Time.setMinutes(currentTime.getMinutes() + i * 15);
                            let min15TimestampSeconds = toTimestampSeconds(min15Time);

                            let min15Doc = {
                                t: `${gw}_${src}_${tag}`,
                                gw: gw,
                                src: src,
                                tag: tag,
                                min: min,
                                max: max,
                                avg: Math.round((min + max) / 2),
                                ts: min15TimestampSeconds,
                            };
                            await min15Collection.insertOne(min15Doc);
                            console.log("15-min_avg_Document Inserted:", min15Doc);

                            // 15-Minute Index Documents (3 documents per interval, 12 total per hour)
                            for (const tId of tabid) {
                                let min15Doc_index = {
                                    gw: gw,
                                    src: sources.join(',') + ',', // String of all sources
                                    tags: tags.join(',') + ',',   // String of all tags
                                    tId: tId,                     // tId for this document (1, 2, or 3)
                                    min: min,
                                    max: max,
                                    v: Math.round((min + max) / 2), // Value calculated as average
                                    ts: min15TimestampSeconds,
                                };
                                await min15IndexCollection.insertOne(min15Doc_index);
                                console.log("15-min_Index_Document Inserted:", min15Doc_index);
                            }
                        }
                    }
                    // Move to the next hour
                    currentTime.setHours(currentTime.getHours() + 1);
                }
            }
        }
    } catch (err) {
        console.error("Error occurred:", err);
    } finally {
        await client.close();
        console.log("MongoDB connection closed.");
    }
}

generateData().catch(console.error);
