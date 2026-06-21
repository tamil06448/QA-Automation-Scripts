const axios = require('axios');
const schedule = require('node-schedule');
const { ObjectId } = require('mongodb');

const login = process.env.LOGIN || "veeralakshmanan@daacoworks.com";
const password = process.env.PASSWORD || "123456";
// const ip = process.env.IP || "165.232.181.85";
const ip = process.env.IP || "thirumalai-api.prismworks.io";

async function createWorkorder() {
    const auth = Buffer.from(`${login}:${password}`).toString('base64');
    const get_wo = `http://${ip}/api/v2/workOrders/?`;
    try {
        const response = await axios.get(get_wo, {
            headers: {
                Authorization: `Basic ${auth}`,
                'Content-Type': 'application/json'
            }
        });

        const body = response.data;
        if (body && body.length > 0) {
            const id = body[0].id;
            const document = {
                "_id": new ObjectId(),
                "indTasks": { "100": [2, 3] },
                "tasksGrp": { "100": [1] },
                "customTasks": {},
                "tasks": { "100": [2, 3, 1, 4] },
                "taskInfo": {
                    "100": {
                        "aprIds": {
                            "group": { "1": [] },
                            "customTask": {}
                        },
                        "tasks": [
                            { "gr": 0, "id": 2 },
                            { "gr": 0, "id": 3 },
                            { "gr": 1, "id": 1 }
                        ],
                        "order": false
                    }
                },
                mIdx: 2405,
                status: "Open",
                managerEmailId: ["veeralakshmanan@daacoworks.com"],
                bom: {},
                bomIds: ",",
                parts: {},
                partIds: ",",
                facility: "Primary-Facility-1",
                estHrs: 61,
                tagId: ",",
                subject: "Sample wo- 1",
                loc: "gate 2",
                priority: "Low",
                priNum: 1,
                assets: "100,",
                erId: "111,",
                sId: "76,",
                manCount: 1,
                erCount: 1,
                due: Date.now(),
                tRep: {},
                hours: {},
                category: "Inspection",
                catNum: 3,
                erName: "SD",
                sIdName: "veera",
                bdCode: "",
                preApp: ",",
                postApp: ",",
                scId: 0,
                facId: 3,
                crt: Date.now(),
                photos: {
                    before: [{ name: "bird-thumbnail - 2.jpg", id: "bird-thumbnail - 2.jpg", t: 1 }],
                    after: []
                },
                notes: [],
                startDate: Date.now(),
                bdFlag: false,
                cId: 73,
                uId: 76,
                schedule: "once",
                staNum: 21,
                own: "76,85,",
                id: 5486
            };

            const formData1 = document;
            const wo_postUrl = `http://${ip}/api/v3/workOrders`;
            try {
                const postResponse = await axios.post(wo_postUrl, formData1, {
                    headers: {
                        Authorization: `Basic ${auth}`,
                        'Content-Type': 'application/json'
                    }
                });
                console.log('Work order created successfully:', postResponse.data);
                return postResponse.data.id;
            } catch (postError) {
                console.error('Error creating work order:', postError);
            }
        } else {
            console.error('No work orders found in the response.');
        }
    } catch (error) {
        console.error('Error fetching work orders:', error);
    }
}


