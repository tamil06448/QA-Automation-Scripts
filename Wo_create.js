const axios = require('axios');
const { ObjectId } = require('mongodb');

const login = process.env.LOGIN || "veeralakshmanan@daacoworks.com";
const password = process.env.PASSWORD || "123456";
const ip = process.env.IP || "thirumalai-api.prismworks.io";

// Define the categories and their corresponding catNum values
const categories = [
    { category: "Breakdown", catNum: 1 },
    { category: "Preventive", catNum: 2 },
    { category: "Inspection", catNum: 3 },
    { category: "Safety", catNum: 4 },
    { category: "Measurement", catNum: 5 }
];

let categoryIndex = 0; // To keep track of the current category index

async function createWorkorder(date) {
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
            for (let i = 0; i < 2; i++) { // Create 2 work orders per day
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
                    subject: `Sample wo-${i + 1}`,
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
                    id: 5486 + i // Increment id for each work order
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
                } catch (postError) {
                    console.error('Error creating work order:', postError);
                }

                // Update the category index for the next work order
                categoryIndex = (categoryIndex + 1) % categories.length;
            }
        } else {
            console.error('No work orders found in the response.');
        }
    } catch (error) {
        console.error('Error fetching work orders:', error);
    }
}

function createWorkordersInRange(startDate, endDate) {
    let currentDate = new Date(startDate);
    while (currentDate <= endDate) {
        createWorkorder(new Date(currentDate));

        // Move to the next day
        currentDate.setDate(currentDate.getDate() + 1);
    }
}

// Define the start and end dates for work orders creation
const startDate = new Date(2024, 7, 22); // June 3, 2024
const endDate = new Date(2024, 7, 24); // July 20, 2024

createWorkordersInRange(startDate, endDate);

console.log('Work order creation process started.');














































const axios = require('axios');
const { ObjectId } = require('mongodb');

const login = process.env.LOGIN || "veeralakshmanan@daacoworks.com";
const password = process.env.PASSWORD || "123456";
const ip = process.env.IP || "thirumalai-api.prismworks.io";

// Define the categories and their corresponding catNum values
const categories = [
    { category: "Breakdown", catNum: 1 },
    { category: "Preventive", catNum: 2 },
    { category: "Inspection", catNum: 3 },
    { category: "Safety", catNum: 4 },
    { category: "Measurement", catNum: 5 }
];

let categoryIndex = 0; // To keep track of the current category index

async function createWorkorder(date) {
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
            for (let i = 0; i < 2; i++) { // Create 2 work orders per day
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
                    subject: `Sample wo-${i + 1}`,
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
                    id: 5486 + i // Increment id for each work order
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
                    
                    // Call the submittedWorkOrder function for the created work order
                    await submittedWorkOrder(postResponse.data[0].id);

                } catch (postError) {
                    console.error('Error creating work order:', postError);
                }

                // Update the category index for the next work order
                categoryIndex = (categoryIndex + 1) % categories.length;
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
    const get_createdWo = `http://${ip}/api/v3/workOrders/${swo_id}`;
    console.log("get_createdWo", get_createdWo);

    try {
        const response = await axios.get(get_createdWo, {
            headers: {
                Authorization: `Basic ${auth}`,
                'Content-Type': 'application/json'
            }
        });

        const body = response.data;
        const workOrder = body;
        const task_Id = workOrder.tasks;
        const uId = workOrder.uId;

        let taskval = [];
        let assetId;
        Object.entries(task_Id).forEach(([key, value]) => {
            console.log(`Key: ${key}, Value: ${value}`);
            taskval = value;
            assetId = key;
        });

        const formData2 = {
            "action": "update",
            "woId": swo_id,
            "value": 111,
            "field": 'status',
            "data": taskval.map(tId => ({ aId: assetId, field: "status", tId: tId, value: "ok" }))
        };

        const formDatast = {
            "action": "update",
            "woId": swo_id,
            "value": 111,
            "data": taskval.flatMap(tId => [
                { field: 'st', value: Date.now(), aId: assetId, tId: tId },
                { field: 'by', value: 76, aId: assetId, tId: tId }
            ])
        };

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
            try {
                const taskResponse2 = await axios.put(taskStatusurl, formData2, {
                    headers: {
                        Authorization: `Basic ${auth}`,
                        'Content-Type': 'application/json'
                    }
                });
                console.log('Task status updated successfully:', taskResponse2.data);
            } catch (taskError) {
                console.error('Error updating task status:', taskError);
            }
        } catch (taskError) {
            console.error('Error updating task status:', taskError);
        }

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
            parts: userIdObj,
            partIds: "1",
            hours: hours,
            notes: comment,
            tRep: tRep,
            erId: "111,"
        };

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

const date = new Date();
createWorkorder(date);
