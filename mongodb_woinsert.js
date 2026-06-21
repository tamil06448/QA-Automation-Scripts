const { MongoClient, ObjectId } = require('mongodb');
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config(); // Load environment variables from .env file

const app = express();
const port = 3000;

// MongoDB connection URI and database name
const uri = 'mongodb+srv://165.232.189.57:27017';
const dbName = 'prism';
// const uri = 'mongodb://localhost:27017/';
// const dbName = 'DemoDatas';


const assets = ["Robot F1", "Robot F2", "Cnc Machine-1", "Cnc Machine-2", "Conveyor Belt-1", "Conveyor Belt-2", "Hygrometer-1", "Hygrometer-2", "LVP Leak Testing Machine-1", "LVP Leak Testing Machine-2"];
const assetIds = [100, 101, 103, 104, 138, 142, 179, 182, 191, 198];
const categories = [{ category: 'Inspection', catNum: 3 }, { category: 'Breakdown', catNum: 1 }, { category: 'safety', catNum: 4 }, { category: 'Measurement', catNum: 5 }];
const partsData = {
    "Robot F1": {
        "Arm 3 point and Arm 5 point": 5,
        "Lower Joint": 7,
        "Upper Joint": 9,
        "Lower Joint Screw - .3 mm": 10,
        "Upper Joint Scree .8 mm": 11
    },
    "Robot F2": {
        "Arm 3 point and Arm 5 point": 5,
        "Lower Joint": 7,
        "Upper Joint": 9,
        "Lower Joint Screw - .3 mm": 10,
        "Upper Joint Scree .8 mm": 11
    },
    "Cnc Machine-1": {
        "Hydraulic hoses and fittings": 14,
        "Pneumatic cylinders": 25,
        "Seals and O-rings": 26,
        "Fluid (oil or air filters)": 27
    },
    "Cnc Machine-2": {
        "Spindle assembly": 28,
        "Bearings": 29,
        "Drawbar": 30,
        "Spindle motor": 31
    },
    "Conveyor Belt-1": {
        "Belt Fasteners": 32,
        "Rollers and Idlers": 33,
        "Bearings": 37,
        "Belt Material": 42
    },
    "Conveyor Belt-2": {
        "Belt Fasteners": 32,
        "Rollers and Idlers": 33,
        "Bearings": 37,
        "Belt Material": 42
    },
    "Hygrometer-1": {
        "Arm 3 point and Arm 5 point": 5,
        "Lower Joint": 7,
        "Upper Joint": 9,
        "Lower Joint Screw - .3 mm": 10,
    },
    "Hygrometer-2": {
        "Hydraulic hoses and fittings": 14,
        "Pneumatic cylinders": 25,
        "Seals and O-rings": 26,
        "Fluid (oil or air filters)": 27
    },
    "LVP Leak Testing Machine-1": {
        "Spindle assembly": 28,
        "Bearings": 29,
        "Drawbar": 30,
        "Spindle motor": 31
    },
    "LVP Leak Testing Machine-2": {
        "Belt Fasteners": 32,
        "Rollers and Idlers": 33,
        "Bearings": 37,
        "Belt Material": 42
    }
};

// Maintain part indices for each asset
const partIndices = {
    'Robot F1': 0,
    'Robot F2': 0,
    'Cnc Machine-1': 0,
    'Cnc Machine-2': 0,
    'Conveyor Belt-1': 0,
    'Conveyor Belt-2': 0,
    'Hygrometer-1': 0,
    'Hygrometer-2': 0,
    'LVP Leak Testing Machine-1': 0,
    'LVP Leak Testing Machine-2': 0
};

const subjectIndices = {
    'Robot F1': { 'Breakdown': 0 },
    'Robot F2': { 'Breakdown': 0 },
    'Cnc Machine-1': { 'Breakdown': 0 },
    'Cnc Machine-2': { 'Breakdown': 0 },
    'Conveyor Belt-1': { 'Breakdown': 0 },
    'Conveyor Belt-2': { 'Breakdown': 0 },
    'Hygrometer-1': { 'Breakdown': 0 },
    'Hygrometer-2': { 'Breakdown': 0 },
    'LVP Leak Testing Machine-1': { 'Breakdown': 0 },
    'LVP Leak Testing Machine-2': { 'Breakdown': 0 }
};


// let categoryIndex = 0;
// let assetIndex = 0;
let currentAssetIndex = 0;
let currentCategoryIndex = 0;