async function submittedWorkOrder(swo_id) {
    const auth = Buffer.from(`${login}:${password}`).toString('base64');
    // const get_createdWo = `http://${ip}/api/v2/workOrders/?swo_id=${swo_id}`;
    const get_createdWo = `http://${ip}/api/v3/workOrders/${swo_id}`;
    console.log("get_createdWo", get_createdWo);

    try {
        const response = await axios.get(get_createdWo, {
            headers: {
                Authorization: `Basic ${auth}`,
                'Content-Type': 'application/json'
            }
        });

        const body = response.data[0];
        // console.log('Response body:', body);
        const workOrder = body;
        // console.log("workOrdersss", workOrder)
        const task_Id = workOrder.tasks;
        // console.log("task_Id", task_Id);
        const uId = workOrder.uId;

        let taskval = [];
        let assetId;
        Object.entries(task_Id).forEach(([key, value]) => {
            console.log(`Key: ${key}, Value: ${value}`);
            taskval = value;
            assetId = key;
        });
        // const formData2 = {
        //     "action": "update",
        //     "woId": swo_id,
        //     // "tasks": taskUpdate.tasks,
        //     "value": uId,
        //     // "notes": [{
        //     //     "u": "er",
        //     //     "t": Date.now(),
        //     //     "n": "For-Task commands"
        //     // }],
        //     "field" : 'status',
        //     // 'tId' : 2,
        //     'data' : [{aId: 100,field: "status",tId: task_Id,value: "nok"}]

        // };
        // console.log("***formData2***",formData2)
        // const formDatast = {
        //     "action": "update",
        //     "woId": swo_id,
        //     // "tasks": taskUpdate.tasks,
        //     "value": uId,
        //     'data' : [{field: 'st', value: Date.now(), aId: 100, tId: task_Id},{field: 'by', value: uId, aId: 100, tId: task_Id}]

        // };

        const formData2 = {
            "action": "update",
            "woId": swo_id,
            "value": 111,
            "field": 'status',
            "data": taskval.map(tId => ({ aId: assetId, field: "status", tId: tId, value: "ok" }))
        };
        // console.log("***formData2***",formData2)
        const formDatast = {
            "action": "update",
            "woId": swo_id,
            "value": 111,
            "data": taskval.flatMap(tId => [
                { field: 'st', value: Date.now(), aId: assetId, tId: tId },
                { field: 'by', value: 76, aId: assetId, tId: tId }
            ])
        };
        // console.log("***formDatast***",formDatast)

        const taskStatusurl = `http://${ip}/api/v3/workOrders/${swo_id}/tasksDetails/`;
        console.log("$$$$$$$$taskStatusurl", taskStatusurl)
        try {
            const taskResponse = await axios.put(taskStatusurl, formDatast, {
                headers: {
                    Authorization: `Basic ${auth}`,
                    'Content-Type': 'application/json'
                }
            });
            console.log('Task status updated successfully:', taskResponse.data);
            // const taskStatusurl = `http://${ip}/api/v3/workOrders/${swo_id}/tasksDetails/`;
            try {
                const taskResponse = await axios.put(taskStatusurl, formData2, {
                    headers: {
                        Authorization: `Basic ${auth}`,
                        'Content-Type': 'application/json'
                    }
                });
                console.log('Task status updated successfully:', taskResponse.data);
            }
            catch (taskError) {
                console.error('Error updating uptateed====:', taskError);
            }
        }
        catch (taskError) {
            console.error('Error updating task status:', taskError);
        }

        // const userIdObj = {};
        // const assetsObj = {};
        // const partsObj = {};
        // const partsData = {};

        // for (let partsCount = 1; partsCount < 2; partsCount++) {
        //     const Parts_json = {
        //         'qty': partsCount,
        //         'cost': 200,
        //         'tc': 200,
        //         'batch': {
        //             'Batch1': {
        //                 'qty': 1,
        //                 'tc': 200
        //             }
        //         }
        //     };
        //     partsData[partsCount] = Parts_json;
        // }

        // partsObj["1"] = partsData;
        // assetsObj["100"] = partsObj;
        // userIdObj["111"] = assetsObj;
        // console.log("userIdObj", userIdObj)

        const userIdObj = {};
        const assetsObj = {};
        const partsObj = {};

        const Parts_json = {
            'qty': 1,
            'cost': 200,
            'tc': 200,
            'batch': {
                'Batch1': {
                    'qty': 1,
                    'tc': 200
                }
            }
        };

        partsObj["1"] = Parts_json;
        assetsObj["100"] = partsObj;
        userIdObj["111"] = assetsObj;
        console.log("userIdObj", userIdObj)

        // console.log(JSON.stringify({ "parts": userIdObj }, null, 2));
        const hours = {
            "111": {
                "100": 50
            }
        };
        const formatDateTime = (date) => {
            const d = date.getDate();
            const m = date.getMonth() + 1;
            const y = date.getFullYear();
            const hh = date.getHours();
            const mm = date.getMinutes();

            return `${d}-${m}-${y} ${hh}:${mm}`;
        };

        const currentDateTime = formatDateTime(new Date());
        const comment = [`${currentDateTime} | work completed`];
        // console.log("^^^^^^^^^^^^^^^^^^^^666^6",comment);        

        const tsummary = {
            tRep: {
                "111": {
                    "100": {
                        "txt": [
                            {
                                "cc": "Technician Summary's",
                                "ts": Date.now()
                            }
                        ]
                    }
                }
            }
        };
        const tRep = tsummary.tRep;
        console.log(tRep);

        const End = Date.now() + (Math.random() * (8 - 1) + 1) * 60 * 60 * 1000; // example calculation for End time
        const DowntimeInMillisec = End - Date.now();
        const DowntimeInMin = DowntimeInMillisec / 1000 / 60;

        const formData3 = {
            managerEmailId: [],
            status: 'Submitted',
            // endTime: End,
            // downTime: DowntimeInMin,
            parts: userIdObj, // Updated to include constructed parts data
            partIds: "1",
            hours: hours,
            notes: comment,
            tRep: tRep,
            erId: "111,"
        };
        // submittedWorkOrder(swo_id)
        const wo_submitte = `http://${ip}/api/v2/workOrders/${swo_id}`;
        try {
            const updateResponse = await axios.put(wo_submitte, formData3, {
                headers: {
                    Authorization: `Basic ${auth}`,
                    'Content-Type': 'application/json'
                }
            });
            console.log('Work order Submitted successfully:', updateResponse.data);
        } catch (updateError) {
            console.error('Error Submitted work order:', updateError);
        }
    } catch (error) {
        console.error('Error fetching submitted work orders:', error);
    }
}


