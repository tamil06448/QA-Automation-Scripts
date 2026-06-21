const { MongoClient } = require('mongodb');
const Decimal = require('decimal.js');

// MongoDB connection details
const URI = 'mongodb://134.209.159.165:27017/';
const DATABASE_NAME = 'prism';
const ENERGY_METER_FIVE_MIN_DATA = 'energy_meters_5min_data';

const GATEWAY_ID = 1;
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
        for (const sourceId of SOURCE_IDS) {
            for (const tagId of TAG_IDS) {
                const min = parseFloat(formatDecimal(Math.random() * 50));
                const max = parseFloat(formatDecimal(50 + Math.random() * 50));
                const avg = parseFloat(formatDecimal((min + max) / 2));
                const count = 5; // Assume 5 data points per 5 minutes
                const endTimeEpoch = time + 300;

                const doc = {
                    t: `${GATEWAY_ID}-${sourceId}-${tagId}`,
                    gw: GATEWAY_ID,
                    facId: FACILITY_ID,
                    cId: C_ID,
                    src: sourceId,
                    tag: tagId,
                    min: min,
                    max: max,
                    avg: avg,
                    cnt: count,
                    ts: endTimeEpoch
                };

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