function getNextAsset() {
    const asset = assets[currentAssetIndex];
    const assetId = assetIds[currentAssetIndex];
    console.log(`Current Asset Index: ${currentAssetIndex}`);
    currentAssetIndex = (currentAssetIndex + 1) % assets.length; // Update index
    console.log(`Next Asset Index: ${currentAssetIndex}`);
    return { asset, assetId };
}

function getNextCategory() {
    const category = categories[currentCategoryIndex];
    console.log(`Current Category Index: ${currentCategoryIndex}`);
    currentCategoryIndex = (currentCategoryIndex + 1) % categories.length; // Update index
    console.log(`Next Category Index: ${currentCategoryIndex}`);
    return category;
}

function getNextPart(asset) {
    const partNames = Object.keys(partsData[asset]);
    const partName = partNames[partIndices[asset]];
    const partId = partsData[asset][partName];
    partIndices[asset] = (partIndices[asset] + 1) % partNames.length;
    return { partName, partId };
}
// Function to get the next sequence value for workorder id
async function getNextSequenceValue(client) {
    const workOrderSeqCollection = client.db(dbName).collection('work_order_seq');

    const updateResult = await workOrderSeqCollection.updateOne(
        { customerId: 73 },
        { $inc: { count_value: 1, part_count: 1 } }
    );

    if (updateResult.modifiedCount === 1) {
        const sequenceDocument = await workOrderSeqCollection.findOne({ customerId: 73 });
        if (sequenceDocument && sequenceDocument.count_value) {
            console.log('New sequence value:', sequenceDocument.count_value);
            return sequenceDocument.count_value;
        } else {
            throw new Error('Failed to retrieve updated sequence value');
        }
    } else {
        throw new Error('Failed to increment sequence value');
    }
}