async function completeWorkorder(wo_id) {
    const auth = Buffer.from(`${login}:${password}`).toString('base64');
    const get_subWo = `http://${ip}/api/v3/workOrders/${wo_id}`;
    console.log("get_subWo", get_subWo);

    try {
        const response = await axios.get(get_subWo, {
            headers: {
                Authorization: `Basic ${auth}`,
                'Content-Type': 'application/json'
            }
        });

        const body = response.data;
        console.log("body", body);

        if (body && Array.isArray(body)) {
            for (let i = 0; i < body.length; i++) {
                const id = body[i].id;
                const formData4 = {
                    managerEmailId: [],
                    status: 'Completed',
                    cmpl: Date.now(),
                    sId: "76,"
                };

                const wo_complete = `http://${ip}/api/v4/workOrders/${id}`;
                try {
                    const completeResponse = await axios.put(wo_complete, formData4, {
                        headers: {
                            Authorization: `Basic ${auth}`,
                            'Content-Type': 'application/json'
                        }
                    });
                    console.log('Work order completed successfully:', completeResponse.data);
                } catch (completeError) {
                    console.error('Error completing work order:', completeError);
                }
            }
        } else {
            console.error('No work orders found in the response.');
        }
    } catch (error) {
        console.error('Error fetching work orders:', error);
    }
}

// async function runJobs() {
//     try {
//         const newWorkOrderId = await createWorkorder();  // Step 1: Create work order
//         const submittedId = await submittedWorkOrder(newWorkOrderId);  // Step 2: Submit work order
//         await completeWorkorder(submittedId);  // Step 3: Complete work order
//         console.log('Jobs completed successfully.');
//     } catch (error) {
//         console.error('Error running jobs:', error);
//     }
// }

// // Call the function to run all jobs
// runJobs();
// // Schedule the job to run every 10 minutes
// schedule.scheduleJob('*/10 * * * *', () => {
//     console.log('Running scheduled job...');
//     main();
// });

// createWorkorder()
const swo_id = 5489;
submittedWorkOrder(swo_id)
const wo_id = 5489;
completeWorkorder(wo_id)













const { MongoClient, ObjectId } = require('mongodb');

// MongoDB connection URI and database name
const uri = "mongodb://localhost:27017";
const dbName = "yourDatabaseName"; // Replace with your actual database name

const categories = [
    { category: "Breakdown", catNum: 1 },
    { category: "Preventive", catNum: 2 },
    { category: "Inspection", catNum: 3 },
    { category: "Safety", catNum: 4 },
    { category: "Measurement", catNum: 5 }
];

let categoryIndex = 0;

async function createWorkorder(date) {
    const client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true });

    try {
        await client.connect();
        const db = client.db(dbName);
        const workOrdersCollection = db.collection("workOrders");

        for (let i = 0; i < 2; i++) {
            const currentCategory = categories[categoryIndex];
            const document = {
                "_id": new ObjectId(),
                "indTasks": { "100": [2, 3] },
                "tasksGrp": { "100": [1] },
                "customTasks": {},
                "tasks": { "100": [2, 3, 1, 4] },
                "taskInfo": {
                    "100": {
                        "aprIds": {
                            "group": { "1": [] },
                            "customTask": {}
                        },
                        "tasks": [
                            { "gr": 0, "id": 2 },
                            { "gr": 0, "id": 3 },
                            { "gr": 1, "id": 1 }
                        ],
                        "order": false
                    }
                },
                mIdx: 2405,
                status: "Open",
                managerEmailId: ["veeralakshmanan@daacoworks.com"],
                bom: {},
                bomIds: ",",
                parts: {},
                partIds: ",",
                facility: "Primary-Facility-1",
                estHrs: 61,
                tagId: ",",
                subject: `Wo-Script Updates`,
                loc: "gate 2",
                priority: "Low",
                priNum: 1,
                assets: "100,",
                erId: "111,",
                sId: "76,",
                manCount: 1,
                erCount: 1,
                due: date.getTime(),
                tRep: {},
                hours: {},
                category: currentCategory.category,
                catNum: currentCategory.catNum,
                erName: "SD",
                sIdName: "veera",
                bdCode: "",
                preApp: ",",
                postApp: ",",
                scId: 0,
                facId: 3,
                crt: date.getTime(),
                photos: {
                    before: [{ name: "bird-thumbnail - 2.jpg", id: "bird-thumbnail - 2.jpg", t: 1 }],
                    after: []
                },
                notes: [],
                startDate: date.getTime(),
                bdFlag: false,
                cId: 73,
                uId: 76,
                schedule: "once",
                staNum: 21,
                own: "76,85,",
                id: 5486 + i
            };

            const result = await workOrdersCollection.insertOne(document);
            console.log(`Work order inserted with _id: ${result.insertedId}`);

            categoryIndex = (categoryIndex + 1) % categories.length;
        }
    } catch (error) {
        console.error('Error creating work order:', error);
    } finally {
        await client.close();
    }
}

const startDate = new Date('2024-07-1');
const endDate = new Date('2024-07-23');

for (let date = startDate; date <= endDate; date.setDate(date.getDate() + 1)) {
    createWorkorder(new Date(date));
}

