const input = {
    1: { //tabId
        102: {
            4: [1, 2, 3, 4, 5, 6, 7]
        },
    }
};

const { MongoClient } = require('mongodb');
const Decimal = require('decimal.js');

// MongoDB connection details
const test = 'mongodb://134.209.159.165:27015/';
const live = 'mongodb+srv://doadmin:2dpu0U8TW3791ES6@db-mongodb-blr1-65206-571f5b28.mongo.ondigitalocean.com/?authSource=admin';
const demo = "mongodb://165.232.189.57:27017/"
const URI = demo
const DATABASE_NAME = 'prism';
const aq_15min_index_data = 'aq_15min_index_data';
const aq_hourly_index_data = 'aq_hourly_index_data';

const collection = aq_hourly_index_data
// const collection = aq_15min_index_data
const C_ID = 4; // Assume constant C_ID for all

const formatDecimal = (value) => new Decimal(value).toFixed(2);

async function main() {
    let fromDate = '2024-10-1';
    let toDate = '2024-10-2';
    var data = await exampleData(fromDate, toDate);
    const client = new MongoClient(URI);
    try {
        await client.connect();
        const database = await client.db(DATABASE_NAME);

        await ensureCollectionExists(database, collection);
        const energyMeterFiveMinCollection = database.collection(collection);

        await generateData(energyMeterFiveMinCollection);
        await energyMeterFiveMinCollection.insertMany(data);
        console.log(" DDDDDDDDDDDDDDDDDDDDDDDDDD ", data.length)
    } finally {
        await client.close(); // Close the connection after execution
    }
}

async function ensureCollectionExists(database, collectionName) {
    const collections = await database.listCollections({ name: collectionName }).toArray();
    if (collections.length === 0) {
        await database.createCollection(collectionName);
    }
}

function getLastWeekTimestamps() {
    const now_ = new Date();
    const offset = -330; // Offset in minutes (for UTC+5:30, it's -330)
    // const now =now_
    now_.setHours(0, 0, 0, 0);
    const now = new Date();
    const endTime = Math.floor(now.getTime() / 1000); // Current time in epoch seconds
    const startTime = endTime - (30 * 24 * 60 * 60); // Two days ago in epoch seconds
    return { startTime, endTime };
}

async function generateData(collection, data) {
    // const { startTime, endTime } = getLastWeekTimestamps();
    // const bulkDocs = []; // Collect documents in this array

    // // Iterate through the new input structure
    // for (const facilityId in input) {
    //     for (const gatewayId in input[facilityId]) {
    //         for (const sourceId in input[facilityId][gatewayId]) {
    //             const tagIds = input[facilityId][gatewayId][sourceId];

    //             for (let time = startTime; time <= endTime; time += 3600) { // 300=5 minutes interval, 900=15 minutes interval, 3600 energy_meters_hourly_data
    //                 // console.log("startTime==>", time, "  =====end======>", endTime)
    //                 let min, max;



    //                 min = parseFloat(formatDecimal(Math.random() * 20 + 220)); // Value range 220 to 240
    //                 max = parseFloat(formatDecimal(Math.random() * 20 + 220));


    //                 const avg = (min + max) / 2;
    //                 const endTimeEpoch = time + 300;

    //                 const doc = {
    //                     gw: parseInt(gatewayId),
    //                     tId: parseInt(facilityId),
    //                     src: `${sourceId},`,
    //                     tags: `${tagIds.join(',')},`,
    //                     min: min,
    //                     max: max,
    //                     v: avg,
    //                     ts: endTimeEpoch,
    //                 };
    //                 bulkDocs.push(doc); // Add the document to the bulk array
    //             }
    //         }
    //     }
    // }
    // console.log(" DDDDDDDDDDDDDDDDDDDDD ", bulkDocs.length)
    // // Insert all documents in one bulk operation
    // if (bulkDocs.length > 0) {
    //     await collection.insertMany(bulkDocs);
    //     console.log(`Inserted ${bulkDocs.length} documents.`);
    // }
}



const generateRandomData = async (fromDate, toDate) => {
    // Parse the fromDate and toDate to JavaScript Date objects
    let startDate = new Date(fromDate);
    let endDate = new Date(toDate);
    let data = [];

    // Loop through each day from startDate to endDate
    while (startDate <= endDate) {
        // Format the month and day for the x-axis (e.g., Jul-04)
        let month = startDate.toLocaleString('default', { month: 'short' });
        let day = startDate.getDate();

        // Loop through hours 0 to 23 for each day (24 hours)
        for (let hour = 0; hour < 24; hour++) {
            
            let currentDate = new Date(startDate);
            currentDate.setHours(hour, 0, 0, 0);  // Set hour, min, sec, and ms to zero


        
            var random = Math.random() * (300 - 50) + 50;
            
            const formattedAvg = Math.round(random * 100) / 100;
            data.push({
                // x: `${month}-${day}`,  // e.g., Jul-04
                // y: `${hour}:00`,       // e.g., 0:00, 1:00, ..., 23:00
                // v: avg,        // Random float between 1 and 1000
                // ts: currentDate.getTime() / 1000  // Timestamp with hour, min, sec, ms set to 0



                "v": formattedAvg,
                "ts": currentDate.getTime() / 1000,


                tab : 3,
                gw: 125,
                src: '225,',
                tags: '1,2,3,4,5,6,7,',
                tId: 3

                // tab : 2,
                // gw: 125,
                // src: '225,',
                // tags: '1,2,3,4,5,6,7,',
                // tId: 2


                // tab : 1,
                // gw: 125,
                // src: '225,',
                // tags: '1,2,3,4,5,6,7,',
                // tId: 1

            });
        }

        // Move to the next day
        startDate.setDate(startDate.getDate() + 1);
    }

    return data;
};


async function exampleData(fromDate, toDate) {

    var data = await generateRandomData(fromDate, toDate)
    return data
}



main().catch(console.error);