async function createWorkorder(date) {
    const client = new MongoClient(uri);
    // const { asset, assetId } = getNextAsset();
    // const category = getNextCategory();
    // // const { category, catNum } = getNextCategory();
    // const { partName, partId } = getNextPart(asset);
    // const sequenceValue = await getNewSequenceValue();
    // console.log(`New sequence value: ${sequenceValue}`);

    try {
        await client.connect();
        const db = client.db(dbName);
        const workOrdersCollection = db.collection("work_orders");
        const assetsOverallPerformanceDataCollection = db.collection('assets_overall_performance_data');
        const assetPerformanceDataCollection = db.collection('asset_performance_data');
        const tasksDetailsCollection = db.collection('tasks_details');

        // Define the subjects based on the category and assets
        const subjects = {
            "Robot F1 & Robot F2": {
                "Inspection": {
                    subject: "Firmware inspection",
                    desc: "Performing a significant firmware upgrade that addresses major bugs or adds substantial new functionality."
                },
                "Breakdown": {
                    subject: "Joint Malfunctioning - Not moving",
                    desc: "Test emergency stop buttons and safety interlocks",
                    breakReason: "Spindle Motor Failure"
                },
                "safety": {
                    subject: "Barrier and Guard Installation",
                    desc: "Installing physical barriers or guards to protect operators from the robot’s moving parts."
                },
                "Measurement": {
                    subject: "Sensor Calibration and Replacement",
                    desc: "Running a full suite of diagnostic tests to establish a baseline for the robot's performance."
                }
            },
            "Cnc Machine-1 & Cnc Machine-2": {
                "Inspection": {
                    subject: "Ball Screw and Nut Assembly Replacement",
                    desc: "Regularly check the machine for visible signs of wear, damage, or misalignment."
                },
                "Breakdown": {
                    subject: "Servo Motor and Drive Replacement",
                    desc: "The CNC control system has developed faults, leading to operational errors or failures.",
                    breakReason: "Servo Motor Failure"
                },
                "safety": {
                    subject: "Spindle Replacement",
                    desc: "Ensure fire extinguishers and other safety equipment are accessible and functional."
                },
                "Measurement": {
                    subject: "Alignment Checks",
                    desc: "Regular inspection of the conveyor belt to assess its condition, identify any signs of wear, misalignment, or damage, and ensure it is operating efficiently."
                }
            },
            "Conveyor Belt-1 & Conveyor Belt-2": {
                "Inspection": {
                    subject: "Conveyor Belt Tension Adjustment",
                    desc: "Adjusting the alignment of the conveyor belt to ensure it runs straight and does not wander off the rollers."
                },
                "Breakdown": {
                    subject: "Breakdown Repair",
                    desc: "Emergency repair work carried out in response to a conveyor belt breakdown. This includes identifying the cause of the breakdown, repairing or replacing damaged components, and testing the system to ensure it is back in working order.",
                    breakReason: "Chip Conveyor Jam"
                },
                "safety": {
                    subject: "Cleaning and Debris Removal",
                    desc: "A thorough safety check of the conveyor belt system, focusing on potential hazards such as pinch points, loose guards, and emergency stop functionality. This includes ensuring that all safety protocols are in place and adhered to, and that the system complies with safety regulations."
                },
                "Measurement": {
                    subject: "Alignment and Measurement",
                    desc: "Precision measurement and alignment work on the conveyor belt to ensure it is properly aligned and tensioned. This involves measuring belt speed, tracking alignment, and adjusting components as necessary to optimize performance and prevent future issues."
                }
            },
            "Hygrometer-1 & Hygrometer-2": {
                "Inspection": {
                    subject: "Hygrometer Calibration",
                    desc: "Regular calibration of the hygrometer to ensure accurate readings of humidity levels. This includes checking the sensor's performance and adjusting calibration settings as necessary."
                },
                "Breakdown": {
                    subject: "Sensor Replacement",
                    desc: "Emergency repair work on the hygrometer in response to a malfunction or failure. This may involve replacing faulty sensors, checking the power supply, and correcting signal issues to restore proper functionality.",
                    breakReason: "Power supply issues"
                },
                "Safety": {
                    subject: "Electrical Safety Check",
                    desc: "A safety check of the hygrometer's electrical components to ensure there are no loose connections, exposed wires, or other potential hazards. This includes verifying that the device is properly grounded and safe for operation."
                },
                "Measurement": {
                    subject: "Humidity Level Verification",
                    desc: "Precision measurement of humidity levels to verify the accuracy of the hygrometer. This involves comparing readings with a known standard and making any necessary adjustments to the device."
                }
            },
            "LVP Leak Testing Machine-1 & LVP Leak Testing Machine-2": {
                "Inspection": {
                    subject: "Leak Testing Machine Calibration",
                    desc: "Routine calibration of the LVP Leak Testing Machine to ensure it accurately detects leaks. This involves checking the sensitivity settings and verifying that the machine is calibrated to the correct specifications."
                },
                "Breakdown": {
                    subject: "Sensor Adjustment",
                    desc: "Immediate repair actions following a breakdown of the LVP Leak Testing Machine. This includes adjusting sensors, replacing seals, and resetting the system to restore proper operation.",
                    breakReason: "Misalignment of testing equipment"
                },
                "Safety": {
                    subject: "Machine Safety Check",
                    desc: "A comprehensive safety inspection of the LVP Leak Testing Machine, focusing on emergency stop functionality, protective barriers, and operational safety. This ensures that the machine is safe for use and compliant with safety standards."
                },
                "Measurement": {
                    subject: "Leak Detection Sensitivity Test",
                    desc: "A precision test to verify the sensitivity of the LVP Leak Testing Machine's leak detection capabilities. This involves running controlled tests to ensure the machine accurately identifies leaks within the specified tolerance levels."
                }
            }
        };
        let categoryIndex = 0;
        let assetIndex = 0;
        for (let i = 0; i < 2; i++) {
            // const currentCategory = categories[categoryIndex];
            // const asset = assets[assetIndex];
            // const assetId = assetIds[assetIndex];
            // const id = await getNextSequenceValue(client);
            const { asset, assetId } = getNextAsset();
            const category = getNextCategory();
            // const { category, catNum } = getNextCategory();
            const { partName, partId } = getNextPart(asset);
            // const sequenceValue = await getNewSequenceValue();
            // console.log(`New sequence value: ${sequenceValue}`);

            // categoryIndex = i % categories.length; // Cycle through categories
            // assetIndex = i % assets.length; // Cycle through assets

            console.log(`Iteration ${i + 1}`);
            console.log(`Current Asset: ${asset}, Asset Index: ${currentAssetIndex}`);
            console.log(`Current Category: ${category.category}, Category Index: ${currentCategoryIndex}`);
            // categoryIndex = i % categories.length;
            // assetIndex = i % assets.length;
            // const currentCategory = categories[categoryIndex];
            // const asset = assets[assetIndex];
            // const assetId = assetIds[assetIndex];
            const id = await getNextSequenceValue(client);
            let assetGroup = Object.keys(subjects).find(key => asset.startsWith(key.split(' ')[0]));

            if (!assetGroup) {
                console.error(`No matching asset group found for asset: ${asset}`);
                continue; // Skip to the next iteration if no asset group matches
            }

            console.log(`Asset Group: ${assetGroup}`);

            let subject;
            let description;
            let bdCode = "";

            // // Handle the case where the category is "Breakdown"
            // if (category.category === 'Breakdown') {
            //     const subjectArray = subjects[assetGroup][category.category]?.subject;
            //     const breakReason = subjects[assetGroup][category.category]?.breakReason;
            //     if (!subjectArray || !Array.isArray(subjectArray)) {
            //         console.error(`No valid subject array found for ${assetGroup} under category: ${category.category}`);
            //         continue;
            //     }

            //     // Initialize or update the subject index for this asset group
            //     if (!subjectIndices[assetGroup]) {
            //         subjectIndices[assetGroup] = 0;
            //     }
            //     const index = subjectIndices[assetGroup];
            //     subject = subjectArray[index];
            //     description = subjects[assetGroup][category.category].desc;

            //     // Update the index for the next work order
            //     subjectIndices[assetGroup] = (index + 1) % subjectArray.length;

            //     console.log(`Selected Subject: ${subject}, Index: ${index}`);
            //     // Set bdCode based on breakReason if it exists
            //     if (breakReason) {
            //         bdCode = breakReason;
            //     }

            //     console.log(`Selected Subject: ${subject}, Break Reason: ${breakReason}, Index: ${index}`);
            // } else {
            //     // For other categories, get the subject and description directly
            //     subject = subjects[assetGroup][category.category]?.subject;
            //     description = subjects[assetGroup][category.category]?.desc;

            //     console.log(`Selected Subject: ${subject}`);
            // }

            // Handle the case for all categories, including "Breakdown"
            if (subjects[assetGroup] && subjects[assetGroup][category.category]) {
                subject = subjects[assetGroup][category.category]?.subject;
                description = subjects[assetGroup][category.category]?.desc;

                console.log(`Selected Subject: ${subject}`);

                // If category is "Breakdown", set bdCode based on breakReason if it exists
                if (category.category === 'Breakdown') {
                    const breakReason = subjects[assetGroup][category.category]?.breakReason;
                    if (breakReason) {
                        bdCode = breakReason;
                        console.log(`Break Reason: ${breakReason}`);
                    }
                }
            } else {
                console.error(`No valid subject or description found for ${assetGroup} under category: ${category.category}`);
            }


            // Check if subject or description is missing
            if (!subject || !description) {
                console.error(`Subject or description is missing for Asset: ${asset}, Category: ${category.category}`);
                continue;
            }

            if (asset.startsWith("Robot")) {
                if (subjects["Robot F1 & Robot F2"][category.category]) {
                    subject = subjects["Robot F1 & Robot F2"][category.category].subject;
                    description = subjects["Robot F1 & Robot F2"][category.category].desc;
                } else {
                    console.error(`No subject found for asset ${asset} and category ${category.category}.`);
                    continue;
                }
            } else if (asset.startsWith("Cnc Machine")) {
                if (subjects["Cnc Machine-1 & Cnc Machine-2"][category.category]) {
                    subject = subjects["Cnc Machine-1 & Cnc Machine-2"][category.category].subject;
                    description = subjects["Cnc Machine-1 & Cnc Machine-2"][category.category].desc;
                } else {
                    console.error(`No subject found for asset ${asset} and category ${category.category}.`);
                    continue;
                }
            } else if (asset.startsWith("Conveyor Belt")) {
                if (subjects["Conveyor Belt-1 & Conveyor Belt-2"][category.category]) {
                    subject = subjects["Conveyor Belt-1 & Conveyor Belt-2"][category.category].subject;
                    description = subjects["Conveyor Belt-1 & Conveyor Belt-2"][category.category].desc;
                } else {
                    console.error(`No subject found for asset ${asset} and category ${category.category}.`);
                    continue;
                }
            } else if (asset.startsWith("Hygrometer")) {
                if (subjects["Hygrometer-1 & Hygrometer-2"][category.category]) {
                    subject = subjects["Hygrometer-1 & Hygrometer-2"][category.category].subject;
                    description = subjects["Hygrometer-1 & Hygrometer-2"][category.category].desc;
                } else {
                    console.error(`No subject found for asset ${asset} and category ${category.category}.`);
                    continue;
                }
            } else if (asset.startsWith("LVP Leak Testing Machine")) {
                if (subjects["LVP Leak Testing Machine-1 & LVP Leak Testing Machine-2"][category.category]) {
                    subject = subjects["LVP Leak Testing Machine-1 & LVP Leak Testing Machine-2"][category.category].subject;
                    description = subjects["LVP Leak Testing Machine-1 & LVP Leak Testing Machine-2"][category.category].desc;
                } else {
                    console.error(`No subject found for asset ${asset} and category ${category.category}.`);
                    continue;
                }
            } else {
                console.error(`Asset ${asset} does not match any known types.`);
                continue;
            }


            // Ensure partsData exists for the asset
            if (!partsData[asset]) {
                console.error(`Parts data for asset ${asset} not found.`);
                continue; // Skip to the next iteration if the asset data is missing
            }

            // Set the parts based on the asset
            let parts = {};
            let partIds = [];

            const assetParts = partsData[asset];
            const partKeys = Object.keys(assetParts);
            const partIndex = partIndices[asset]; // Get the current part index

            if (!partKeys.length) {
                console.error(`No parts available for asset ${asset}.`);
                continue; // Skip to the next iteration if no parts are available
            }

            // Use the current part based on the index
            const partKey = partKeys[partIndex];
            // const partId = assetParts[partKey];
            if (partId === undefined) {
                console.error(`Part ID for ${partKey} is undefined.`);
                continue; // Skip to the next iteration if the part ID is undefined
            }

            partIds.push(partId.toString());

            parts[partId] = {
                qty: 1,
                cost: 200,
                tc: 200,
                batch: {
                    "Batch 1": {
                        qty: Math.floor(Math.random() * 20 + 10),
                        tc: 200
                    }
                }
            };

            // Update the part index for the next work order
            partIndices[asset] = (partIndex + 1) % partKeys.length;

            const startTime = new Date(date);
            startTime.setHours(8, 0, 0, 0); // Set start time to 8 AM
            const endTime = new Date(date);
            endTime.setHours(16, 0, 0, 0); // Set end time to 4 PM
            const cmplTime = new Date(date);
            cmplTime.setHours(17, 0, 0, 0); // Set completion time to 5 PM

            const document = {
                _id: new ObjectId(),
                indTasks: { [assetId]: [2, 3] },
                tasksGrp: { [assetId]: [1] },
                customTasks: {},
                tasks: { [assetId]: [2, 3, 1, 4] },
                taskInfo: {
                    [assetId]: {
                        aprIds: {
                            group: { 1: [] },
                            customTask: {}
                        },
                        tasks: [
                            { gr: 0, id: 2 },
                            { gr: 0, id: 3 },
                            { gr: 1, id: 1 }
                        ],
                        order: false
                    }
                },
                mIdx: 2405,
                status: "Completed",
                managerEmailId: ["veeralakshmanan@daacoworks.com"],
                bom: {},
                bomIds: ",",
                parts: parts,
                partIds: partIds.join(','), // Dynamic part IDs
                facility: "Primary-Facility-1",
                estHrs: 90,
                tagId: ",",
                subject: subject,
                loc: "gate 2",
                priority: "Low",
                priNum: 1,
                assets: `${assetId},`,
                erId: "85,",
                sId: "76,",
                manCount: 1,
                erCount: 1,
                due: date.getTime(),
                desc: description,
                tRep: {
                    "85": {
                        [assetId]: {
                            txt: [
                                {
                                    cc: "checking technicians",
                                    ts: date.getTime(),
                                }
                            ]
                        }
                    }
                },
                hours: {
                    "85": {
                        [assetId]: 731
                    }
                },
                category: category.category,
                catNum: category.catNum,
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
                notes: [
                    "support, work completed",
                    "support, Now workorder is work completed"
                ],
                startDate: date.getTime(),
                bdFlag: false,
                cId: 73,
                uId: 76,
                schedule: "once",
                staNum: 25,
                own: "76,85,",
                id: id,
                asset: asset,
                downtime: "",
                endtime: endTime.getTime(),
                submitErList: [
                    85
                ],
                cmpManList: [
                    76
                ],
                cmplTime: cmplTime.getTime(),
            };

            // Handle Breakdown-specific logic
            if (category.category === "Breakdown") {
                const End = Math.round(endTime.getTime() + (Math.random() * (8 - 1) + 1) * 60 * 60 * 1000);
                const DowntimeInMillisec = End - startTime.getTime();
                const DowntimeInMin = Math.round(DowntimeInMillisec / 1000 / 60);
                const MTBF = 1440 - DowntimeInMin; // Calculate MTBF
                document.bdCode = bdCode;
                document.endtime = End; // Ensure end time is 13-digit timestamp
                document.downtime = DowntimeInMin; // Store downtime in minutes

                // Store the JSON document in "assets_overall_performance_data" collection
                const overallPerformanceDataDocument = {
                    _id: new ObjectId(),
                    NoB: 2,
                    MTTR: DowntimeInMin,
                    loc: {
                        "gate 1": { MTTR: DowntimeInMin, MTBF: MTBF },
                        "gate 2": { MTTR: DowntimeInMin, MTBF: MTBF },
                        "salem_G1": { MTTR: DowntimeInMin, MTBF: MTBF },
                        "test": { MTTR: DowntimeInMin, MTBF: MTBF },
                        "Building 1": { MTTR: DowntimeInMin, MTBF: MTBF },
                        "Bangalore": { MTTR: DowntimeInMin, MTBF: MTBF },
                        "Bangaloree": { MTTR: DowntimeInMin, MTBF: MTBF }
                    },
                    downtime: DowntimeInMin,
                    CNoB: 2,
                    day: startTime.getTime(), // Store 12 AM timestamp
                    cId: 73,
                    MTBF: MTBF
                };

                await assetsOverallPerformanceDataCollection.insertOne(overallPerformanceDataDocument);
                console.log(`Assets overall performance data inserted with _id: ${overallPerformanceDataDocument._id}`);

                // Store asset performance data document
                const assetPerformanceDataDocument = {
                    _id: new ObjectId(),
                    NoB: 2,
                    MTTR: DowntimeInMin,
                    downtime: DowntimeInMin,
                    CNoB: 2,
                    assetId: `${assetId},`,
                    day: startTime.getTime(), // Store 12 AM timestamp
                    cId: 73,
                    MTBF: MTBF
                };

                await assetPerformanceDataCollection.insertOne(assetPerformanceDataDocument);
                console.log(`Asset performance data inserted with _id: ${assetPerformanceDataDocument._id}`);
            }

            // Store the JSON document in "tasks_details" collection
            const tasksDetailsDocument = {
                _id: new ObjectId(),
                cId: 73,
                woId: id,
                taskIds: [2, 3, 1, 4],
                tasks: {
                    [assetId]: {
                        "1": {
                            "by": 85,
                            "st": date.getTime(),
                            "status": "nok",
                            "time": date.getTime(),
                            "nok": date.getTime(),
                            "value": Math.floor(Math.random() * 90 + 10)
                        },
                        "2": {
                            "by": 85,
                            "st": date.getTime(),
                            "status": "ok",
                            "time": date.getTime(),
                            "ok": date.getTime(),
                            "value": Math.floor(Math.random() * 80 + 10)
                        },
                        "3": {
                            "by": 85,
                            "st": date.getTime(),
                            "status": "nok",
                            "time": date.getTime(),
                            "nok": date.getTime(),
                            "value": Math.floor(Math.random() * 70 + 10)
                        },
                        "4": {
                            "by": 85,
                            "st": date.getTime(),
                            "status": "ok",
                            "time": date.getTime(),
                            "ok": date.getTime(),
                            "value": Math.floor(Math.random() * 60 + 10)
                        }
                    }
                },
                users: [85]
            };

            await tasksDetailsCollection.insertOne(tasksDetailsDocument);
            console.log(`Tasks details inserted with _id: ${tasksDetailsDocument._id}`);

            const result = await workOrdersCollection.insertOne(document);
            console.log(`Work order inserted with _id: ${result.insertedId}`);

            console.log(`Created Work Order: ${id}, Asset: ${asset}, Category: ${category.category}, Subject: ${subject}, Description: ${description}`);

            categoryIndex = (categoryIndex + 1) % categories.length;
        }
        assetIndex = (assetIndex + 1) % assets.length;
    } catch (error) {
        console.error('Error creating work order:', error);
    } finally {
        await client.close();
    }
}

mongoose.connect(uri + dbName)
    .then(async () => {
        console.log('Database connected');

        // Execute the createWorkorder function for a date range
        const startDate = new Date('2024-09-28');
        const endDate = new Date('2024-09-30');

        for (let date = startDate; date <= endDate; date.setDate(date.getDate() + 1)) {
            await createWorkorder(new Date(date));
        }
    })
    .catch(err => console.log(err));

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});