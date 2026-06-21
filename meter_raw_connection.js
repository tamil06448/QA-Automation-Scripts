const { MongoClient, Timestamp } = require('mongodb');
const Decimal = require('decimal.js');

// MongoDB connection details
const URI = 'mongodb://134.209.159.165:27017/';
const DATABASE_NAME = 'prism';
const ENERGY_METER_FIVE_MIN_DATA = 'energy_meters_5min_data';

const GATEWAY_ID = [1,2,3];
const FACILITY_ID = 2;
const C_ID = 73;
const SOURCE_IDS = [38];
const TAG_IDS = [1, 2, 3, 4, 5, 6, 7];

const formatDecimal = (value) => new Decimal(value).toFixed(2);

async function main() {
    const client = new MongoClient(URI);
    try {
        await client.connect();
        const database = client.db(DATABASE_NAME);

        await ensureCollectionExists(database, ENERGY_METER_FIVE_MIN_DATA);
        const energyMeterFiveMinCollection = database.collection(ENERGY_METER_FIVE_MIN_DATA);

        await generateData(energyMeterFiveMinCollection);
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
    const now = new Date();
    const endTime = Math.floor(now.getTime() / 1000); // Current time in epoch seconds
    const startTime = endTime - (7 * 24 * 60 * 60); // One week ago in epoch seconds
    return { startTime, endTime };
}

async function generateData(collection) {
    const { startTime, endTime } = getLastWeekTimestamps();

    for (let time = startTime; time <= endTime; time += 300) { // 5 minutes interval
        for (const gatewayId of GATEWAY_ID) {
        for (const sourceId of SOURCE_IDS) {
            for (const tagId of TAG_IDS) {
                const min = parseFloat(formatDecimal(Math.random() * 50));
                const max = parseFloat(formatDecimal(50 + Math.random() * 50));
                const avg = parseFloat(formatDecimal((min + max) / 2));
                const count = 5; // Assume 5 data points per 5 minutes
                const endTimeEpoch = time + 300;

                const rawdoc = {
                    t: `${GATEWAY_ID}-${sourceId}-${tagId}`,
                    gw: GATEWAY_ID,
                    facId: FACILITY_ID,
                    cId: C_ID,
                    src: sourceId,
                    tag: tagId,
                    ts: endTimeEpoch,        => current Timestamp it should store
                    v: 64.98          => parseFloat(formatDecimal(Math.randomincrement() * 50));
                }       every one minitue rawdoc json it should genrate documents in db collection Name "energy_meters_raw_data"

                const doc_min_5 = {
                    t: `${gatewayId}-${sourceId}-${tagId}`,
                    gw: gatewayId,
                    facId: FACILITY_ID,
                    cId: C_ID,
                    src: sourceId,
                    tag: tagId,
                    min: min,
                    max: max,
                    avg: avg,
                    cnt: count,
                    cum : ,
                    use : ,            => db collection Name "energy_meters_raw_data", v field value is every 5 minitues , first document value - last document value = coming value it should store
                    ts: endTimeEpoch
                };          every 5 minitue doc_min_5 json it should genrate documents in db collection Name "energy_meters_5min_data"

                const count = 15; // Assume 15 data points per 15 minutes
                const doc_min_15 = {
                    t: `${gatewayId}-${sourceId}-${tagId}`,
                    gw: gatewayId,
                    facId: FACILITY_ID,
                    cId: C_ID,
                    src: sourceId,
                    tag: tagId,
                    min: min,
                    max: max,
                    avg: avg,
                    cnt: count,
                    cum : ,
                    use : ,            => db collection Name "energy_meters_raw_data", v field value is every 15 minitues , first document value - last document value = coming value it should store
                    ts: endTimeEpoch
                };          every 15 minitue doc_min_15 json it should genrate documents in db collection Name "energy_meters_15min_data"

                const count = 60; // Assume 60 data points per 60 minutes
                const doc_hourly = {
                    t: `${gatewayId}-${sourceId}-${tagId}`,
                    gw: gatewayId,
                    facId: FACILITY_ID,
                    cId: C_ID,
                    src: sourceId,
                    tag: tagId,
                    min: min,
                    max: max,
                    avg: avg,
                    cnt: count,
                    cum : ,
                    use : ,            => db collection Name "energy_meters_raw_data", v field value is  every hour , first document value - last document value = coming value it should store
                    ts: endTimeEpoch
                };          every hour doc_hourly json it should genrate documents in db collection Name "energy_meters_hourly_data"


            }

                if ([1, 5, 6, 7].includes(tagId)) {
                    const lastAggregation = await collection.findOne({ gw: GATEWAY_ID, src: sourceId, tag: tagId }, { sort: { ts: -1 } });
                    const lastCumulative = lastAggregation ? lastAggregation.cum : 0;
                    const usage = max - lastCumulative;
                    doc.cum = max;
                    doc.use = usage;
                }

                await collection.insertOne(doc);
                console.log('Inserted document:', doc);
            }
        }
    }
}

main().catch(console.error);




































const { MongoClient } = require('mongodb');
const Decimal = require('decimal.js');

// MongoDB connection details
const URI = 'mongodb://134.209.159.165:27015/';
const DATABASE_NAME = 'Prism_1';
const RAW_DATA_COLLECTION = 'energy_meters_raw_data';
const FIVE_MIN_DATA_COLLECTION = 'energy_meters_5min_data';
const FIFTEEN_MIN_DATA_COLLECTION = 'energy_meters_15min_data';
const HOURLY_DATA_COLLECTION = 'energy_meters_hourly_data';

const GATEWAY_ID = [1, 2, 3];
const FACILITY_ID = 4;
const C_ID = 73;
const SOURCE_IDS = [38];
const TAG_IDS = [1, 2, 3, 4, 5, 6, 7];

const formatDecimal = (value) => new Decimal(value).toFixed(2);

async function main() {
    const client = new MongoClient(URI);
    try {
        await client.connect();
        const database = client.db(DATABASE_NAME);

        await ensureCollectionExists(database, RAW_DATA_COLLECTION);
        await ensureCollectionExists(database, FIVE_MIN_DATA_COLLECTION);
        await ensureCollectionExists(database, FIFTEEN_MIN_DATA_COLLECTION);
        await ensureCollectionExists(database, HOURLY_DATA_COLLECTION);

        const rawDataCollection = database.collection(RAW_DATA_COLLECTION);
        const fiveMinDataCollection = database.collection(FIVE_MIN_DATA_COLLECTION);
        const fifteenMinDataCollection = database.collection(FIFTEEN_MIN_DATA_COLLECTION);
        const hourlyDataCollection = database.collection(HOURLY_DATA_COLLECTION);

        // Generating raw data every minute
        setInterval(() => generateRawData(rawDataCollection), 60000);

        // Generating aggregated data every 5, 15, and 60 minutes
        setInterval(() => generateAggregatedData(database, rawDataCollection, 5 * 60, FIVE_MIN_DATA_COLLECTION), 5 * 60000);
        setInterval(() => generateAggregatedData(database, rawDataCollection, 15 * 60, FIFTEEN_MIN_DATA_COLLECTION), 15 * 60000);
        setInterval(() => generateAggregatedData(database, rawDataCollection, 60 * 60, HOURLY_DATA_COLLECTION), 60 * 60000);

    } finally {
        // client.close(); Uncomment this if you want to close the connection after a certain operation
    }
}

async function ensureCollectionExists(database, collectionName) {
    const collections = await database.listCollections({ name: collectionName }).toArray();
    if (collections.length === 0) {
        await database.createCollection(collectionName);
    }
}

let lastRandomValue = Math.random() * 50; // Initial random value

async function generateRawData(collection) {
    const endTimeEpoch = Math.floor(Date.now() / 1000); // Current timestamp in epoch seconds

    for (const gatewayId of GATEWAY_ID) {
        for (const sourceId of SOURCE_IDS) {
            for (const tagId of TAG_IDS) {
                // Increment the last random value slightly
                lastRandomValue += Math.random() * 0.5; // Adjust the increment as needed
                const v = parseFloat(formatDecimal(lastRandomValue));

                const rawdoc = {
                    t: `${gatewayId}_${sourceId}_${tagId}`,
                    gw: gatewayId,
                    facId: FACILITY_ID,
                    cId: C_ID,
                    src: sourceId,
                    tag: tagId,
                    ts: endTimeEpoch,
                    v: v,
                };

                await collection.insertOne(rawdoc);
                console.log('Inserted raw document:', rawdoc);
            }
        }
    }
}


async function generateAggregatedData(database, rawCollection, interval, targetCollectionName) {
    const endTimeEpoch = Math.floor(Date.now() / 1000); // Current timestamp in epoch seconds
    const startTimeEpoch = endTimeEpoch - interval; // Interval duration in seconds
    console.log("@@@@@@@@@@startTimeEpoch", startTimeEpoch)
    console.log("*********endTimeEpoch", endTimeEpoch)

    for (const gatewayId of GATEWAY_ID) {
        for (const sourceId of SOURCE_IDS) {
            for (const tagId of TAG_IDS) {
                // Fetch all documents within the interval
                const docs = await rawCollection.find(
                    { gw: gatewayId, src: sourceId, tag: tagId, ts: { $gte: startTimeEpoch, $lt: endTimeEpoch } }
                ).sort({ ts: 1 }).toArray();

                console.log("$$$$$$$$docs", docs);
                if (docs.length === 0) {
                    console.log(`No data found for ${gatewayId}-${sourceId}-${tagId} in the last interval`);
                    continue;
                }

                const count = await rawCollection.countDocuments(
                    {ts: { $gte: startTimeEpoch, $lt: endTimeEpoch } }
                );
                console.log("!!!!!!!!!count", count);
                
                const firstDoc = docs[0];
                const lastDoc = docs[docs.length - 1];

                // const cum = parseFloat(new Decimal(lastDoc.v).minus(firstDoc.v).toFixed(2)); // Use the last document's value for cumulative
                const use = parseFloat(new Decimal(lastDoc.v).minus(firstDoc.v).toFixed(2)); // Calculate usage as the difference between the last and first
                const avg = parseFloat(new Decimal(firstDoc.v).plus(lastDoc.v).div(2).toFixed(2));

                const doc = {
                    t: `${gatewayId}_${sourceId}_${tagId}`,
                    gw: gatewayId,
                    facId: FACILITY_ID,
                    cId: C_ID,
                    src: sourceId,
                    tag: tagId,
                    min: firstDoc.v,
                    max: lastDoc.v,
                    avg: avg,
                    cnt: count, // Store the actual document count
                    cum: firstDoc.v - lastDoc.v ,
                    use: use,
                    ts: endTimeEpoch
                };

                // Insert the aggregated document into the target collection
                await database.collection(targetCollectionName).insertOne(doc);
                console.log(`Inserted document into ${targetCollectionName}:`, doc);
            }
        }
    }
}




main().catch(console.error);

