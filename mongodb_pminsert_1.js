const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();

const uri = 'mongodb://localhost:27017/';
const dbName = 'DemoDatas';
const client = new MongoClient(uri);

const assetIds = [100, 101, 103, 104, 138, 142, 179, 182, 191, 198];

async function insertAssetPmTasksStatus(startDate, endDate) {
    try {
        await client.connect();
        const db = client.db(dbName);
        const statusCollection = db.collection('asset_pm_tasks_status');
        const tasksCollection = db.collection('asset_pm_tasks');

        // Fetch pm_id to _id mapping from asset_pm_tasks collection
        const pmIdToObjectId = await tasksCollection.find({ pm_id: { $in: [171, 172, 173, 174] } }).toArray();
        console.log("pmtaskssss",pmIdToObjectId)
        // Extract taskIds for each item in the array
pmIdToObjectId.forEach((item) => {
    console.log(`Task IDs for pm_id ${item.pm_id}:`, item.taskIds);
});
        const pmIdMap = pmIdToObjectId.reduce((acc, item) => {
            acc[item.pm_id] = item._id.toString();
            return acc;
        }, {});

        const updateNextDueField = async (frequency) => {
            const currentDate = new Date();
            const nextDue = {};

            assetIds.forEach(assetId => {
                let nextDate = new Date(currentDate);
                if (frequency === 'Daily') {
                    nextDate.setDate(nextDate.getDate() + 1);
                } else if (frequency === 'Weekly') {
                    nextDate.setDate(nextDate.getDate() + 7);
                } else if (frequency === 'Monthly') {
                    nextDate.setMonth(nextDate.getMonth() + 1);
                } else if (frequency === 'Quarterly') {
                    nextDate.setMonth(nextDate.getMonth() + 3);
                }
                nextDate.setHours(0, 0, 0, 0);
                nextDue[assetId] = nextDate.getTime();
            });

            await tasksCollection.updateMany(
                { cId: 73, frequency },
                { $set: { nextDue } }
            );
        };

        const generateDocuments = async (date) => {
            for (let pm_id = 171; pm_id <= 174; pm_id++) {
                const pmIdString = pmIdMap[pm_id] || new ObjectId().toString();
                let currentDate = new Date(date);

                while (currentDate <= endDate) {
                    if ((pm_id === 171 && currentDate <= endDate) ||
                        (pm_id === 172 && currentDate <= endDate && (currentDate - date) % (7 * 24 * 60 * 60 * 1000) === 0) ||
                        (pm_id === 173 && currentDate <= endDate && currentDate.getDate() === date.getDate()) ||
                        (pm_id === 174 && currentDate <= endDate && currentDate.getMonth() % 3 === date.getMonth() % 3)) {

                        for (let i = 0; i < 10; i++) { // Generate 10 documents per pm_id
                            const assetId = assetIds[i % assetIds.length]; // Use assetIds cyclically
                            const timestamp = currentDate.getTime();

                            const document = {
                                assetId,
                                cId: 73,
                                day: timestamp,
                                due: timestamp,
                                pmId: pmIdString,
                                pm_id,
                                shiftName: "a",
                                action: "update",
                                data: {
                                    "1": { st: timestamp, time: timestamp, by: 85, status: "ok", value: Math.floor(Math.random() * 90 + 10) },
                                    "2": { by: 85, st: timestamp, time: timestamp, status: "nok", value: Math.floor(Math.random() * 60 + 10) },
                                    "3": { by: 85, st: timestamp, time: timestamp, status: "ok", value: Math.floor(Math.random() * 40 + 10) },
                                    "4": { by: 85, st: timestamp, time: timestamp, status: "nok", value: Math.floor(Math.random() * 25 + 10) }
                                },
                                own: "76,85,",
                                pmStatus: 5,
                                cmplDay: timestamp,
                                rvsBy: { "76": 1 }
                            };

                            console.log(`Inserting document for assetId ${assetId} and pm_id ${pm_id}:`, document);
                            await statusCollection.insertOne(document);
                        }
                    }

                    // Update currentDate based on frequency
                    if (pm_id === 171) {
                        currentDate.setDate(currentDate.getDate() + 1);
                    } else if (pm_id === 172) {
                        currentDate.setDate(currentDate.getDate() + 7);
                    } else if (pm_id === 173) {
                        currentDate.setMonth(currentDate.getMonth() + 1);
                    } else if (pm_id === 174) {
                        currentDate.setMonth(currentDate.getMonth() + 3);
                    }
                }
            }
        };

        await generateDocuments(new Date(startDate));

        // Update the nextDue field based on the frequency
        await updateNextDueField('Daily');
        await updateNextDueField('Weekly');
        await updateNextDueField('Monthly');
        await updateNextDueField('Quarterly');

        console.log('Inserted documents into asset_pm_tasks_status collection and updated nextDue field in asset_pm_tasks collection successfully.');
    } catch (error) {
        console.error('Error processing documents:', error);
    } finally {
        await client.close();
    }
}
    
const startDate = '2024-08-1'; // Example start date
const endDate = '2024-08-15'; // Example end date

insertAssetPmTasksStatus(new Date(startDate), new Date(endDate));
