const axios = require('axios');
const { date } = require('joi');
const { ObjectId } = require('mongodb');

// const login = process.env.LOGIN || "veeralakshmanan@daacoworks.com";
// const password = process.env.PASSWORD || "123456";
// const ip = process.env.IP || "thirumalai-api.prismworks.io";
// const ip = process.env.IP || "165.232.181.85";

const login = process.env.LOGIN || "plant-head@sfl.co.in";
const password = process.env.PASSWORD || "123456";
const ip = process.env.IP || "cmms-api.prismworks.io";

const categories = [
    { category: "Breakdown", catNum: 1 },
    { category: "Preventive", catNum: 2 },
    { category: "Inspection", catNum: 3 },
    { category: "Safety", catNum: 4 },
    { category: "Measurement", catNum: 5 }
];
// console.log("categories",categories)

let categoryIndex = 0;

async function createWorkorder(date) {
    const auth = Buffer.from(`${login}:${password}`).toString('base64');
    const get_wo = `https://${ip}/api/v2/workOrders/?`;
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
            for (let i = 0; i < 2; i++) {
                const currentCategory = categories[categoryIndex];
                const document = {
                    "_id": new ObjectId(),
                    "indTasks": { "1": [2, 3] },
                    // "tasksGrp": { "1": [2] },
                    "tasksGrp": {},
                    "customTasks": {},
                    "tasks": { "1": [2, 3] },
                    "taskInfo": {
                        "1": {
                            "aprIds": {
                                "group": { "1": [] },
                                "customTask": {}
                            },
                            "tasks": [
                                { "gr": 0, "id": 2 },
                                { "gr": 0, "id": 3 }
                                // { "gr": 1, "id": 1 }
                            ],
                            "order": false
                        }
                    },
                    mIdx: 2405,
                    status: "Open",
                    managerEmailId: ["askarthemasss@gmail.com"],
                    bom: {},
                    bomIds: ",",
                    parts: {},
                    partIds: ",",
                    facility: "",
                    estHrs: 61,
                    tagId: ",",
                    subject: `Wo-Script Updates`,
                    loc: "gate 2",
                    priority: "Low",
                    priNum: 1,
                    assets: "1,",
                    erId: "569,",
                    sId: "249,",
                    manCount: 1,
                    erCount: 1,
                    due: date.getTime(),
                    tRep: {},
                    hours: {},
                    category: currentCategory.category,
                    catNum: currentCategory.catNum,
                    erName: "maint-2",
                    sIdName: "plant",
                    bdCode: "",
                    preApp: ",",
                    postApp: ",",
                    scId: 0,
                    facId: 1,
                    crt: date.getTime(),
                    // photos: {
                    //     before: [{ name: "bird-thumbnail - 2.jpg", id: "bird-thumbnail - 2.jpg", t: 1 }],
                    //     after: []
                    // },
                    photos: {
                        before: [],
                        after: []
                    },
                    notes: [],
                    startDate: date.getTime(),
                    bdFlag: false,
                    cId: 15,
                    uId: 249,
                    schedule: "once",
                    staNum: 21,
                    own: "249,569,",
                    id: 1 + i
                };

                const formData1 = document;
                const wo_postUrl = `https://${ip}/api/v3/workOrders`;
                try {
                    const postResponse = await axios.post(wo_postUrl, formData1, {
                        headers: {
                            Authorization: `Basic ${auth}`,
                            'Content-Type': 'application/json'
                        }
                    });

                    const createdWoId = postResponse.data.woId;
                    if (createdWoId) {
                        await submittedWorkOrder(createdWoId);
                    }

                } catch (postError) {
                    console.error('Error creating work order:', postError);
                }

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
    const get_createdWo = `https://${ip}/api/v3/workOrders/${swo_id}`;
    // console.log("get_createdWo", get_createdWo);

    try {
        const response = await axios.get(get_createdWo, {
            headers: {
                Authorization: `Basic ${auth}`,
                'Content-Type': 'application/json'
            }
        });

        const body = response.data[0];
        // console.log("^^^^^Body^^^^^", body);
        const workOrder = body;
        const workOrder_id = body.id;
        const task_Id = workOrder.tasks;
        const uId = workOrder.uId;

        let taskval = [];
        let assetId;
        Object.entries(task_Id).forEach(([key, value]) => {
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
                { field: 'by', value: 249, aId: assetId, tId: tId }
            ])
        };

        const formDataReading = {
            "action": "update",
            "woId": swo_id,
            "data": taskval.map(tId => ({ aId: assetId, field: "value", tId: tId, value: 10 }))
        };
        const taskStatusurl = `https://${ip}/api/v3/workOrders/${swo_id}/tasksDetails/`;
        // console.log("$$$$$$$$taskStatusurl", taskStatusurl)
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
                try {
                    const taskResponse3 = await axios.put(taskStatusurl, formDataReading, {
                        headers: {
                            Authorization: `Basic ${auth}`,
                            'Content-Type': 'application/json'
                        }
                    });
                    console.log('Task status updated successfully:', taskResponse3.data);
                    // await completeWorkorder(swo_id); // Complete the work order after submission
                } catch (taskError) {
                    console.error('Error updating task status:', taskError);
                }
            } catch (taskError) {
                // console.error('Error updating task status:', taskError);
            }
        } catch (taskError) {
            // console.error('Error updating task status:', taskError);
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
        assetsObj["1"] = partsObj;
        userIdObj["569"] = assetsObj;

        const hours = {
            "569": {
                "1": 50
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
                "569": {
                    "1": {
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

        const End = Date.now() + (Math.random() * (8 - 1) + 1) * 60 * 60 * 1000;
        const DowntimeInMillisec = End - Date.now();
        const DowntimeInMin = DowntimeInMillisec / 1000 / 60;

        const formData3 = {
            managerEmailId: [],
            status: 'Submitted',
            // endTime: End,
            // downTime: DowntimeInMin,
            // bdCode : "Machine Down",
            parts: userIdObj, // Updated to include constructed parts data
            partIds: "1,",
            hours: hours,
            notes: comment,
            tRep: tRep,
            erId: "569,"
        };

        // if (category === "Breakdown") {
        //     const End = Date.now() + (Math.random() * (8 - 1) + 1) * 60 * 60 * 1000;
        //     const DowntimeInMillisec = End - Date.now();
        //     const DowntimeInMin = DowntimeInMillisec / 1000 / 60;

        //     formData3.endTime = End;
        //     formData3.downTime = DowntimeInMin;
        //     formData3.bdCode = "Machine Down";
        // }

        const wo_submit = `https://${ip}/api/v4/workOrders/${workOrder_id}`;
        // console.log("wo_submit", wo_submit);
        try {
            const submitResponse = await axios.put(wo_submit, formData3, {
                headers: {
                    Authorization: `Basic ${auth}`,
                    'Content-Type': 'application/json'
                }
            });
            console.log('Work order submitted successfully:', submitResponse.data);
            await completeWorkorder(workOrder_id, new Date()); // Complete the work order after submission
        } catch (submitError) {
            // console.error('Error submitting work order:', submitError);
        }
    } catch (error) {
        // console.error('Error fetching work order details:', error);
    }
}

async function completeWorkorder(wo_id, date) {
    const auth = Buffer.from(`${login}:${password}`).toString('base64');
    const get_subWo = `https://${ip}/api/v3/workOrders/${wo_id}`;
    console.log("get_subWo", get_subWo);

    try {
        const response = await axios.get(get_subWo, {
            headers: {
                Authorization: `Basic ${auth}`,
                'Content-Type': 'application/json'
            }
        });

        const body = response.data[0];
        console.log("complete workorder's body", body);

        // if (body && Array.isArray(body)) {
        // for (let i = 0; i < body.length; i++) {
        const id = body.id;
        console.log("complete workorder's Id's", id)
        const completionTime = new Date(date).getTime();
        const formData4 = {
            managerEmailId: [],
            status: 'Completed',
            cmpl: completionTime
            // id : wo_id,
            // staNum : 25,
            // sId: "76,"
        };
        console.log("complete formData4", formData4)

        const wo_complete = `https://${ip}/api/v2/workOrders/${id}`;
        console.log("wo_complete_url", wo_complete)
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
        // }
        // } else {
        //     console.error('No work orders found in the response.');
        // }
    } catch (error) {
        console.error('Error fetching work orders:', error);
    }
}

const startDate = new Date('2024-08-01');
const endDate = new Date('2024-08-30');

// completeWorkorder(5688)
for (let date = startDate; date <= endDate; date.setDate(date.getDate() + 1)) {
    createWorkorder(new Date(date));
}
