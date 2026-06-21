const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();

const uri = 'mongodb://localhost:27017/';
const dbName = 'DemoDatas';
const client = new MongoClient(uri);

const assetIds = [100, 101, 103, 104, 138, 142, 179, 182, 191, 198];
const pmIds = [207, 208, 209, 210];
const cId = 73;
const supervisiorUid = [76, 95];
const technicianUid = [85, 86];

async function insertAssetPmTasksStatus(startDate, endDate) {
    try {
        await client.connect();
        const db = client.db(dbName);
        const statusCollection = db.collection('asset_pm_tasks_status');
        const tasksCollection = db.collection('asset_pm_tasks');

        // Fetch pm_id to _id mapping from asset_pm_tasks collection
        const pmIdToObjectId = await tasksCollection.find({ pm_id: { $in: pmIds } }).toArray();
        const pmIdMap = pmIdToObjectId.reduce((acc, item) => {
            acc[item.pm_id] = item._id.toString();
            return acc;
        }, {});

        console.log('pmId to ObjectId Mapping:', pmIdMap);

        // Function to update the nextDue field based on frequency
        const updateNextDueField = async (frequency, endDate) => {
            const currentDate = new Date(endDate);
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
                { cId, frequency },
                { $set: { nextDue } }
            );
        };

        // Function to generate documents for asset_pm_tasks_status
        const generateDocuments = async (startDate) => {
            for (const pm_id of pmIds) {
                const pmIdString = pmIdMap[pm_id] || new ObjectId().toString();
                let currentDate = new Date(startDate);

                while (currentDate <= endDate) {
                    const isValidDate =
                        (pm_id === 207) ||
                        (pm_id === 208 && (currentDate - startDate) % (7 * 24 * 60 * 60 * 1000) === 0) ||
                        (pm_id === 209 && currentDate.getDate() === startDate.getDate()) ||
                        (pm_id === 210 && currentDate.getMonth() % 3 === startDate.getMonth() % 3);

                    if (isValidDate) {
                        for (let i = 0; i < 10; i++) { // Generate 10 documents per pm_id
                            const assetId = assetIds[i % assetIds.length]; // Use assetIds cyclically
                            const timestamp = currentDate.getTime();
                            const taskIds = pmIdToObjectId.find(item => item.pm_id === pm_id)?.taskIds || [];
                            const data = {};

                            taskIds.forEach((taskId, index) => {
                                data[taskId] = {
                                    st: timestamp,
                                    time: timestamp,
                                    by: technicianUid[index % technicianUid.length],
                                    status: index % 2 === 0 ? "ok" : "nok", // Alternating ok/nok
                                    value: Math.floor(Math.random() * 90 + 10),
                                };
                            });

                            const document = {
                                assetId,
                                cId,
                                day: timestamp,
                                due: timestamp,
                                pmId: pmIdString,
                                pm_id,
                                shiftName: "a",
                                action: "update",
                                // data: {
                                //     "1": { st: timestamp, time: timestamp, by: technicianUid[0], status: "ok", value: Math.floor(Math.random() * 90 + 10) },
                                //     "2": { by: technicianUid[0], st: timestamp, time: timestamp, status: "nok", value: Math.floor(Math.random() * 60 + 10) },
                                //     "3": { by: technicianUid[1], st: timestamp, time: timestamp, status: "ok", value: Math.floor(Math.random() * 40 + 10) },
                                //     "4": { by: technicianUid[1], st: timestamp, time: timestamp, status: "nok", value: Math.floor(Math.random() * 25 + 10) }
                                // },
                                // own: "76,85,",
                                data : data,
                                own: pmIdToObjectId.find(item => item.pm_id === pm_id)?.own || "default,own,value", // Use item.own or a default value
                                pmStatus: 5,
                                // taskIds: pmIdToObjectId.find(item => item.pm_id === pm_id)?.taskIds || [],
                                taskIds : taskIds,
                                cmplDay: timestamp,
                                tsSub: timestamp,
                                rvsBy: supervisiorUid.reduce((acc, uid) => {
                                    acc[uid] = 1;
                                    return acc;
                                }, {}),
                                tsCmp: timestamp
                            };

                            console.log(`Inserting document for assetId ${assetId} and pm_id ${pm_id}:`, document);
                            await statusCollection.insertOne(document);
                        }
                    }

                    // Update currentDate based on frequency
                    if (pm_id === 207) {
                        currentDate.setDate(currentDate.getDate() + 1);
                    } else if (pm_id === 208) {
                        currentDate.setDate(currentDate.getDate() + 7);
                    } else if (pm_id === 209) {
                        currentDate.setMonth(currentDate.getMonth() + 1);
                    } else if (pm_id === 210) {
                        currentDate.setMonth(currentDate.getMonth() + 3);
                    }
                }
            }
        };

        // Generate documents
        await generateDocuments(new Date(startDate));

        // Update the nextDue field based on the frequency
        await updateNextDueField('Daily', endDate);
        await updateNextDueField('Weekly', endDate);
        await updateNextDueField('Monthly', endDate);
        await updateNextDueField('Quarterly', endDate);

        console.log('Inserted documents into asset_pm_tasks_status collection and updated nextDue field in asset_pm_tasks collection successfully.');
    } catch (error) {
        console.error('Error processing documents:', error);
    } finally {
        await client.close();
    }
}

// Example start and end dates
const startDate = '2025-02-15'; // Example start date
const endDate = '2025-02-25'; // Example end date

insertAssetPmTasksStatus(new Date(startDate), new Date(endDate));
